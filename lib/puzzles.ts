import { PUZZLES } from "@/data/puzzles";
import type { Puzzle } from "@/lib/validation/types";
import type { PublicPuzzle } from "@/lib/types";
import { dateForNumber, nextResetAt, puzzleNumberFor } from "./daily";

export function puzzleFor(n: number): Puzzle {
  const len = PUZZLES.length;
  const i = (((n - 1) % len) + len) % len;
  return PUZZLES[i];
}

/** Today's puzzle, chosen from the player's clock in UTC. */
export function todayPuzzle(now: number = Date.now()): { full: Puzzle; pub: PublicPuzzle } {
  const number = puzzleNumberFor(now);
  const full = puzzleFor(number);
  return {
    full,
    pub: {
      number,
      date: dateForNumber(number),
      category: full.category,
      prompts: full.prompts.map(({ part, text }) => ({ part, text })),
      nextResetAt: nextResetAt(now),
    },
  };
}
