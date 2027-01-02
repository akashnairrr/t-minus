// One party room, as a Cloudflare Durable Object. It keeps the clock, the lives and the answer
// checks, so nothing a player's phone says about them is taken on trust. The rules themselves are in
// lib/party/rules.ts.
//
// WebSockets are accepted for hibernation and the turn clock is a storage alarm, so a room costs
// nothing while it waits for a player to type.
import Anthropic from "@anthropic-ai/sdk";
import { PARTY } from "@/data/party";
import { acceptFromVerdict } from "@/lib/validation/aiValidator";
import { listValidator } from "@/lib/validation/listValidator";
import { normalize } from "@/lib/validation/normalize";
import type { ValidateInput } from "@/lib/validation/types";
import { ANSWER_LENGTH, type ClientMessage, type FeedbackKind, type ServerMessage } from "@/lib/party/protocol";
import * as rules from "@/lib/party/rules";
import { judgedText, verdictName } from "./guard";
import { judge, type Verdict } from "./judge";
import { cachedVerdict, freshVerdict, verdictKey, type Judge, type KV } from "./verdict";

/** An answer sent just before the clock ran out may arrive just after. */
export const GRACE_MS = 600;
/** A check that never came back, because the server restarted in the middle of it. */
export const LOST_CHECK_MS = 10_000;
/** An empty room is forgotten after this. */
export const IDLE_MS = 10 * 60 * 1000;
const JUDGE_TIMEOUT_MS = 6000;
const MAX_SOCKETS = 30;
const MAX_MESSAGE = 1000;
/** Messages one socket may send in ten seconds. More are ignored. */
const FLOOD = 30;

interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface RoomEnv {
  ANTHROPIC_API_KEY: string;
  /** A key with its own spend limit, so a busy party can't switch off the daily judge. */
  PARTY_ANTHROPIC_API_KEY?: string;
  /** Only for local testing against a stand-in API. */
  ANTHROPIC_BASE_URL?: string;
  VERDICTS: KV;
  PARTY_PLAYER_LIMIT: RateLimit;
  PARTY_ROOM_LIMIT: RateLimit;
  PARTY_TOTAL_LIMIT: RateLimit;
}

/** The parts of a hibernatable WebSocket and a Durable Object's state this class uses. */
export interface Socket {
  send(message: string): void;
  close(code?: number, reason?: string): void;
  serializeAttachment(value: unknown): void;
  deserializeAttachment(): unknown;
}

export interface RoomContext {
  acceptWebSocket(socket: Socket): void;
  getWebSockets(): Socket[];
  blockConcurrencyWhile<T>(fn: () => Promise<T>): Promise<T>;
  setWebSocketAutoResponse?(pair: unknown): void;
  storage: {
    get<T>(key: string): Promise<T | undefined>;
    put(key: string, value: unknown): Promise<void>;
    deleteAll(): Promise<void>;
    setAlarm(time: number): Promise<void>;
    deleteAlarm(): Promise<void>;
  };
}

declare const WebSocketPair: new () => { 0: Socket; 1: Socket };
declare const WebSocketRequestResponsePair: (new (request: string, response: string) => unknown) | undefined;

interface Stored {
  room: rules.Room;
  /** When the last player's connection closed, or null while anyone is here. */
  emptySince: number | null;
}

const RULES: rules.Rules = { random: () => Math.random(), prompts: PARTY.prompts.length };
const promptText = (i: number) => PARTY.prompts[i].text;
const seatIdOf = (socket: Socket) => (socket.deserializeAttachment() as { seat?: string } | null)?.seat ?? null;

export class PartyRoom {
  private data: Stored | null = null;
  private sent = new WeakMap<Socket, number[]>();
  /** Swappable for tests. */
  judge: Judge;

  constructor(
    private ctx: RoomContext,
    private env: RoomEnv,
  ) {
    const client = new Anthropic({
      apiKey: env.PARTY_ANTHROPIC_API_KEY || env.ANTHROPIC_API_KEY,
      baseURL: env.ANTHROPIC_BASE_URL || undefined,
      timeout: JUDGE_TIMEOUT_MS,
      maxRetries: 0,
    });
    this.judge = (puzzle, index, answer) => judge(client, puzzle, index, answer);
    // the game pings to keep its connection open; answering that needn't wake the room
    if (typeof WebSocketRequestResponsePair === "function")
      ctx.setWebSocketAutoResponse?.(new WebSocketRequestResponsePair("ping", "pong"));
    void ctx.blockConcurrencyWhile(async () => {
      this.data = (await ctx.storage.get<Stored>("room")) ?? null;
    });
  }

