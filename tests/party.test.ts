import { describe, expect, it } from "vitest";
import { PARTY } from "@/data/party";
import { PARTY_PROMPTS } from "@/data/party/prompts";
import { ALL_SETS } from "@/data/puzzles";
import { lintPrompt } from "@/scripts/lint-prompts";
import { AVATARS, cleanName, isRoomCode, MAX_PLAYERS, turnSeconds } from "@/lib/party/protocol";
import * as rules from "@/lib/party/rules";
import { cellBox, cellSpot, HOLDING, seatBox, stageLayout, TAG_HEIGHT, type Box } from "@/lib/party/stage";

const T = 1_000_000;
/** The first of any choice, so turns start with the first player. */
const RULES: rules.Rules = { random: () => 0, prompts: 50 };

function ids() {
  let n = 0;
  return () => `id${++n}`;
}

/** A room with these players seated and the match under way. */
function match(...names: string[]) {
  const room = rules.newRoom("ABCDE", MAX_PLAYERS);
  const next = ids();
  const seats = names.map((name, avatar) => {
    const joined = rules.join(room, { name, avatar }, next);
    if (!joined.ok) throw new Error(joined.error);
    return joined.seat;
  });
  expect(rules.start(room, seats[0].id, T, RULES)).toBe(true);
  return { room, seats };
}

const answer = (id: string, tier: 1 | 2 | 3 = 1) => ({ id, display: id, tier });

describe("party prompts", () => {
  it("has about 150, none shared with a daily puzzle", () => {
    const daily = new Set(ALL_SETS.flatMap((s) => s.prompts.map((p) => p.text.toLowerCase())));
    const party = PARTY_PROMPTS.map(([text]) => text.toLowerCase());
    expect(party.length).toBeGreaterThanOrEqual(140);
    expect(new Set(party).size).toBe(party.length);
    expect(party.filter((t) => daily.has(t))).toEqual([]);
  });

  it("gives every prompt answers in all three grades, and passes the daily fairness rules", () => {
    for (const p of PARTY.prompts) {
      expect(new Set(Object.values(p.tiers!)), p.text).toEqual(new Set([1, 2, 3]));
      expect(lintPrompt(p.text, 0, "party"), p.text).toEqual([]);
    }
  });
});

