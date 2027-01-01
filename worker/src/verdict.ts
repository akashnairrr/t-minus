// The verdict cache, shared by the daily game's /check and the party rooms.
import type { Puzzle } from "@/lib/validation/types";
import { CACHE_TTL, MAX_ANSWER, type Verdict } from "./judge";

/** The parts of Cloudflare's KV binding this Worker uses. */
export interface KV {
  get<T>(key: string, type: "json"): Promise<T | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

/** Asks the model about one answer. Null when it declines to judge. */
export type Judge = (puzzle: Puzzle, promptIndex: number, answer: string) => Promise<Verdict | null>;

/** The verdict already given for this answer, or null. */
export async function cachedVerdict(kv: KV, key: string): Promise<Verdict | null> {
  try {
    return await kv.get<Verdict>(key, "json");
  } catch (err) {
    // KV refuses reads past the daily limit too. The judge can still answer.
    console.error("cache read failed", err);
    return null;
  }
}

/** Asks the judge and keeps what it says. Null when it couldn't be reached. */
export async function freshVerdict(
  kv: KV,
  judge: Judge,
  puzzle: Puzzle,
  index: number,
  judged: string,
  key: string,
): Promise<Verdict | null> {
  let verdict: Verdict | null;
  try {
    verdict = await judge(puzzle, index, judged);
  } catch (err) {
    console.error("judge failed", err);
    verdict = null;
  }
  if (!verdict) return null;
  const out = stored(verdict, judged);
  try {
    await kv.put(key, JSON.stringify(out), { expirationTtl: CACHE_TTL });
  } catch (err) {
    // KV refuses writes past the daily limit (1,000 on the free plan). The verdict still stands.
    console.error("cache write failed", err);
  }
  return out;
}

/** A verdict as the cache keeps it and the game receives it. */
export function stored(verdict: Verdict, answer: string): Verdict {
  const out: Verdict = { valid: verdict.valid, name: verdict.name.trim().slice(0, MAX_ANSWER) || answer };
  if (verdict.tier) out.tier = verdict.tier;
  return out;
}

/**
 * The cache key for one verdict. It includes the prompt's wording (and an open prompt's judge
 * notes), so rewording a prompt never reuses old verdicts. The version at the front changes when the
 * judge's rules or the filing do (v6: the judge accepts far more, so old rejections mustn't be served).
 */
export function verdictKey(puzzle: Puzzle, index: number, name: string): string {
  const p = puzzle.prompts[index];
  return `v6:${puzzle.slug}:${index}:${textHash(p.kind === "list" ? p.text : `${p.text}\n${p.notes ?? ""}`)}:${name}`;
}

/** A short FNV-1a hash of a prompt's text, for cache keys. */
export function textHash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
}
