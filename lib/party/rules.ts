// The party mode's rules, with no network or storage in them. The room server (worker/src/room.ts)
// holds one `Room`, calls these on it and sends players what `view` returns.
import type { Tier } from "@/lib/scoring";
import {
  AVATARS,
  BONUS_SECONDS,
  CHECK_PAUSE_MS,
  cleanName,
  LIVES,
  MIN_PLAYERS,
  turnSeconds,
  type JoinError,
  type RoomEvent,
  type RoomPhase,
  type RoomView,
  type SeatView,
} from "./protocol";

export interface Seat extends Omit<SeatView, "connected"> {
  /** Gets this player their seat back after a dropped connection. Never sent to anyone else. */
  token: string;
  connected: boolean;
  /** Left on purpose; the seat goes when the next match is set up. */
  left?: boolean;
}

export interface Turn {
  n: number;
  seat: string;
  prompt: number;
  seconds: number;
  /** When the clock runs out, not counting a check now under way. */
  deadline: number;
  /** How much longer this turn's clock may still stop for checks. */
  pauseLeft: number;
  checkingSince: number | null;
  /** How often the turn started over because the judge was down. */
  restarts: number;
}

export interface Room {
  code: string;
  size: number;
  phase: RoomPhase;
  /** In joining order, which is also the order round the circle. */
  seats: Seat[];
  round: number;
  /** Who has had a turn this round. */
  played: string[];
  /** The prompt everyone answers this round. */
  prompt: number;
  turn: Turn | null;
  /** How many turns the room has started, so a late answer can't count for the next one. */
  turns: number;
  /** Answers used in this match. */
  used: string[];
  /** Prompts not asked yet. */
  deck: number[];
  winner: string | null;
  event: RoomEvent | null;
  events: number;
}

export interface Rules {
  /** 0 up to, but not including, 1. */
  random: () => number;
  /** How many prompts there are. */
  prompts: number;
}

export function newRoom(code: string, size: number): Room {
  return {
    code,
    size,
    phase: "lobby",
    seats: [],
    round: 1,
    played: [],
    prompt: 0,
    turn: null,
    turns: 0,
    used: [],
    deck: [],
    winner: null,
    event: null,
    events: 0,
  };
}

export const seatOf = (room: Room, id: string | null | undefined) => room.seats.find((s) => s.id === id && !s.left);

/** The host is the longest-standing player who is here. */
export function hostOf(room: Room): Seat | null {
  return room.seats.find((s) => s.connected && !s.left) ?? null;
}

const present = (room: Room) => room.seats.filter((s) => !s.left);
const inPlay = (room: Room) => room.seats.filter((s) => s.status === "in");

/**
 * Gives up a seat. Whoever played in the match on show keeps their place on the deck until the next one is
 * set up, so the last scene still has its winner; anyone else goes at once.
 */
function vacate(room: Room, seat: Seat) {
  seat.connected = false;
  if (seat.status === "waiting") room.seats.splice(room.seats.indexOf(seat), 1);
  else seat.left = true;
}

export type Joined = { ok: true; seat: Seat } | { ok: false; error: JoinError };

/**
 * Takes a seat, or takes it back with the token from last time. Anyone arriving mid-match waits for
 * the next one. `ids` makes the new seat's id and token.
 */