describe("party rules", () => {
  it("shortens the clock by a second each round, never under 4", () => {
    expect([1, 2, 3, 7, 8, 20].map(turnSeconds)).toEqual([10, 9, 8, 4, 4, 4]);
  });

  it("cleans nicknames and room codes", () => {
    expect(cleanName("  Mira \u200b  Rao\n ")).toBe("Mira Rao");
    expect(cleanName("a".repeat(30))).toHaveLength(12);
    expect(cleanName("\u200b \u202e")).toBe("");
    expect(isRoomCode("ABCDE")).toBe(true);
    expect(isRoomCode("ABCD")).toBe(false);
    expect(isRoomCode("ABCDO")).toBe(false);
  });

  it("refuses a full room, a taken name and a taken avatar, and gives a token its seat back", () => {
    const room = rules.newRoom("ABCDE", 2);
    const next = ids();
    const first = rules.join(room, { name: "Mira", avatar: 0 }, next);
    if (!first.ok) throw new Error();
    expect(rules.join(room, { name: "mira", avatar: 1 }, next)).toEqual({ ok: false, error: "name-taken" });
    expect(rules.join(room, { name: "Sid", avatar: 0 }, next)).toEqual({ ok: false, error: "avatar-taken" });
    expect(rules.join(room, { name: "Sid", avatar: AVATARS }, next)).toEqual({ ok: false, error: "avatar-taken" });
    expect(rules.join(room, { name: " ", avatar: 1 }, next)).toEqual({ ok: false, error: "bad-name" });
    expect(rules.join(room, { name: "Sid", avatar: 1 }, next).ok).toBe(true);
    expect(rules.join(room, { name: "Amit", avatar: 2 }, next)).toEqual({ ok: false, error: "full" });

    first.seat.connected = false;
    const back = rules.join(room, { name: "anything", avatar: 5, token: first.seat.token }, next);
    expect(back).toEqual({ ok: true, seat: first.seat });
    expect(first.seat.connected).toBe(true);
    // in the lobby, someone who has dropped makes way
    first.seat.connected = false;
    expect(rules.join(room, { name: "Amit", avatar: 2 }, next).ok).toBe(true);
    expect(room.seats.map((s) => s.name)).toEqual(["Sid", "Amit"]);
  });

  it("only the host starts, and only with two players here", () => {
    const room = rules.newRoom("ABCDE", 4);
    const next = ids();
    const a = rules.join(room, { name: "A", avatar: 0 }, next);
    if (!a.ok) throw new Error();
    expect(rules.start(room, a.seat.id, T, RULES)).toBe(false);
    const b = rules.join(room, { name: "B", avatar: 1 }, next);
    if (!b.ok) throw new Error();
    expect(rules.start(room, b.seat.id, T, RULES)).toBe(false);
    a.seat.connected = false;
    expect(rules.hostOf(room)).toBe(b.seat);
  });

  it("goes clockwise and starts a new round when everyone has had a turn", () => {
    const { room, seats } = match("A", "B", "C");
    expect(room.turn).toMatchObject({ seat: seats[0].id, seconds: 10, deadline: T + 10_000 });
    rules.accept(room, answer("x"), T, RULES);
    expect(room.turn!.seat).toBe(seats[1].id);
    rules.accept(room, answer("y"), T, RULES);
    expect(room.round).toBe(1);
    rules.accept(room, answer("z"), T, RULES);
    expect(room.round).toBe(2);
    expect(room.turn).toMatchObject({ seat: seats[0].id, seconds: 9 });
    expect(room.used).toEqual(["x", "y", "z"]);
  });

  it("asks everyone in a round the same prompt, and a new one each round", () => {
    const { room } = match("A", "B", "C");
    const seen = new Set<number>();
    for (let round = 1; round <= 20; round++) {
      const asked = new Set<number>();
      for (let i = 0; i < 3; i++) {
        asked.add(room.turn!.prompt);
        rules.accept(room, answer(`a${round}-${i}`), T, RULES);
      }
      expect(asked.size).toBe(1);
      seen.add([...asked][0]);
    }
    expect(seen.size).toBe(20);
  });

  it("adds the bonus to your next turn only, even at four seconds, without stacking", () => {
    const { room, seats } = match("A", "B");
    room.round = 9;
    rules.accept(room, answer("x", 3), T, RULES); // A: starship
    rules.accept(room, answer("y", 2), T, RULES); // B: flight-ready
    expect(room.turn).toMatchObject({ seat: seats[0].id, seconds: 6 });
    rules.accept(room, answer("z", 1), T, RULES);
    expect(room.turn).toMatchObject({ seat: seats[1].id, seconds: 5 });
    rules.accept(room, answer("w", 1), T, RULES);
    expect(room.turn).toMatchObject({ seat: seats[0].id, seconds: 4 });
  });

  it("takes a life only when the clock runs out, and three knock you out", () => {
    const { room, seats } = match("A", "B", "C");
    rules.miss(room);
    expect(seats[0].lives).toBe(3);
    for (let i = 0; i < 3; i++) {
      expect(room.turn!.seat).toBe(seats[0].id);
      rules.timeout(room, T, RULES);
      rules.accept(room, answer(`b${i}`), T, RULES);
      rules.accept(room, answer(`c${i}`), T, RULES);
    }
    expect(seats[0]).toMatchObject({ lives: 0, status: "out" });
    expect(room.turn!.seat).toBe(seats[1].id);
    expect(room.round).toBe(4);
  });

  it("ends with the last player standing, and goes back to the lobby", () => {
    const { room, seats } = match("A", "B");
    for (let i = 0; i < 2; i++) {
      rules.timeout(room, T, RULES);
      rules.accept(room, answer(`b${i}`), T, RULES);
    }
    rules.timeout(room, T, RULES);
    expect(room).toMatchObject({ phase: "over", turn: null, winner: seats[1].id });
    expect(rules.again(room, seats[1].id)).toBe(false);
    expect(rules.again(room, seats[0].id)).toBe(true);
    expect(room.phase).toBe("lobby");
    expect(room.seats.map((s) => s.lives)).toEqual([3, 3]);
  });

  it("keeps a latecomer waiting until the next match", () => {
    const { room, seats } = match("A", "B");
    const late = rules.join(room, { name: "C", avatar: 2 }, ids().bind(null));
    if (!late.ok) throw new Error(late.error);
    late.seat.id = "late";
    for (let i = 0; i < 4; i++) {
      expect(room.turn!.seat).not.toBe("late");
      rules.accept(room, answer(`x${i}`), T, RULES);
    }
    expect(room.round).toBe(3);
    expect(late.seat.status).toBe("waiting");
    expect(seats).toHaveLength(2);
  });

  it("passes on when the player whose turn it is leaves", () => {
    const { room, seats } = match("A", "B", "C");
    rules.leave(room, seats[0].id, T, RULES);
    expect(room.turn!.seat).toBe(seats[1].id);
    rules.leave(room, seats[2].id, T, RULES);
    expect(room).toMatchObject({ phase: "over", winner: seats[1].id });
  });

  it("takes a latecomer who leaves off the deck", () => {
    const { room, seats } = match("A", "B");
    const late = rules.join(room, { name: "C", avatar: 2 }, () => "late");
    if (!late.ok) throw new Error(late.error);
    rules.leave(room, "late", T, RULES);
    expect(room.seats).toEqual(seats);
    expect(room.event).toBeNull();
  });

  it("keeps the winner on show when they leave, or make way, after the match", () => {
    for (const go of ["leave", "make way"]) {
      const { room, seats } = match("A", "B");
      room.size = 2;
      rules.leave(room, seats[0].id, T, RULES);
      expect(rules.join(room, { name: "C", avatar: 2 }, () => "c").ok).toBe(true);
      if (go === "leave") rules.leave(room, seats[1].id, T, RULES);
      else seats[1].connected = false;
      expect(rules.join(room, { name: "D", avatar: 3 }, () => "d").ok).toBe(true);
      const shown = rules.view(room, "c", T, () => "");
      expect(shown.seats.find((s) => s.id === shown.winner)?.name).toBe("B");
      expect(rules.again(room, "c")).toBe(true);
      expect(room.seats.map((s) => s.name)).toEqual(["C", "D"]);
    }
  });

  it("stops the clock during checks, for six seconds a turn at most", () => {
    const { room } = match("A", "B");
    const turn = room.turn!;
    rules.startCheck(turn, T + 2000);
    expect(rules.msLeft(turn, T + 6000)).toBe(8000);
    rules.endCheck(turn, T + 6000);
    expect(turn.deadline).toBe(T + 14_000);
    rules.startCheck(turn, T + 7000);
    // two seconds of allowance left, then the clock runs again
    expect(rules.msLeft(turn, T + 12_000)).toBe(4000);
    rules.endCheck(turn, T + 12_000);
    expect(turn).toMatchObject({ deadline: T + 16_000, pauseLeft: 0 });
  });

  it("starts a turn over when the judge is down, and moves on the second time", () => {
    const { room, seats } = match("A", "B");
    const prompt = room.turn!.prompt;
    rules.judgeDown(room, T + 5000, RULES);
    expect(room.turn).toMatchObject({ seat: seats[0].id, prompt, deadline: T + 15_000 });
    rules.judgeDown(room, T + 9000, RULES);
    expect(room.turn!.seat).toBe(seats[1].id);
    expect(seats[0].lives).toBe(3);
    expect(room.event).toMatchObject({ kind: "skipped", seat: seats[0].id });
  });

  it("never shows anyone a token", () => {
    const { room, seats } = match("A", "B");
    const text = JSON.stringify(rules.view(room, seats[0].id, T, () => "Name a thing."));
    for (const s of seats) expect(text).not.toContain(s.token);
  });
});

