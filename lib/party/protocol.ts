// The party mode's rules in numbers, and what the game and the room server say to each other.
// Both sides import this file, so it must not pull in prompts or answers.
import type { Tier } from "@/lib/scoring";

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 6;
export const NAME_LENGTH = 12;
export const AVATARS = 11;
export const ANSWER_LENGTH = 60;
/** For every room size, 1v1 too. A life is lost only when the clock runs out. */
export const LIVES = 3;
export const FIRST_SECONDS = 10;
export const LEAST_SECONDS = 4;
/** Extra seconds on your next turn for the grade of your answer. */
export const BONUS_SECONDS: Record<Tier, number> = { 1: 0, 2: 1, 3: 2 };
/** The most the clock stops in one turn while answers are checked. */
export const CHECK_PAUSE_MS = 6000;

export const turnSeconds = (round: number) => Math.max(LEAST_SECONDS, FIRST_SECONDS - (round - 1));

/** Room codes leave out I, L and O, which are easy to misread. */
export const CODE_LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ";
export const CODE_LENGTH = 5;
export const isRoomCode = (code: string) => new RegExp(`^[${CODE_LETTERS}]{${CODE_LENGTH}}$`).test(code);

/** A nickname as the room keeps it: no invisible characters, single spaces, 12 characters at most. */
export function cleanName(name: string): string {
  const kept = name
    .normalize("NFC")
    .replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cs}\p{Zl}\p{Zp}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  return [...kept].slice(0, NAME_LENGTH).join("").trim();
}

export type RoomPhase = "lobby" | "playing" | "over";
/** "waiting" players are in the room but not in this match. */
export type SeatStatus = "in" | "out" | "waiting";

export interface SeatView {
  id: string;
  name: string;
  /** 0 to 19, in the order of components/party/Avatar.tsx. */
  avatar: number;
  lives: number;
  /** Extra seconds waiting for this player's next turn. */
  bonus: number;
  status: SeatStatus;
  connected: boolean;
}

export type RoomEventKind = "accepted" | "miss" | "timeout" | "restarted" | "skipped" | "left";

/** The last thing that happened, for sounds and captions. `n` goes up with each one. */
export interface RoomEvent {
  n: number;
  kind: RoomEventKind;
  seat: string;
  answer?: string;
  tier?: Tier;
}

export interface TurnView {
  n: number;
  seat: string;
  prompt: string;
  /** This turn's whole time. */
  seconds: number;
  msLeft: number;
  /** The clock is stopped while an answer is checked. */
  checking: boolean;
}

export interface RoomView {
  code: string;
  size: number;
  phase: RoomPhase;
  /** This player's seat, or null before joining. */
  you: string | null;
  host: string | null;
  round: number;
  seats: SeatView[];
  turn: TurnView | null;
  winner: string | null;
  event: RoomEvent | null;
}

export type ClientMessage =
  | { type: "join"; name: string; avatar: number; token?: string }
  | { type: "start" }
  | { type: "answer"; turn: number; text: string }
  | { type: "again" }
  | { type: "leave" };

export type JoinError = "full" | "name-taken" | "avatar-taken" | "bad-name";

/** Why an answer didn't go through. Only the player who sent it is told. */
export type FeedbackKind = "rejected" | "repeat" | "suggest" | "slow" | "judge-down";

export type ServerMessage =
  | { type: "state"; state: RoomView }
  | { type: "joined"; seat: string; token: string }
  | { type: "feedback"; turn: number; kind: FeedbackKind; text?: string }
  | { type: "error"; code: JoinError | "no-room" | "replaced" };
