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

/** All seven parts attached, with tiers for the five scored ones (booster first). */
function run(tiers: Tier[], missing: string[] = []): PartResult[] {
  return PARTS.map((p, k) => ({
    part: p.id,
    attached: !missing.includes(p.id),
    ...(k < 5 && !missing.includes(p.id) ? { tier: tiers[k] } : {}),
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
      ["nav", 0],
      ["fins", 0],
    ]);
  });

  it("multiplies weight by tier points and skips missing parts", () => {
    expect(MAX_SCORE).toBe(4250);
    expect(flightScore(run([1, 1, 1, 1, 1]))).toBe(425);
    expect(flightScore(run([2, 2, 2, 2, 2]))).toBe(1700);
    expect(flightScore(run([3, 1, 1, 1, 1]))).toBe(1325);
    expect(flightScore(run([3, 3, 3, 3, 3], ["fuel"]))).toBe(3250);
  });

  it("shows the first missing part's ending", () => {
    expect(computeEnding(run([3, 3, 3, 3, 3], ["booster", "fuel"])).id).toBe("missing-booster");
    expect(computeEnding(run([3, 3, 3, 3, 3], ["nose", "life"])).id).toBe("missing-life");
    expect(computeEnding(run([3, 3, 3, 3, 3], ["nav"])).id).toBe("missing-nav");
    expect(computeEnding(run([3, 3, 3, 3, 3], ["fins"])).id).toBe("missing-fins");
  });

  it("picks rough, close, escaped and new-earth endings from tiers and score", () => {
    expect(computeEnding(run([1, 1, 1, 1, 1])).id).toBe("rough-booster");
    expect(computeEnding(run([2, 1, 1, 1, 1])).id).toBe("rough-fuel");
    expect(computeEnding(run([1, 3, 3, 3, 3])).id).toBe("close-booster"); // 2,350 but an Eh booster
    expect(computeEnding(run([3, 1, 3, 3, 3])).id).toBe("close-fuel");
    expect(computeEnding(run([2, 2, 1, 2, 2])).id).toBe("close-life"); // 1,475
    expect(computeEnding(run([2, 2, 2, 2, 2])).id).toBe("escaped");
    expect(computeEnding(run([3, 3, 1, 1, 1])).id).toBe("escaped"); // 2,225 with good engines
    expect(computeEnding(run([3, 3, 3, 3, 3])).id).toBe("new-earth");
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
