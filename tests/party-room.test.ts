import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PARTY } from "@/data/party";
import type { RoomView, ServerMessage } from "@/lib/party/protocol";
import type { Judge } from "@/worker/src/verdict";
import { IDLE_MS, PartyRoom, type RoomContext, type RoomEnv, type Socket } from "@/worker/src/room";
import { handle, type Env } from "@/worker/src/index";

class FakeSocket implements Socket {
  messages: ServerMessage[] = [];
  closed = false;
  private attachment: unknown = null;
  constructor(private all: Set<FakeSocket>) {}
  send(text: string) {
    if (this.closed) throw new Error("closed");
    this.messages.push(JSON.parse(text) as ServerMessage);
  }
  close() {
    this.closed = true;
    this.all.delete(this);
  }
  serializeAttachment(value: unknown) {
    this.attachment = value;
  }
  deserializeAttachment() {
    return this.attachment;
  }
  /** The newest view of the room this player was sent. */
  get state(): RoomView {
    const last = [...this.messages].reverse().find((m) => m.type === "state");
    if (last?.type !== "state") throw new Error("no state yet");
    return last.state;
  }
  of<T extends ServerMessage["type"]>(type: T) {
    return this.messages.filter((m): m is Extract<ServerMessage, { type: T }> => m.type === type);
  }
}

function world(over: { player?: boolean; room?: boolean } = {}) {
  const sockets = new Set<FakeSocket>();
  const stored = new Map<string, unknown>();
  const cache = new Map<string, string>();
  const alarm: { at: number | null } = { at: null };
  const ctx: RoomContext = {
    acceptWebSocket: (s) => void sockets.add(s as FakeSocket),
    getWebSockets: () => [...sockets],
    blockConcurrencyWhile: (fn) => fn(),
    storage: {
      get: async <T>(k: string) => structuredClone(stored.get(k)) as T | undefined,
      put: async (k, v) => void stored.set(k, structuredClone(v)),
      deleteAll: async () => stored.clear(),
      setAlarm: async (t) => void (alarm.at = t),
      deleteAlarm: async () => void (alarm.at = null),
    },
  };
  const env: RoomEnv = {
    ANTHROPIC_API_KEY: "test",
    VERDICTS: {
      get: async (k: string) => (cache.has(k) ? JSON.parse(cache.get(k)!) : null),
      put: async (k: string, v: string) => void cache.set(k, v),
    },
    PARTY_PLAYER_LIMIT: { limit: async () => ({ success: over.player ?? true }) },
    PARTY_ROOM_LIMIT: { limit: async () => ({ success: over.room ?? true }) },
    PARTY_TOTAL_LIMIT: { limit: async () => ({ success: true }) },
  };
  return { sockets, stored, cache, alarm, ctx, env };
}

/** A room as the runtime hands it over: loaded, since nothing reaches it while it loads. */
async function wake(ctx: RoomContext, env: RoomEnv) {
  const room = new PartyRoom(ctx, env);
  await vi.advanceTimersByTimeAsync(0);
  return room;
}

/** A room with two players in a match, the first of whom has the power cell. */
async function match(judge: Judge = async () => null, over: Parameters<typeof world>[0] = {}) {
  const w = world(over);
  const room = await wake(w.ctx, w.env);
  room.judge = judge;
  expect(await room.create("ABCDE", 4)).toBe(true);
  const players = [];
  for (const [i, name] of ["Mira", "Sid"].entries()) {
    const socket = new FakeSocket(w.sockets);
    await room.open(socket);
    await room.webSocketMessage(socket, JSON.stringify({ type: "join", name, avatar: i }));
    players.push(socket);
  }
  const [a, b] = players;
  await room.webSocketMessage(a, JSON.stringify({ type: "start" }));
  const say = (socket: FakeSocket, text: string) =>
    room.webSocketMessage(socket, JSON.stringify({ type: "answer", turn: socket.state.turn!.n, text }));
  const prompt = () => PARTY.prompts.find((p) => p.text === a.state.turn!.prompt)!;
  const listed = (tier = 1) => PARTY.entities[prompt().accept.find((id) => prompt().tiers![id] === tier)!].aliases[0];
  return { ...w, room, a, b, say, listed };
}