  async fetch(request: Request): Promise<Response> {
    if (new URL(request.url).pathname === "/create") {
      const { code, size } = (await request.json()) as { code: string; size: number };
      return new Response(null, { status: (await this.create(code, size)) ? 204 : 409 });
    }
    const pair = new WebSocketPair();
    await this.open(pair[1]);
    return new Response(null, { status: 101, webSocket: pair[0] } as ResponseInit);
  }

  async create(code: string, size: number): Promise<boolean> {
    if (this.data) return false;
    this.data = { room: rules.newRoom(code, size), emptySince: Date.now() };
    await this.save();
    await this.schedule();
    return true;
  }

  /** Takes a new connection, and shows it who is in the room. */
  async open(socket: Socket) {
    const crowded = this.ctx.getWebSockets().length >= MAX_SOCKETS;
    this.ctx.acceptWebSocket(socket);
    socket.serializeAttachment({ seat: null });
    if (!this.data || crowded) {
      this.send(socket, { type: "error", code: this.data ? "full" : "no-room" });
      socket.close(4000, "no seat");
      return;
    }
    this.data.emptySince = null;
    this.send(socket, { type: "state", state: rules.view(this.data.room, null, Date.now(), promptText) });
    await this.save();
    await this.schedule();
  }

  async webSocketMessage(socket: Socket, raw: string | ArrayBuffer) {
    if (!this.data || typeof raw !== "string" || raw.length > MAX_MESSAGE || this.flooding(socket)) return;
    let msg: ClientMessage;
    try {
      msg = JSON.parse(raw) as ClientMessage;
    } catch {
      return;
    }
    if (typeof msg !== "object" || !msg) return;
    const { room } = this.data;
    const seat = seatIdOf(socket);
    const now = Date.now();

    if (msg.type === "join") {
      if (seat && rules.seatOf(room, seat)) return;
      if (typeof msg.name !== "string") return;
      const joined = rules.join(
        room,
        { name: msg.name, avatar: msg.avatar, token: typeof msg.token === "string" ? msg.token : undefined },
        () => crypto.randomUUID(),
      );
      if (!joined.ok) return this.send(socket, { type: "error", code: joined.error });
      // one connection per seat: an older tab is told to stand down
      for (const other of this.ctx.getWebSockets()) {
        if (other === socket || seatIdOf(other) !== joined.seat.id) continue;
        other.serializeAttachment({ seat: null });
        this.send(other, { type: "error", code: "replaced" });
        other.close(4001, "replaced");
      }
      socket.serializeAttachment({ seat: joined.seat.id });
      this.data.emptySince = null;
      this.send(socket, { type: "joined", seat: joined.seat.id, token: joined.seat.token });
      return this.commit();
    }

    if (!seat) return;
    if (msg.type === "answer") return this.answer(socket, seat, msg, now);
    if (msg.type === "start") {
      if (rules.start(room, seat, now, RULES)) await this.commit();
    } else if (msg.type === "again") {
      if (rules.again(room, seat)) await this.commit();
    } else if (msg.type === "leave") {
      socket.serializeAttachment({ seat: null });
      rules.leave(room, seat, now, RULES);
      await this.commit();
    }
  }

  private async answer(socket: Socket, seat: string, msg: { turn: number; text: string }, now: number) {
    const { room } = this.data!;
    const turn = room.turn;
    if (room.phase !== "playing" || !turn || turn.seat !== seat || msg.turn !== turn.n) return;
    // one check at a time, and nothing after the clock has run out
    if (turn.checkingSince !== null || now > turn.deadline + GRACE_MS) return;
    const text = typeof msg.text === "string" ? msg.text.trim() : "";
    if (text.length > ANSWER_LENGTH || !normalize(text)) return;

    const tell = (kind: FeedbackKind, shown?: string) =>
      this.send(socket, { type: "feedback", turn: turn.n, kind, ...(shown ? { text: shown } : {}) });
    const input: ValidateInput = {
      puzzle: PARTY,
      promptIndex: turn.prompt,
      answer: text,
      used: room.used,
      mode: "submit",
    };
    const listed = await listValidator.validate(input);
    if (listed.status === "accepted") {
      rules.accept(room, { id: listed.id, display: listed.display, tier: listed.tier ?? 1 }, now, RULES);
      return this.commit();
    }
    if (listed.status === "rejected" && listed.reason === "repeat") {
      tell("repeat", listed.display);
      rules.miss(room);
      return this.commit();
    }

    // not on the list: the clock stops while the judge looks
    rules.startCheck(turn, now);
    await this.commit();
    const ruling = await this.rule(seat, turn.prompt, text);
    // the turn may have ended meanwhile, if the player left
    if (this.data?.room.turn !== turn || turn.checkingSince === null) return;
    const after = Date.now();
    rules.endCheck(turn, after);
    if (ruling === "down") {
      tell("judge-down");
      rules.judgeDown(room, after, RULES);
      return this.commit();
    }
    const verdict = ruling === "slow" ? null : ruling;
    const result = verdict?.valid ? acceptFromVerdict(input, verdict) : null;
    if (result?.status === "accepted") {
      // sent in time, so it counts even if the verdict came after the clock ran out
      rules.accept(room, { id: result.id, display: result.display, tier: result.tier ?? 2 }, after, RULES);
      return this.commit();
    }
    if (ruling === "slow") tell("slow");
    else if (result?.status === "rejected") tell("repeat", result.display);
    else if (listed.status === "suggest") tell("suggest", listed.display);
    else tell("rejected");
    rules.miss(room);
    if (after > turn.deadline + GRACE_MS) rules.timeout(room, after, RULES);
    return this.commit();
  }

