import type { ValidateResponse, ValidateMode } from "@/lib/types";

/** One thing a player can name. `aliases[0]` is how we display it. */
export interface Entity {
  aliases: string[];
}

/**
 * How a prompt is checked. A "list" prompt names a category ("Name a bird"): its hand-made list
 * decides and the judge only fills gaps, strictly. The open kinds ask for a quality rather than a
 * category: "trait" ("an animal with spots or stripes"), "connection" (from any area: "something
 * that can retract") and "two-way" (two everyday conditions, for Nav and Fins: "something round
 * that you can eat"). Their `accept` list is a seed list, and the judge may accept creative but
 * defensible answers beyond it.
 */
export type PromptKind = "list" | "trait" | "connection" | "two-way";

export interface PuzzlePrompt {
  part: import("@/lib/parts").PartId;
  kind: PromptKind;
  text: string;
  /** Entity ids accepted for this prompt. For an open prompt, its seed list. */
  accept: string[];
  /** Open prompts only: what counts, for the judge ("retract: pulls back into itself or its housing"). */
  notes?: string;
  /** For scored prompts (all seven on theme days): each accepted entity id's tier for this prompt. */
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
