// Turns the party prompts into a puzzle, so the daily game's list checker and judge can read them.
import type { Entity, Puzzle, PuzzlePrompt } from "@/lib/validation/types";
import type { Tier } from "@/lib/scoring";
import { normalize, variants } from "@/lib/validation/normalize";
import { PARTY_PROMPTS, type PartyDef } from "./prompts";

/** Builds one puzzle from the party prompts. An answer is the same answer whichever prompt lists it. */
export function buildParty(defs: PartyDef[]): Puzzle {
  const entities: Record<string, Entity> = {};
  const byName = new Map<string, string>();
  const add = (names: string[]) => {
    const found = names.flatMap((n) => variants(normalize(n)).map((v) => byName.get(v))).find(Boolean);
    const id = found ?? normalize(names[0]).replace(/ /g, "-");
    const entity = (entities[id] ??= { aliases: [] });
    for (const n of names) {
      if (byName.has(normalize(n))) continue;
      entity.aliases.push(n);
      byName.set(normalize(n), id);
    }
    return id;
  };
  const prompts = defs.map(([text, notes, ...lists]): PuzzlePrompt => {
    const tiers: Record<string, Tier> = {};
    lists.forEach((list, i) => {
      for (const item of list.split(",")) {
        const names = item
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean);
        if (names.length) tiers[add(names)] ??= (i + 1) as Tier;
      }
    });
    // `part` only means something on the daily rocket; a party prompt builds nothing.
    return { part: "booster", kind: "trait", text, notes, accept: Object.keys(tiers), tiers };
  });
  return { slug: "party", category: "Party", entities, prompts };
}

export const PARTY = buildParty(PARTY_PROMPTS);
