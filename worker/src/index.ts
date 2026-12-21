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
 */
import Anthropic from "@anthropic-ai/sdk";
import { ALL_SETS } from "@/data/puzzles";
import { normalize } from "@/lib/validation/normalize";
import type { Puzzle } from "@/lib/validation/types";
import { judge, type Verdict } from "./judge";

/** The parts of Cloudflare's KV and rate-limit bindings this Worker uses. */
interface KV {
  get<T>(key: string, type: "json"): Promise<T | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}
interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface Env {
  ANTHROPIC_API_KEY: string;
  /** Only for local testing against a stand-in API. */
  ANTHROPIC_BASE_URL?: string;
  ALLOWED_ORIGINS: string;
  VERDICTS: KV;
  PLAYER_LIMIT: RateLimit;
  GLOBAL_LIMIT: RateLimit;
}

/** Swappable for tests. */
export interface Deps {
  judge: (puzzle: Puzzle, promptIndex: number, answer: string) => Promise<Verdict | null>;
}

export const MAX_ANSWER = 60;
export const CACHE_TTL = 60 * 60 * 24 * 180; // 180 days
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
  const allowed = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim());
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
  if (request.method !== "POST" || url.pathname !== "/check") return json({ error: "not found" }, 404);
  if (!cors["Access-Control-Allow-Origin"]) return json({ error: "origin not allowed" }, 403);

  let body: { set?: unknown; prompt?: unknown; answer?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "bad json" }, 400);
  }
  const puzzle = typeof body.set === "string" ? sets.get(body.set) : undefined;
  const index = body.prompt;
  const answer = typeof body.answer === "string" ? body.answer.trim() : "";
  if (!puzzle || typeof index !== "number" || !puzzle.prompts[index]) return json({ error: "unknown prompt" }, 400);
  const prompt = puzzle.prompts[index];
  if (prompt.kind === "list" && !prompt.tiers) return json({ error: "list only" }, 400);
  const norm = normalize(answer);
  if (!norm || answer.length > MAX_ANSWER) return json({ error: "bad answer" }, 400);

  // Same prompt, same answer: same verdict. Cache hits cost nothing and skip the limits.
  const key = verdictKey(puzzle, index, norm);
  const cached = await env.VERDICTS.get<Verdict>(key, "json");
  if (cached) return json(cached);

  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (!(await env.PLAYER_LIMIT.limit({ key: ip })).success) return json({ error: "slow down" }, 429);
  if (!(await env.GLOBAL_LIMIT.limit({ key: "all" })).success) return json({ error: "busy" }, 429);

  let verdict: Verdict | null;
  try {
    verdict = await deps.judge(puzzle, index, answer);
  } catch (err) {
    console.error("judge failed", err);
    return json({ error: "unavailable" }, 503);
  }
  if (!verdict) return json({ error: "unavailable" }, 503);
  const out = stored(verdict, answer);
  await env.VERDICTS.put(key, JSON.stringify(out), { expirationTtl: CACHE_TTL });
  return json(out);
}

/** A verdict as the cache keeps it and the game receives it. */
export function stored(verdict: Verdict, answer: string): Verdict {
  const out: Verdict = { valid: verdict.valid, name: verdict.name.trim().slice(0, MAX_ANSWER) || answer };
  if (verdict.tier) out.tier = verdict.tier;
  return out;
}

/**
 * The cache key for one verdict. It includes the prompt's wording (and an open prompt's judge
 * notes), so rewording a prompt never reuses old verdicts. scripts/prewarm.ts writes these too.
 */
export function verdictKey(puzzle: Puzzle, index: number, norm: string): string {
  const p = puzzle.prompts[index];
  return `v3:${puzzle.slug}:${index}:${textHash(p.kind === "list" ? p.text : `${p.text}\n${p.notes ?? ""}`)}:${norm}`;
}

/** A short FNV-1a hash of a prompt's text, for cache keys. */
export function textHash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}