export function join(room: Room, who: { name: string; avatar: number; token?: string }, ids: () => string): Joined {
  const back = who.token ? present(room).find((s) => s.token === who.token) : undefined;
  if (back) {
    back.connected = true;
    return { ok: true, seat: back };
  }
  const name = cleanName(who.name);
  if (!name) return { ok: false, error: "bad-name" };
  const avatar = Number.isInteger(who.avatar) && who.avatar >= 0 && who.avatar < AVATARS ? who.avatar : null;
  if (avatar === null) return { ok: false, error: "avatar-taken" };

  // Between matches, a player who has dropped out makes way when the room is full.
  const between = room.phase !== "playing";
  let away: Seat | undefined;
  if (present(room).length >= room.size) {
    away = between ? present(room).find((s) => !s.connected) : undefined;
    if (!away) return { ok: false, error: "full" };
  }
  const others = present(room).filter((s) => s !== away);
  if (others.some((s) => s.name.toLowerCase() === name.toLowerCase())) return { ok: false, error: "name-taken" };
  if (others.some((s) => s.avatar === avatar)) return { ok: false, error: "avatar-taken" };
  if (away) vacate(room, away);

  const seat: Seat = {
    id: ids(),
    token: ids(),
    name,
    avatar,
    lives: LIVES,
    bonus: 0,
    status: "waiting",
    connected: true,
  };
  room.seats.push(seat);
  return { ok: true, seat };
}

function happened(room: Room, event: Omit<RoomEvent, "n">) {
  room.event = { n: ++room.events, ...event };
}

function draw(room: Room, rules: Rules): number {
  if (!room.deck.length) {
    room.deck = Array.from({ length: rules.prompts }, (_, i) => i);
    for (let i = room.deck.length - 1; i > 0; i--) {
      const j = Math.floor(rules.random() * (i + 1));
      [room.deck[i], room.deck[j]] = [room.deck[j], room.deck[i]];
    }
  }
  return room.deck.pop()!;
}

function beginTurn(room: Room, seat: Seat, now: number) {
  const seconds = turnSeconds(room.round) + seat.bonus;
  seat.bonus = 0;
  room.played.push(seat.id);
  room.turn = {
    n: ++room.turns,
    seat: seat.id,
    prompt: room.prompt,
    seconds,
    deadline: now + seconds * 1000,
    pauseLeft: CHECK_PAUSE_MS,
    checkingSince: null,
    restarts: 0,
  };
}

function finish(room: Room) {
  room.phase = "over";
  room.turn = null;
  room.winner = inPlay(room)[0]?.id ?? null;
}

/** Passes the power cell clockwise. A round ends when everyone still in has had a turn. */
function advance(room: Room, now: number, rules: Rules) {
  const left = inPlay(room);
  if (left.length <= 1) return finish(room);
  const from = room.seats.findIndex((s) => s.id === room.turn?.seat);
  const order = room.seats.map((_, i) => room.seats[(from + 1 + i) % room.seats.length]);
  const next = order.find((s) => s.status === "in")!;
  if (left.every((s) => room.played.includes(s.id))) {
    room.round++;
    room.played = [];
    room.prompt = draw(room, rules);
  }
  beginTurn(room, next, now);
}

/** The host starts a match with everyone who is here. */
export function start(room: Room, by: string, now: number, rules: Rules): boolean {
  if (room.phase !== "lobby" || hostOf(room)?.id !== by) return false;
  const players = present(room).filter((s) => s.connected);
  if (players.length < MIN_PLAYERS) return false;
  for (const s of room.seats) {
    s.status = players.includes(s) ? "in" : "waiting";
    s.lives = LIVES;
    s.bonus = 0;
  }
  room.phase = "playing";
  room.round = 1;
  room.played = [];
  room.used = [];
  room.winner = null;
  room.event = null;
  room.prompt = draw(room, rules);
  beginTurn(room, players[Math.floor(rules.random() * players.length)], now);
  return true;
}

/** Back to the lobby after a match, with everyone who is still around. */
export function again(room: Room, by: string): boolean {
  if (room.phase !== "over" || hostOf(room)?.id !== by) return false;
  room.seats = present(room);
  for (const s of room.seats) {
    s.status = "waiting";
    s.lives = LIVES;
    s.bonus = 0;
  }
  room.phase = "lobby";
  room.winner = null;
  room.event = null;
  return true;
}

