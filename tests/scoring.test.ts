import { describe, expect, it } from "vitest";
import { PARTS } from "@/lib/parts";
import {
  ENDINGS,
  MAX_SCORE,
  computeEnding,
  exampleResults,
  flightScore,
  type EndingId,
  type Tier,
} from "@/lib/scoring";
import type { PartResult } from "@/lib/types";

/** All seven parts attached, with their tiers (booster first). Nav and Fins are Flight-ready unless given. */
function run(tiers: Tier[], missing: string[] = []): PartResult[] {
  return PARTS.map((p, k) => ({
    part: p.id,
    attached: !missing.includes(p.id),
    ...(!missing.includes(p.id) ? { tier: tiers[k] ?? 2 } : {}),
  }));
}

describe("scoring", () => {
  it("plays the parts in the new order with the new weights", () => {
    expect(PARTS.map((p) => [p.id, p.weight])).toEqual([
      ["booster", 20],
      ["fuel", 20],
      ["life", 15],
      ["power", 15],
      ["nose", 15],
      ["nav", 10],
      ["fins", 10],
    ]);
  });

  it("multiplies weight by tier points and skips missing parts", () => {
    expect(MAX_SCORE).toBe(5250);
    expect(flightScore(run([1, 1, 1, 1, 1, 1, 1]))).toBe(525);
    expect(flightScore(run([2, 2, 2, 2, 2, 2, 2]))).toBe(2100);
    expect(flightScore(run([3, 1, 1, 1, 1, 1, 1]))).toBe(1425);
    expect(flightScore(run([3, 3, 3, 3, 3, 3, 3], ["fuel"]))).toBe(4250);
  });

  it("shows the first missing part's ending", () => {
    expect(computeEnding(run([3, 3, 3, 3, 3], ["booster", "fuel"])).id).toBe("missing-booster");
    expect(computeEnding(run([3, 3, 3, 3, 3], ["nose", "life"])).id).toBe("missing-life");
    expect(computeEnding(run([3, 3, 3, 3, 3], ["nav"])).id).toBe("missing-nav");
    expect(computeEnding(run([3, 3, 3, 3, 3], ["fins"])).id).toBe("missing-fins");
  });

  it("picks rough, close, escaped and new-earth endings from tiers and score", () => {
    expect(computeEnding(run([1, 1, 1, 1, 1, 1, 1])).id).toBe("rough-booster");
    expect(computeEnding(run([2, 1, 1, 1, 1, 1, 1])).id).toBe("rough-fuel");
    expect(computeEnding(run([1, 3, 3, 3, 3, 3, 3])).id).toBe("close-booster"); // 4,350 but a Duct-taped booster
    expect(computeEnding(run([3, 1, 3, 3, 3, 3, 3])).id).toBe("close-fuel");
    expect(computeEnding(run([2, 2, 1, 2, 2, 2, 2])).id).toBe("close-life"); // 1,875
    expect(computeEnding(run([2, 2, 2, 2, 2, 1, 2])).id).toBe("close-nav"); // 1,950
    expect(computeEnding(run([2, 2, 2, 2, 2, 2, 1])).id).toBe("close-fins");
    expect(computeEnding(run([2, 2, 2, 2, 2, 2, 2])).id).toBe("escaped"); // 2,100: every part Flight-ready
    expect(computeEnding(run([3, 3, 1, 1, 1, 2, 2])).id).toBe("escaped"); // 2,425 with good engines
    expect(computeEnding(run([3, 3, 3, 3, 3, 3, 2])).id).toBe("escaped");
    expect(computeEnding(run([3, 3, 3, 3, 3, 3, 3])).id).toBe("new-earth");
  });

  it("can reach every ending, and endless mode can show each one", () => {
    for (const e of ENDINGS) {
      const results = exampleResults(e.id);
      expect(computeEnding(results).id, e.id).toBe(e.id as EndingId);
    }
  });

  it("escapes whenever every part is attached", () => {
    expect(ENDINGS.filter((e) => !e.escaped).map((e) => e.id)).toEqual(PARTS.map((p) => `missing-${p.id}`));
    expect(ENDINGS.filter((e) => e.escaped && e.stage !== "escaped")).toEqual([]);
  });
});
