import type { ValidateResponse } from "@/lib/types";
import type { Tier } from "@/lib/scoring";
import type { AnswerValidator, ValidateInput } from "./types";
import { listValidator } from "./listValidator";
import { normalize, variants } from "./normalize";

/** How long we wait for the judge before falling back to the list's answer. */
export const AI_TIMEOUT_MS = 6000;

/** What the judge Worker returns. */
interface Verdict {
  valid: boolean;
  name: string;
  /** How obscure the answer is for this prompt. Only for prompts with tiers. */
  tier?: Tier;
}

/** A judge-accepted answer whose tier we don't know counts as uncommon: the lists already hold the obvious ones. */
const DEFAULT_AI_TIER: Tier = 2;

/** Verdicts already fetched this session, by set, prompt and answer. */
const seen = new Map<string, Verdict>();

/**
 * Checks the hand-made list first: it answers instantly and decides repeats.
 * Only answers the list doesn't accept go to the AI judge. If the judge is
 * slow, down or says no, the list's own answer stands (including its "did you
 * mean" suggestion), so the game plays exactly as before without the judge.
 * List prompts without tiers have complete lists, so they never go to the judge. Theme days have
 * none: every prompt is open and scored.
 */
export function makeAiValidator(url: string, fetcher: typeof fetch = (...a) => fetch(...a)): AnswerValidator {
  return {
    name: "ai",
    async validate(input): Promise<ValidateResponse> {
      const listed = await listValidator.validate(input);
      if (listed.status === "accepted" || (listed.status === "rejected" && listed.reason !== "not-accepted")) {
        return listed;
      }
      const prompt = input.puzzle.prompts[input.promptIndex];
      if (prompt.kind === "list" && !prompt.tiers) return listed;
      const verdict = await ask(url, fetcher, input);
      if (!verdict?.valid) return listed;
      return acceptFromVerdict(input, verdict);
    },
  };
}

async function ask(url: string, fetcher: typeof fetch, input: ValidateInput): Promise<Verdict | null> {
  const answer = input.answer.trim();
  const key = `${input.puzzle.slug}:${input.promptIndex}:${normalize(answer)}`;
  const hit = seen.get(key);
  if (hit) return hit;
  try {
    const res = await fetcher(`${url.replace(/\/$/, "")}/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ set: input.puzzle.slug, prompt: input.promptIndex, answer }),
      signal: AbortSignal.timeout(AI_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<Verdict>;
    if (typeof data.valid !== "boolean" || typeof data.name !== "string") return null;
    const tier = data.tier === 1 || data.tier === 2 || data.tier === 3 ? data.tier : undefined;
    const verdict: Verdict = { valid: data.valid, name: data.name || answer, ...(tier ? { tier } : {}) };
    seen.set(key, verdict);
    return verdict;
  } catch {
    return null;
  }
}

/**
 * Turns an accepted verdict into the game's answer id. When the judge's name
 * is one of the puzzle's known answers we use that entry's id, so "no repeats"
 * works the same whichever way an answer was accepted. Otherwise the id is
 * "ai:" plus the normalised name.
 */
export function acceptFromVerdict(input: ValidateInput, verdict: Verdict): ValidateResponse {
  const used = new Set(input.used);
  const forms = new Set([...variants(normalize(verdict.name)), ...variants(normalize(input.answer))]);
  let id = `ai:${normalize(verdict.name)}`;
  let display = verdict.name;
  for (const [entityId, e] of Object.entries(input.puzzle.entities)) {
    if (e.aliases.some((a) => forms.has(normalize(a)))) {
      id = entityId;
      display = e.aliases[0];
      break;
    }
  }
  const isUsed = used.has(id) || [...forms].some((f) => used.has(`ai:${f}`));
  if (isUsed) return { status: "rejected", reason: "repeat", display };
  // A prompt without tiers (an old list prompt) gives its answers none.
  const tier = input.puzzle.prompts[input.promptIndex].tiers ? { tier: verdict.tier ?? DEFAULT_AI_TIER } : {};
  return { status: "accepted", id, display, ...tier, judged: true };
}

/** For tests. */
export function clearVerdictCache() {
  seen.clear();
}
