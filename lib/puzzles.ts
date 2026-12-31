import { ALL_SETS } from "@/data/puzzles";
import { SCHEDULE } from "@/data/schedule";
import type { Puzzle } from "@/lib/validation/types";
import type { PublicPuzzle } from "@/lib/types";
import { nextResetAt, puzzleNumberFor } from "./daily";

const BY_ID = new Map(ALL_SETS.map((s) => [s.slug, s]));

/** Every theme day, by name, for the endless-mode picker. */
export const SET_CHOICES = ALL_SETS.map((s) => ({ id: s.slug, name: s.category })).sort((a, b) =>
  a.name.localeCompare(b.name),
);
export const SET_IDS = ALL_SETS.map((s) => s.slug);

export function puzzleById(id: string): Puzzle {
  const p = BY_ID.get(id);
  if (!p) throw new Error(`Unknown puzzle set ${id}`);
  return p;
}

/**
 * The set for day n. The schedule is a fixed shuffled list, so every player gets
 * the same set and no set repeats. Past the end of the list it starts over.
 */
export function setIdForDay(n: number): string {
  const len = SCHEDULE.length;
  return SCHEDULE[(((n - 1) % len) + len) % len];
}

/** What the screen needs to show. `number` is the day number (or 0 in endless mode). */
export function publicPuzzle(setId: string, number: number): PublicPuzzle {
  const p = puzzleById(setId);
  return {
    number,
    setId,
    category: p.category,
    prompts: p.prompts.map(({ part, text }) => ({ part, text })),
    nextResetAt: nextResetAt(),
  };
}

/** Today's puzzle, from the player's clock. It changes at 00:00 IST. */
export function todayPuzzle(): PublicPuzzle {
  const n = puzzleNumberFor();
  return publicPuzzle(setIdForDay(n), n);
}