describe("the launch deck", () => {
  it("puts the viewer's own seat at the front, and the rest clockwise from it", () => {
    const { seats, ring } = stageLayout(400, 500, 4, 2);
    expect(seats[2].x).toBeCloseTo(ring.x, 0);
    expect(seats[2].y).toBeCloseTo(ring.y + ring.ry, 0);
    // clockwise seen from above: from the front round to the left
    expect(seats[3].x).toBeLessThan(ring.x);
    expect(seats[0].y).toBeLessThan(ring.y);
    expect(seats[1].x).toBeGreaterThan(ring.x);
  });

  it("sets a 1v1 side by side, each viewer on the left", () => {
    for (const front of [0, 1]) {
      const { seats, ring } = stageLayout(360, 300, 2, front);
      expect(seats[front].x).toBeLessThan(ring.x);
      expect(seats[1 - front].x).toBeGreaterThan(ring.x);
      expect(seats[0].y).toBe(seats[1].y);
    }
  });

  it("stands everyone on the line between two wedges, so the light falls evenly round them", () => {
    for (const [width, height] of [
      [326, 280],
      [354, 360],
      [730, 645],
    ])
      for (let count = 2; count <= MAX_PLAYERS; count++) {
        const { seats, deck } = stageLayout(width, height, count, 0);
        for (const s of seats) {
          const turn = Math.atan2((s.x - deck.x) / deck.rx, (s.y - deck.y) / deck.ry) / (Math.PI * 2);
          const line = turn * deck.wedges;
          expect(Math.abs(line - Math.round(line)), `${count} at ${width}x${height}`).toBeLessThan(0.25);
        }
      }
  });

  it("keeps a full room on a small phone apart and inside the scene", () => {
    const { seats, face } = stageLayout(326, 340, MAX_PLAYERS, 0);
    for (const [i, s] of seats.entries()) {
      expect(s.x - face / 2).toBeGreaterThan(0);
      expect(s.x + face / 2).toBeLessThan(326);
      expect(s.y - face).toBeGreaterThan(0);
      expect(s.y).toBeLessThan(340 - TAG_HEIGHT);
      for (const other of seats.slice(i + 1)) expect(Math.hypot(s.x - other.x, s.y - other.y)).toBeGreaterThan(face);
    }
  });
});

