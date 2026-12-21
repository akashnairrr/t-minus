import { describe, expect, it } from "vitest";
import { pose } from "@/lib/scene/flight";
import { ENDINGS } from "@/lib/scoring";

describe("how the ship flies in each ending", () => {
  for (const { id } of ENDINGS)
    it(`${id} stays on screen and never speeds up, however long the page is open`, () => {
      for (const calm of [false, true]) {
        for (let t = 0; t < 40; t += 0.05) {
          const p = pose(id, t, calm);
          for (const v of Object.values(p)) expect(Number.isFinite(v)).toBe(true);
          expect(p.size).toBeGreaterThan(0);
          expect(p.size).toBeLessThanOrEqual(1);
          expect(Math.abs(p.x)).toBeLessThanOrEqual(40);
        }
        // long after the story is over, the ship turns slowly or not at all
        const speed = Math.abs(pose(id, 600.1, calm).turn - pose(id, 600, calm).turn) / 0.1;
        expect(speed).toBeLessThan(0.5);
      }
    });
});