/** Leaving for good. Mid-match it counts as being knocked out. */
export function leave(room: Room, id: string, now: number, rules: Rules) {
  const seat = seatOf(room, id);
  if (!seat) return;
  const wasIn = seat.status === "in";
  vacate(room, seat);
  if (room.phase !== "playing" || seat.status === "waiting") return;
  seat.status = "out";
  seat.lives = 0;
  happened(room, { kind: "left", seat: id });
  if (!wasIn) return;
  if (room.turn?.seat === id) advance(room, now, rules);
  else if (inPlay(room).length <= 1) finish(room);
}

/** Milliseconds on the clock. It stands still while an answer is checked, up to the turn's allowance. */
export function msLeft(turn: Turn, now: number): number {
  const paused = turn.checkingSince === null ? 0 : Math.min(now - turn.checkingSince, turn.pauseLeft);
  return Math.max(0, turn.deadline + paused - now);
}

export function startCheck(turn: Turn, now: number) {
  turn.checkingSince = now;
}

export function endCheck(turn: Turn, now: number) {
  if (turn.checkingSince === null) return;
  const paused = Math.max(0, Math.min(now - turn.checkingSince, turn.pauseLeft));
  turn.deadline += paused;
  turn.pauseLeft -= paused;
  turn.checkingSince = null;
}

export function accept(room: Room, answer: { id: string; display: string; tier: Tier }, now: number, rules: Rules) {
  const seat = seatOf(room, room.turn?.seat);
  if (room.phase !== "playing" || !seat) return;
  room.used.push(answer.id);
  seat.bonus = BONUS_SECONDS[answer.tier];
  happened(room, { kind: "accepted", seat: seat.id, answer: answer.display, tier: answer.tier });
  advance(room, now, rules);
}

/** A wrong try costs nothing; the others just see that it was one. */
export function miss(room: Room) {
  if (room.turn) happened(room, { kind: "miss", seat: room.turn.seat });
}

/** The clock ran out: one life gone, and the power cell moves on. */
export function timeout(room: Room, now: number, rules: Rules) {
  const seat = room.seats.find((s) => s.id === room.turn?.seat);
  if (room.phase !== "playing" || !seat) return;
  seat.lives = Math.max(0, seat.lives - 1);
  seat.bonus = 0;
  if (!seat.lives) seat.status = "out";
  happened(room, { kind: "timeout", seat: seat.id });
  advance(room, now, rules);
}

/**
 * The judge couldn't be reached: the turn starts over with no life lost. If that happens twice in one
 * turn, the power cell moves on instead, so a dead judge can't hold a match on one player.
 */
export function judgeDown(room: Room, now: number, rules: Rules) {
  const turn = room.turn;
  if (room.phase !== "playing" || !turn) return;
  if (turn.restarts > 0) {
    happened(room, { kind: "skipped", seat: turn.seat });
    return advance(room, now, rules);
  }
  turn.restarts++;
  turn.deadline = now + turn.seconds * 1000;
  turn.pauseLeft = CHECK_PAUSE_MS;
  turn.checkingSince = null;
  happened(room, { kind: "restarted", seat: turn.seat });
}

/** The room as one player sees it. */
export function view(room: Room, you: string | null, now: number, promptText: (i: number) => string): RoomView {
  const turn = room.turn;
  return {
    code: room.code,
    size: room.size,
    phase: room.phase,
    you: seatOf(room, you)?.id ?? null,
    host: hostOf(room)?.id ?? null,
    round: room.round,
    seats: room.seats.map(({ id, name, avatar, lives, bonus, status, connected }) => ({
      id,
      name,
      avatar,
      lives,
      bonus,
      status,
      connected,
    })),
    turn: turn
      ? {
          n: turn.n,
          seat: turn.seat,
          prompt: promptText(turn.prompt),
          seconds: turn.seconds,
          msLeft: msLeft(turn, now),
          checking: turn.checkingSince !== null,
        }
      : null,
    winner: room.winner,
    event: room.event,
  };
}
