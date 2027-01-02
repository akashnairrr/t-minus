/**
 * T-Minus answer judge. The game asks here only about answers that are not on
 * the puzzle's hand-made list. The Worker looks the prompt up itself (players
 * send a set id and prompt number, never prompt text), so it can't be used as
 * a general-purpose Claude proxy.
 *
 * POST /check  { set: "animals-1", prompt: 0, answer: "ocelot" }
 *   -> 200 { valid: boolean, name: string, tier?: 1 | 2 | 3 }
 * The five scored prompts are judged, and Nav and Fins when they are open prompts. List Nav and
 * Fins prompts have complete lists, so the judge never sees them.
 *   -> 400 bad request, 429 rate limited, 503 model unavailable
 *
 * POST /count  { set: "animals-1", prompt: 0, end: "listed" | "judged" | "timeout" }
 *   -> 204
 * The game says how each prompt of a daily run ended, which only the browser knows. Both routes add
 * to the counts `pnpm judge:stats` reads: a set id, a prompt number and an event, never an
 * answer or anything about the player.
 *
 * POST /feedback  { kind, message, contact, website }
 *   -> 204 once it's in the feedback sheet, 400, 429, or 502 when it wasn't saved (feedback.ts)
 *
 * POST /party/create  { size: 2..6 }
 *   -> 200 { code }, 400, 429, or 503
 * GET  /party/ws?room=CODE  (a WebSocket)
 *   Meltdown's private rooms (party.ts; each room is a Durable Object, room.ts).
 */
import Anthropic from "@anthropic-ai/sdk";
import { ALL_SETS } from "@/data/puzzles";
import { PROMPT_ENDS, type PromptEnd } from "@/lib/counts";
import { AI_TIMEOUT_MS } from "@/lib/validation/aiValidator";
import { normalize } from "@/lib/validation/normalize";
import { readFeedback, submit } from "./feedback";
import { judgedText, playerKey, readJson, siteCopyOrigin, verdictName } from "./guard";
import { judge, MAX_ANSWER } from "./judge";
import { createRoom, joinRoom, type PartyEnv } from "./party";
import { cachedVerdict, freshVerdict, verdictKey, type Judge, type KV } from "./verdict";

export { PartyRoom } from "./room";
export { stored, textHash, verdictKey } from "./verdict";

/** The parts of Cloudflare's rate-limit and Analytics Engine bindings this Worker uses. */
interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

interface Counts {
  writeDataPoint(point: { indexes: string[]; blobs: string[] }): void;
}

/** What /check counts, besides the prompt endings the game reports. */
type CheckEvent = "cache-hit" | "judge-call" | "judge-slow" | "judge-failed" | "judge-limited";

export interface Env extends PartyEnv {
  ANTHROPIC_API_KEY: string;
  /** Only for local testing against a stand-in API. */
  ANTHROPIC_BASE_URL?: string;
  ALLOWED_ORIGINS: string;
  VERDICTS: KV;
  PLAYER_LIMIT: RateLimit;
  GLOBAL_LIMIT: RateLimit;
  COUNT_LIMIT: RateLimit;
  FEEDBACK_LIMIT: RateLimit;
  FEEDBACK_TOTAL_LIMIT: RateLimit;
  /** The web address of the script in the feedback sheet (feedback-sheet.gs). */
  FEEDBACK_SCRIPT?: string;
  COUNTS: Counts;
}

/** Swappable for tests. */
export interface Deps {
  judge: Judge;
  /** For the feedback form. */
  fetch?: typeof fetch;
}

const sets = new Map(ALL_SETS.map((s) => [s.slug, s]));

const worker = {
  fetch(request: Request, env: Env): Promise<Response> {
    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL || undefined });
    return handle(request, env, { judge: (p, i, a) => judge(client, p, i, a) });
  },
};

export default worker;