beforeEach(() => {
  vi.useFakeTimers({ now: 1_000_000 });
  // the first of any choice: the first player starts
  vi.spyOn(Math, "random").mockReturnValue(0);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("party room", () => {
  it("tells a connection to a room that doesn't exist", async () => {
    const w = world();
    const room = await wake(w.ctx, w.env);
    const socket = new FakeSocket(w.sockets);
    await room.open(socket);
    expect(socket.messages).toEqual([{ type: "error", code: "no-room" }]);
    expect(socket.closed).toBe(true);
    expect(w.stored.size).toBe(0);
  });

  it("won't make the same room twice", async () => {
    const w = world();
    const room = await wake(w.ctx, w.env);
    expect(await room.create("ABCDE", 4)).toBe(true);
    expect(await room.create("ABCDE", 4)).toBe(false);
  });

  it("takes a listed answer without asking the judge, and passes the cell on", async () => {
    const judge = vi.fn<Judge>();
    const { a, b, say, listed } = await match(judge);
    expect(a.state).toMatchObject({ phase: "playing", turn: { seat: a.state.you, seconds: 10, msLeft: 10_000 } });
    const word = listed(3);
    await say(a, word);
    expect(judge).not.toHaveBeenCalled();
    expect(b.state.event).toMatchObject({ kind: "accepted", seat: a.state.you, answer: word, tier: 3 });
    expect(b.state.turn!.seat).toBe(b.state.you);
  });

  it("ignores answers out of turn, for an old turn, and from strangers", async () => {
    const { room, sockets, a, b, say, listed } = await match();
    await say(b, listed());
    await room.webSocketMessage(a, JSON.stringify({ type: "answer", turn: 99, text: listed() }));
    const stranger = new FakeSocket(sockets);
    await room.open(stranger);
    await room.webSocketMessage(stranger, JSON.stringify({ type: "answer", turn: 1, text: listed() }));
    await room.webSocketMessage(a, "not json");
    await room.webSocketMessage(a, "null");
    expect(a.state.turn).toMatchObject({ n: 1, seat: a.state.you });
  });

  it("asks the judge about anything else, and keeps its verdict", async () => {
    const judge = vi.fn<Judge>(async () => ({ valid: true, name: "Quokka", tier: 3 }));
    const { a, b, say, cache } = await match(judge);
    await say(a, "quokka");
    expect(b.state.event).toMatchObject({ kind: "accepted", answer: "Quokka", tier: 3 });
    expect(cache.size).toBe(1);
    // no repeats in a match
    await say(b, "quokka");
    expect(b.of("feedback").at(-1)).toMatchObject({ kind: "repeat" });
    expect(b.state.turn!.seat).toBe(b.state.you);
  });

  it("tells only the player who got it wrong, and takes no life", async () => {
    const { a, b, say } = await match(async () => ({ valid: false, name: "x" }));
    await say(a, "zzzzzz");
    expect(a.of("feedback").at(-1)).toMatchObject({ kind: "rejected" });
    expect(b.of("feedback")).toEqual([]);
    expect(JSON.stringify(b.messages)).not.toContain("zzzzzz");
    expect(a.state.seats.map((s) => s.lives)).toEqual([3, 3]);
    expect(a.state.turn!.seat).toBe(a.state.you);
  });

  it("stops the clock while the judge looks, and counts an answer sent in time", async () => {
    let decide!: () => void;
    const judge: Judge = () => new Promise((done) => (decide = () => done({ valid: true, name: "Quokka", tier: 1 })));
    const { room, a, b, say } = await match(judge);
    vi.advanceTimersByTime(9000);
    const asking = say(a, "quokka");
    await vi.advanceTimersByTimeAsync(0);
    expect(b.state.turn).toMatchObject({ checking: true, msLeft: 1000 });
    // six seconds of stopped clock and the last one both go by
    vi.advanceTimersByTime(7500);
    await room.alarm();
    expect(b.state.turn!.seat).toBe(a.state.you);
    decide();
    await asking;
    expect(b.state.event).toMatchObject({ kind: "accepted", seat: a.state.you });
  });

  it("takes a life when the alarm finds the clock out", async () => {
    const { room, alarm, a } = await match();
    expect(alarm.at).toBe(Date.now() + 10_600);
    await room.alarm();
    expect(a.state.seats[0].lives).toBe(3);
    vi.advanceTimersByTime(10_600);
    await room.alarm();
    expect(a.state.seats[0].lives).toBe(2);
    expect(a.state.event).toMatchObject({ kind: "timeout" });
    expect(a.state.turn!.n).toBe(2);
  });

  it("starts the turn over when the judge can't be reached", async () => {
    const { a, say } = await match(async () => {
      throw new Error("down");
    });
    vi.advanceTimersByTime(8000);
    await say(a, "quokka");
    expect(a.of("feedback").at(-1)).toMatchObject({ kind: "judge-down" });
    expect(a.state.turn).toMatchObject({ n: 1, msLeft: 10_000 });
  });

  it("rejects rather than restarts when one player asks too often", async () => {
    const judge = vi.fn<Judge>();
    const { a, say } = await match(judge, { player: false });
    await say(a, "quokka");
    expect(judge).not.toHaveBeenCalled();
    expect(a.of("feedback").at(-1)).toMatchObject({ kind: "slow" });
    expect(a.state.turn!.n).toBe(1);
  });

  it("gives a dropped player their seat back, and moves the host on meanwhile", async () => {
    const { room, sockets, a, b } = await match();
    const token = a.of("joined")[0].token;
    a.close();
    await room.webSocketClose(a);
    expect(b.state.seats[0].connected).toBe(false);
    expect(b.state.host).toBe(b.state.you);
    const back = new FakeSocket(sockets);
    await room.open(back);
    await room.webSocketMessage(back, JSON.stringify({ type: "join", name: "", avatar: 0, token }));
    expect(back.state.you).toBe(a.of("joined")[0].seat);
    expect(back.state.seats[0].connected).toBe(true);
  });

  it("stands an older tab down", async () => {
    const { room, sockets, a } = await match();
    const tab = new FakeSocket(sockets);
    await room.open(tab);
    await room.webSocketMessage(
      tab,
      JSON.stringify({ type: "join", name: "", avatar: 0, token: a.of("joined")[0].token }),
    );
    expect(a.of("error")).toEqual([{ type: "error", code: "replaced" }]);
    expect(a.closed).toBe(true);
    expect(tab.state.seats[0].connected).toBe(true);
  });

  it("survives being put to sleep, and forgets an empty room", async () => {
    const { room, ctx, env, stored, a, b } = await match();
    const woken = await wake(ctx, env);
    await vi.advanceTimersByTimeAsync(10_600);
    await woken.alarm();
    expect(b.state.seats[0].lives).toBe(2);
    for (const s of [a, b]) {
      s.close();
      await woken.webSocketClose(s);
    }
    vi.advanceTimersByTime(IDLE_MS);
    await woken.alarm();
    expect(stored.size).toBe(0);
    expect(room).toBeDefined();
  });

  it("never leaves an alarm set in the past while someone is connected", async () => {
    const w = world();
    const room = await wake(w.ctx, w.env);
    await room.create("ABCDE", 4);
    const socket = new FakeSocket(w.sockets);
    await room.open(socket);
    // put to sleep before a word was said, then woken by a late alarm
    vi.advanceTimersByTime(IDLE_MS * 2);
    const woken = await wake(w.ctx, w.env);
    await woken.alarm();
    expect(w.alarm.at).toBeNull();
    expect(w.stored.size).toBe(1);
  });

  it("ignores a flood", async () => {
    const { room, a } = await match();
    for (let i = 0; i < 40; i++) await room.webSocketMessage(a, JSON.stringify({ type: "leave-me" }));
    const sent = a.messages.length;
    await room.webSocketMessage(a, JSON.stringify({ type: "leave" }));
    expect(a.messages.length).toBe(sent);
  });
});

describe("party routes", () => {
  const origin = "https://t-minus.site";
  function env(over: { create?: boolean; taken?: number } = {}) {
    let taken = over.taken ?? 0;
    const asked: string[] = [];
    return {
      asked,
      env: {
        ALLOWED_ORIGINS: origin,
        PARTY_CREATE_LIMIT: { limit: async () => ({ success: over.create ?? true }) },
        PARTY_JOIN_LIMIT: { limit: async () => ({ success: true }) },
        ROOMS: {
          idFromName: (name: string) => name,
          get: (id: string) => ({
            fetch: async (r: Request) => {
              asked.push(`${id} ${new URL(r.url).pathname}`);
              return new Response(null, { status: taken-- > 0 ? 409 : 204 });
            },
          }),
        },
      } as unknown as Env,
    };
  }
  const judge = vi.fn();
  const create = (body: unknown, from = origin) =>
    new Request("https://judge.example/party/create", {
      method: "POST",
      headers: { Origin: from, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  it("makes a room under a fresh code", async () => {
    const { env: e, asked } = env({ taken: 1 });
    const res = await handle(create({ size: 4 }), e, { judge });
    expect(res.status).toBe(200);
    const { code } = (await res.json()) as { code: string };
    expect(code).toMatch(/^[A-HJKMNP-Z]{5}$/);
    expect(asked).toHaveLength(2);
  });

  it("checks the size, the origin and the limit", async () => {
    expect((await handle(create({ size: 1 }), env().env, { judge })).status).toBe(400);
    expect((await handle(create({ size: 11 }), env().env, { judge })).status).toBe(400);
    expect((await handle(create({ size: 4 }, "https://evil.example"), env().env, { judge })).status).toBe(403);
    expect((await handle(create({ size: 4 }), env({ create: false }).env, { judge })).status).toBe(429);
  });

  it("only connects a WebSocket from the game to a well-formed code", async () => {
    const socket = (code: string, headers: Record<string, string> = {}) =>
      new Request(`https://judge.example/party/ws?room=${code}`, {
        headers: { Origin: origin, Upgrade: "websocket", ...headers },
      });
    const { env: e, asked } = env();
    expect((await handle(socket("ABCDE", { Origin: "https://evil.example" }), e, { judge })).status).toBe(403);
    expect((await handle(socket("abc"), e, { judge })).status).toBe(400);
    await handle(socket("ABCDE"), e, { judge });
    expect(asked).toEqual(["ABCDE /party/ws"]);
  });
});
