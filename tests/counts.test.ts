import { describe, expect, it, vi } from "vitest";
import { countPrompt } from "@/lib/counts";
import { puzzleNumberFor } from "@/lib/daily";
import { setIdForDay } from "@/lib/puzzles";
import { byPuzzle, line, query } from "@/scripts/judge-stats";

describe("countPrompt", () => {
  it("sends the puzzle, the prompt and the ending, and nothing else", () => {
    const f = vi.fn(async () => new Response(null, { status: 204 }));
    countPrompt("theme-wild", 6, "timeout", "https://judge/", f as unknown as typeof fetch);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://judge/count");
    expect(JSON.parse(init.body as string)).toEqual({ set: "theme-wild", prompt: 6, end: "timeout" });
  });

  it("does nothing without a judge address, and ignores failures", async () => {
    const f = vi.fn(async () => Promise.reject(new Error("offline")));
    countPrompt("theme-wild", 0, "listed", undefined, f as unknown as typeof fetch);
    expect(f).not.toHaveBeenCalled();
    countPrompt("theme-wild", 0, "listed", "https://judge", f as unknown as typeof fetch);
    await new Promise((r) => setTimeout(r));
    expect(f).toHaveBeenCalledTimes(1);
  });
});

describe("judge-stats", () => {
  const day = "2027-01-05";
  const number = puzzleNumberFor(Date.parse(day));
  const row = (over: object) => ({ day, puzzle: setIdForDay(number), event: "listed", n: "1", ...over });

  it("adds counts up by daily puzzle, over midnight too, and keeps endless play apart", () => {
    const counts = byPuzzle([
      row({ n: "6" }),
      // the evening before, in UTC, is already this puzzle in India
      row({ day: "2027-01-04", n: 2 }),
      row({ day: "2026-12-29", n: 9 }), // before the launch
      row({ event: "timeout" }),
      row({ puzzle: "india-1", event: "judge-call", n: 3 }),
    ]);
    expect([...counts]).toEqual([
      [0, { "judge-call": 3 }],
      [number, { listed: 8, timeout: 1 }],
    ]);
  });

  it("works out the shares", () => {
    const c = { listed: 60, judged: 20, timeout: 20, "cache-hit": 25, "judge-call": 12, "judge-slow": 1 };
    expect(line(number, { ...c, "judge-failed": 1, "judge-limited": 1 })).toEqual({
      puzzle: `#${number} ${setIdForDay(number)}`,
      prompts: 100,
      "timed out": "20 (20%)",
      "list caught": "60 (60%)",
      "cache hits": 25,
      "judge calls": 14,
      "over 6 s": 1,
      failed: 1,
      limited: 1,
    });
    expect(line(0, {})).toMatchObject({ puzzle: "endless mode", "timed out": "0 (-)" });
  });

  it("allows for Cloudflare's sampling", () => {
    expect(query(7)).toContain("SUM(_sample_interval) AS n");
    expect(query(7)).toContain("INTERVAL '7' DAY");
  });
});