export async function handle(request: Request, env: Env, deps: Deps): Promise<Response> {
  const origin = request.headers.get("Origin") ?? "";
  const allowed = [...env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()), siteCopyOrigin(request.url)];
  const cors: Record<string, string> = allowed.includes(origin)
    ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" }
    : {};
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors } });

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...cors, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type" },
    });
  }
  const url = new URL(request.url);
  const socket = request.method === "GET" && url.pathname === "/party/ws";
  if (
    !socket &&
    (request.method !== "POST" || !["/check", "/count", "/feedback", "/party/create"].includes(url.pathname))
  )
    return json({ error: "not found" }, 404);
  if (!cors["Access-Control-Allow-Origin"]) return json({ error: "origin not allowed" }, 403);
  const player = playerKey(request.headers.get("CF-Connecting-IP") ?? "unknown");
  if (socket) return joinRoom(request, env, url, player, json);

  const parsed = await readJson(request);
  if (typeof parsed !== "object" || !parsed) return json({ error: "bad json" }, 400);
  const body = parsed as Record<string, unknown>;

  if (url.pathname === "/party/create") return createRoom(body, env, player, json);

  if (url.pathname === "/feedback") {
    const feedback = readFeedback(body);
    if (!feedback) return json({ error: "bad feedback" }, 400);
    if (!(await env.FEEDBACK_LIMIT.limit({ key: player })).success) return json({ error: "slow down" }, 429);
    if (!(await env.FEEDBACK_TOTAL_LIMIT.limit({ key: "all" })).success) return json({ error: "busy" }, 429);
    if (!(await submit(env.FEEDBACK_SCRIPT, feedback, deps.fetch))) return json({ error: "not delivered" }, 502);
    return new Response(null, { status: 204, headers: cors });
  }

  const puzzle = typeof body.set === "string" ? sets.get(body.set) : undefined;
  const index = body.prompt;
  if (!puzzle || typeof index !== "number" || !puzzle.prompts[index]) return json({ error: "unknown prompt" }, 400);
  /** Adds one to a count. The counts are only for tuning, so a failure must not cost a player their answer. */
  const count = (event: CheckEvent | PromptEnd) => {
    try {
      env.COUNTS.writeDataPoint({ indexes: [puzzle.slug], blobs: [puzzle.slug, String(index + 1), event] });
    } catch (err) {
      console.error("count failed", err);
    }
  };

  if (url.pathname === "/count") {
    const end = PROMPT_ENDS.find((e) => e === body.end);
    if (!end) return json({ error: "bad end" }, 400);
    if (!(await env.COUNT_LIMIT.limit({ key: player })).success) return json({ error: "slow down" }, 429);
    count(end);
    return new Response(null, { status: 204, headers: cors });
  }

  const answer = typeof body.answer === "string" ? body.answer.trim() : "";
  const prompt = puzzle.prompts[index];
  if (prompt.kind === "list" && !prompt.tiers) return json({ error: "list only" }, 400);
  if (answer.length > MAX_ANSWER || !normalize(answer)) return json({ error: "bad answer" }, 400);
  const judged = judgedText(answer);

  // Same prompt, same answer: same verdict. Cache hits cost nothing and skip the limits.
  const key = verdictKey(puzzle, index, verdictName(judged));
  const cached = await cachedVerdict(env.VERDICTS, key);
  if (cached) {
    count("cache-hit");
    return json(cached);
  }

  const limited = (error: string) => {
    count("judge-limited");
    return json({ error }, 429);
  };
  if (!(await env.PLAYER_LIMIT.limit({ key: player })).success) return limited("slow down");
  if (!(await env.GLOBAL_LIMIT.limit({ key: "all" })).success) return limited("busy");

  const started = Date.now();
  const out = await freshVerdict(env.VERDICTS, deps.judge, puzzle, index, judged, key);
  if (!out) {
    count("judge-failed");
    return json({ error: "unavailable" }, 503);
  }
  // Past the timeout the game has already fallen back to its list, so the player never saw this verdict.
  count(Date.now() - started > AI_TIMEOUT_MS ? "judge-slow" : "judge-call");
  return json(out);
}
