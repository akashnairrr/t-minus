import type { ValidateResponse, ValidateMode } from "@/lib/types";

/** One thing a player can name. `aliases[0]` is how we display it. */
export interface Entity {
  aliases: string[];
}

export interface PuzzlePrompt {
  part: import("@/lib/parts").PartId;
  text: string;
  /** Entity ids accepted for this prompt. */
  accept: string[];
  /** For the five scored prompts: each accepted entity id's tier for this prompt. */
  tiers?: Record<string, import("@/lib/scoring").Tier>;
}

export interface Puzzle {
  slug: string;
  category: string;
  entities: Record<string, Entity>;
  prompts: PuzzlePrompt[];
}

export interface ValidateInput {
  puzzle: Puzzle;
  promptIndex: number;
  answer: string;
  used: string[];
  mode: ValidateMode;
}

/**
 * Anything that can judge an answer. Today this is the accepted-list
 * validator; an AI-backed validator can implement the same interface and
 * be switched on in lib/validation/index.ts without touching the game.
 */
export interface AnswerValidator {
  name: string;
  validate(input: ValidateInput): Promise<ValidateResponse>;
}
