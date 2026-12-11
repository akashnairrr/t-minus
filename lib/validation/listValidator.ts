import type { AnswerValidator, ValidateInput } from "./types";
import type { ValidateResponse } from "@/lib/types";
import { levenshtein, normalize, typoBudget, variants } from "./normalize";

/** Map of normalised alias -> entity id, built once per puzzle. */
const aliasCache = new WeakMap<object, Map<string, string>>();

function aliasMap(input: ValidateInput): Map<string, string> {
  let map = aliasCache.get(input.puzzle);
  if (!map) {
    map = new Map();
    for (const [id, e] of Object.entries(input.puzzle.entities)) {
      for (const a of e.aliases) map.set(normalize(a), id);
    }
    aliasCache.set(input.puzzle, map);
  }
  return map;
}

function display(input: ValidateInput, id: string): string {
  return input.puzzle.entities[id]?.aliases[0] ?? id;
}

export const listValidator: AnswerValidator = {
  name: "list",
  async validate(input): Promise<ValidateResponse> {
    const prompt = input.puzzle.prompts[input.promptIndex];
    const norm = normalize(input.answer);
    if (!norm) return { status: "rejected", reason: "empty" };

    const map = aliasMap(input);
    const accept = new Set(prompt.accept);
    const used = new Set(input.used);

    // 1. Exact match (allowing simple plurals).
    let known = false;
    for (const v of variants(norm)) {
      const id = map.get(v);
      if (!id) continue;
      known = true;
      if (used.has(id)) {
        return { status: "rejected", reason: "repeat", display: display(input, id) };
      }
      if (accept.has(id)) {
        const tier = prompt.tiers?.[id];
        return { status: "accepted", id, display: display(input, id), ...(tier ? { tier } : {}) };
      }
    }

    // 2. When time runs out we match the box directly: no suggestions.
    // A real answer that just doesn't fit the prompt gets no suggestion either.
    if (input.mode === "timeout" || known) {
      return { status: "rejected", reason: "not-accepted" };
    }

    // 3. Close typo of an accepted, unused answer -> offer a suggestion.
    const budget = typoBudget(norm.length);
    if (budget > 0) {
      let best: { id: string; d: number } | null = null;
      for (const [alias, id] of map) {
        if (!accept.has(id) || used.has(id)) continue;
        if (Math.abs(alias.length - norm.length) > budget) continue;
        const d = levenshtein(norm, alias);
        if (d <= budget && (!best || d < best.d)) best = { id, d };
      }
      if (best) {
        return { status: "suggest", id: best.id, display: display(input, best.id) };
      }
    }

    return { status: "rejected", reason: "not-accepted" };
  },
};
