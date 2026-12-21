import type { PartId, Stage } from "./parts";
import type { EndingId, Tier } from "./scoring";

/** Puzzle as the browser sees it: no answers. */
export interface PublicPuzzle {
  number: number;
  setId: string;
  category: string;
  prompts: { part: PartId; text: string }[];
  nextResetAt: number; // epoch ms of the next 00:00 UTC
}

export type ValidateMode = "submit" | "timeout";

export type ValidateResponse =
  | {
      status: "accepted";
      id: string;
      display: string;
      tier?: Tier;
      judged?: true; // the judge accepted it, not the list
    }
  | { status: "rejected"; reason: "empty" | "repeat" | "not-accepted"; display?: string }
  | { status: "suggest"; id: string; display: string };

export interface PartResult {
  part: PartId;
  attached: boolean;
  answer?: string; // display form of the accepted answer
  tier?: Tier; // how obscure the answer is, for the five scored parts
}

export type RunPhase =
  | "intro" // before pressing start
  | "ready" // between prompts, waiting for Next
  | "countdown" // 3 second lead-in
  | "answering" // 25 second timer running
  | "resolved" // the prompt was answered or missed
  | "launch" // launch animation playing
  | "done";

export interface RunState {
  puzzleNumber: number;
  setId: string; // which prompt set this run uses
  phase: RunPhase;
  index: number; // current prompt index
  results: PartResult[];
  used: string[];
  countdownEndsAt?: number;
  deadline?: number;
  stage?: Stage; // which launch animation plays
  ending?: EndingId;
}

export interface Stats {
  played: number;
  escapes: number;
  currentStreak: number;
  maxStreak: number;
  lastPlayed: number | null; // puzzle number
  stages: Record<Stage, number>;
  endings?: Partial<Record<EndingId, number>>;
}