  /** The judge's word on an answer: from the cache, or asked now if the limits allow. */
  private async rule(seat: string, index: number, text: string): Promise<Verdict | "slow" | "down"> {
    const code = this.data!.room.code;
    const judged = judgedText(text);
    const key = verdictKey(PARTY, index, verdictName(judged));
    const cached = await cachedVerdict(this.env.VERDICTS, key);
    if (cached) return cached;
    if (!(await this.env.PARTY_PLAYER_LIMIT.limit({ key: `${code}:${seat}` })).success) return "slow";
    if (!(await this.env.PARTY_ROOM_LIMIT.limit({ key: code })).success) return "down";
    if (!(await this.env.PARTY_TOTAL_LIMIT.limit({ key: "all" })).success) return "down";
    return (await freshVerdict(this.env.VERDICTS, this.judge, PARTY, index, judged, key)) ?? "down";
  }

  async webSocketClose(socket: Socket) {
    await this.dropped(socket);
  }

  async webSocketError(socket: Socket) {
    await this.dropped(socket);
  }

  private async dropped(socket: Socket) {
    if (!this.data) return;
    const others = this.ctx.getWebSockets().filter((s) => s !== socket);
    const seat = seatIdOf(socket);
    const player = rules.seatOf(this.data.room, seat);
    if (player && !others.some((s) => seatIdOf(s) === seat)) player.connected = false;
    if (!others.length) this.data.emptySince = Date.now();
    await this.commit(socket);
  }

  async alarm() {
    if (!this.data) return;
    const { room, emptySince } = this.data;
    const now = Date.now();
    if (emptySince !== null && now >= emptySince + IDLE_MS && !this.ctx.getWebSockets().length) {
      this.data = null;
      await this.ctx.storage.deleteAll();
      return;
    }
    const turn = room.turn;
    if (room.phase === "playing" && turn) {
      if (turn.checkingSince !== null) {
        if (now >= turn.checkingSince + LOST_CHECK_MS) {
          rules.endCheck(turn, now);
          rules.judgeDown(room, now, RULES);
        }
      } else if (now >= turn.deadline + GRACE_MS) {
        rules.timeout(room, now, RULES);
      }
    }
    await this.commit();
  }

  /** Saves the room, tells everyone, and sets the next alarm. */
  private async commit(gone?: Socket) {
    const data = this.data;
    if (!data) return;
    const now = Date.now();
    for (const socket of this.ctx.getWebSockets()) {
      if (socket === gone) continue;
      this.send(socket, { type: "state", state: rules.view(data.room, seatIdOf(socket), now, promptText) });
    }
    await this.save();
    await this.schedule(gone);
  }

  private async save() {
    await this.ctx.storage.put("room", this.data);
  }

  /** The room's one alarm: the turn running out, or an empty room being forgotten. */
  private async schedule(gone?: Socket) {
    if (!this.data) return;
    const { room, emptySince } = this.data;
    const times: number[] = [];
    const turn = room.turn;
    if (room.phase === "playing" && turn)
      times.push(turn.checkingSince === null ? turn.deadline + GRACE_MS : turn.checkingSince + LOST_CHECK_MS);
    // only while nobody is connected, or a time already past would ring over and over
    if (emptySince !== null && !this.ctx.getWebSockets().some((s) => s !== gone)) times.push(emptySince + IDLE_MS);
    if (times.length) await this.ctx.storage.setAlarm(Math.min(...times));
    else await this.ctx.storage.deleteAlarm();
  }

  private flooding(socket: Socket): boolean {
    const now = Date.now();
    const recent = (this.sent.get(socket) ?? []).filter((t) => now - t < 10_000);
    recent.push(now);
    this.sent.set(socket, recent.slice(-FLOOD - 1));
    return recent.length > FLOOD;
  }

  private send(socket: Socket, message: ServerMessage) {
    try {
      socket.send(JSON.stringify(message));
    } catch {
      // it closed between being listed and being written to
    }
  }
}
