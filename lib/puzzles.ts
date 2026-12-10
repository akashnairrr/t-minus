import { PUZZLES } from "@/data/puzzles";
import type { Puzzle } from "@/lib/validation/types";
import type { PublicPuzzle } from "@/lib/types";
import { nextResetAt, puzzleNumberFor } from "./daily";

export const PUZZLE_NAMES = PUZZLES.map((p) => p.category);

/** Puzzle number n cycles through the list. Endless mode uses n = index + 1. */
export function puzzleFor(n: number): Puzzle {
  const len = PUZZLES.length;
  return PUZZLES[(((n - 1) % len) + len) % len];
}

/** What the screen needs to show for puzzle number n. */
export function publicPuzzle(n: number): PublicPuzzle {
  const p = puzzleFor(n);
  return {
    number: n,
    category: p.category,
    prompts: p.prompts.map(({ part, text }) => ({ part, text })),
    nextResetAt: nextResetAt(),
  };
}

/** Today's puzzle, from the player's clock in UTC. */
export function todayPuzzle(): PublicPuzzle {
  return publicPuzzle(puzzleNumberFor());
}
