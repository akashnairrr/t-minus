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

/** Any puzzle by index, for endless mode. Numbered so puzzleFor(number) finds it again. */
export function puzzleByIndex(i: number): { full: Puzzle; pub: PublicPuzzle } {
  const full = PUZZLES[i];
  return {
    full,
    pub: {
      number: i + 1,
      date: "",
      category: full.category,
      prompts: full.prompts.map(({ part, text }) => ({ part, text })),
      nextResetAt: nextResetAt(),
    },
  };
}

export const PUZZLE_COUNT = PUZZLES.length;
export const PUZZLE_NAMES = PUZZLES.map((p) => p.category);