describe("the last scene", () => {
  it("gives the winner the front, and stands the others behind", () => {
    const { seats, winner, ring } = stageLayout(700, 600, 3, 0, true);
    expect(winner).toEqual({ x: ring.x, y: expect.any(Number) });
    for (const s of seats) expect(s.y).toBeLessThan(winner!.y - 30);
  });

  it("keeps a full room's helmets off each other's names and hearts on a phone", () => {
    for (const [width, height] of [
      [326, 280],
      [354, 360],
      [700, 600],
    ]) {
      const { seats, face } = stageLayout(width, height, MAX_PLAYERS - 1, 0, true);
      for (const s of seats)
        for (const o of seats) {
          if (o.y <= s.y) continue;
          // a neighbour standing nearer: their helmet against this one's hearts, which are about 50 wide
          const apart = Math.abs(o.x - s.x) >= face * 0.45 + 25 || o.y - face * 1.05 >= s.y + TAG_HEIGHT;
          expect(apart, `${width}x${height}`).toBe(true);
        }
    }
  });
});

describe("the hot potato", () => {
  // from a short phone to a desktop window; a full room on a screen shorter than these may have no gap
  const scenes: [number, number][] = [
    [332, 340],
    [358, 340],
    [358, 520],
    [420, 420],
    [420, 600],
    [560, 520],
    [730, 600],
  ];
  const hits = (a: Box, b: Box) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

  it("stands in the middle without covering a face or a name", () => {
    for (const [width, height] of scenes) {
      for (let count = 2; count <= MAX_PLAYERS; count++) {
        const layout = stageLayout(width, height, count, 0);
        const cell = cellSpot(layout);
        const size = Math.round(layout.face * HOLDING);
        const covered = layout.seats.filter((s) => hits(seatBox(s, size), cellBox(cell, cell.height)));
        const where = `${width}x${height}, ${count} players`;
        expect(covered, where).toEqual([]);
        expect(cell.x, where).toBe(layout.ring.x);
        // its foot is just in front of the deck's middle, or a little off it on a phone, to keep clear of the hearts
        const slack = width < 480 ? layout.cell * 0.35 : 1;
        expect(Math.abs(cell.y - cell.height * 0.1 - layout.deck.y), where).toBeLessThan(slack);
      }
    }
  });
});
