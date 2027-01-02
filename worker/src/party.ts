// The way into the party rooms: making one, and connecting a player's WebSocket to it. The Worker
// has already checked the request comes from the game's own site.
import { CODE_LENGTH, CODE_LETTERS, isRoomCode, MAX_PLAYERS, MIN_PLAYERS } from "@/lib/party/protocol";

interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

/** The parts of a Durable Object namespace this Worker uses. */
export interface Rooms {
  idFromName(name: string): unknown;
  get(id: unknown): { fetch(request: Request): Promise<Response> };
}

export interface PartyEnv {
  ROOMS: Rooms;
  /** Rooms made from one connection. */
  PARTY_CREATE_LIMIT: RateLimit;
  /** Sockets opened from one connection, which also slows anyone guessing codes. */
  PARTY_JOIN_LIMIT: RateLimit;
}

type Json = (body: unknown, status?: number) => Response;

const room = (env: PartyEnv, code: string) => env.ROOMS.get(env.ROOMS.idFromName(code));

export function randomCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(CODE_LENGTH));
  return Array.from(bytes, (b) => CODE_LETTERS[b % CODE_LETTERS.length]).join("");
}

export async function createRoom(
  body: Record<string, unknown>,
  env: PartyEnv,
  player: string,
  json: Json,
): Promise<Response> {
  const size = body.size;
  if (typeof size !== "number" || !Number.isInteger(size) || size < MIN_PLAYERS || size > MAX_PLAYERS)
    return json({ error: "bad size" }, 400);
  if (!(await env.PARTY_CREATE_LIMIT.limit({ key: player })).success) return json({ error: "slow down" }, 429);
  // A code already in use answers 409; with millions of codes a second try is nearly always enough.
  for (let tries = 0; tries < 5; tries++) {
    const code = randomCode();
    const res = await room(env, code).fetch(
      new Request("https://room/create", { method: "POST", body: JSON.stringify({ code, size }) }),
    );
    if (res.ok) return json({ code });
    if (res.status !== 409) break;
  }
  return json({ error: "unavailable" }, 503);
}

export async function joinRoom(
  request: Request,
  env: PartyEnv,
  url: URL,
  player: string,
  json: Json,
): Promise<Response> {
  const code = url.searchParams.get("room") ?? "";
  if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") return json({ error: "not a websocket" }, 426);
  if (!isRoomCode(code)) return json({ error: "bad code" }, 400);
  if (!(await env.PARTY_JOIN_LIMIT.limit({ key: player })).success) return json({ error: "slow down" }, 429);
  return room(env, code).fetch(request);
}
