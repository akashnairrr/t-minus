import { beforeEach, describe, expect, it, vi } from "vitest";
import { LAUNCH_AT, nextResetAt, puzzleNumberFor, timeLeft } from "@/lib/daily";
import { loadRun, loadStats, recordResult, saveRun } from "@/lib/storage";
import { endingById } from "@/lib/scoring";

const at = (iso: string) => Date.parse(iso);
const HOUR = 3_600_000;

describe("when the next puzzle comes out", () => {
  it("counts down to puzzle #2 before the launch, since #1 stays until then", () => {
    for (const now of ["2026-12-30T23:55:00Z", "2026-12-31T17:00:00Z", "2026-12-31T18:29:59Z"]) {
      expect(puzzleNumberFor(at(now))).toBe(1);
      expect(nextResetAt(at(now))).toBe(at("2027-01-02T00:00:00+05:30"));
    }
  });

  it("is the next midnight in India from launch day on", () => {
    expect(nextResetAt(at("2027-01-01T00:00:00+05:30"))).toBe(at("2027-01-02T00:00:00+05:30"));
    expect(nextResetAt(at("2027-01-01T23:59:59+05:30"))).toBe(at("2027-01-02T00:00:00+05:30"));
    expect(puzzleNumberFor(at("2027-01-01T18:29:59Z"))).toBe(1);
    expect(puzzleNumberFor(at("2027-01-01T18:30:00Z"))).toBe(2);
    expect(nextResetAt(at("2027-03-01T12:00:00Z"))).toBe(at("2027-03-02T00:00:00+05:30"));
  });

  it("always reaches zero exactly when the puzzle changes", () => {
    for (let now = LAUNCH_AT - 80 * HOUR; now < LAUNCH_AT + 80 * HOUR; now += HOUR / 2) {
      const next = nextResetAt(now);
      expect(next).toBeGreaterThan(now);
      expect(puzzleNumberFor(next - 1)).toBe(puzzleNumberFor(now));
      expect(puzzleNumberFor(next)).toBe(puzzleNumberFor(now) + 1);
    }
  });
});

describe("the time left", () => {
  it("shows whole days in front of the clock", () => {
    expect(timeLeft(0)).toBe("00:00:00");
    expect(timeLeft(4 * HOUR + 12 * 60_000 + 9_999)).toBe("04:12:09");
    expect(timeLeft(24 * HOUR - 1)).toBe("23:59:59");
    expect(timeLeft(24 * HOUR)).toBe("1 day 00:00:00");
    expect(timeLeft(72 * HOUR + 61_000)).toBe("3 days 00:01:01");
  });
});

describe("a puzzle #1 finished before launch day", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => store.set(k, v),
      removeItem: (k: string) => store.delete(k),
      key: (i: number) => [...store.keys()][i] ?? null,
      get length() {
        return store.size;
      },
    });
    return () => vi.unstubAllGlobals();
  });

  const escaped = endingById("escaped");
  /** Opens the page at this time with a finished run, as the game does. */
  const open = (iso: string) => recordResult(puzzleNumberFor(at(iso)), escaped);

  it("stays finished and counts once until #2, which then carries the streak on", () => {
    saveRun({ puzzleNumber: 1, setId: "night-sky", phase: "done", index: 6, results: [], used: [], ending: "escaped" });
    for (const day of ["2026-12-30T05:00:00Z", "2026-12-31T18:30:00Z", "2027-01-01T05:00:00Z"]) {
      expect(loadRun(puzzleNumberFor(at(day)))?.phase).toBe("done");
      expect(open(day)).toMatchObject({ played: 1, currentStreak: 1, endings: { escaped: 1 } });
    }
    const two = puzzleNumberFor(at("2027-01-02T05:00:00Z"));
    expect(loadRun(two)).toBeNull();
    expect(loadStats(two).currentStreak).toBe(1);
    expect(recordResult(two, escaped)).toMatchObject({ played: 2, currentStreak: 2, maxStreak: 2 });
  });

  it("loses the streak only when #2 is missed", () => {
    open("2026-12-30T05:00:00Z");
    expect(loadStats(puzzleNumberFor(at("2027-01-03T00:00:00Z"))).currentStreak).toBe(0);
  });
});
