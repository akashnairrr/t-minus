import { describe, expect, it } from "vitest";
import { ALL_SETS, CATEGORIES, DAILY_SETS, ENDLESS_ONLY } from "@/data/puzzles";
import { SCHEDULE } from "@/data/schedule";
import { PARTS } from "@/lib/parts";
import { isScored } from "@/lib/scoring";
import { normalize, variants } from "@/lib/validation/normalize";

describe("schedule", () => {
  it("starts with launch day's puzzle", () => {
    expect(SCHEDULE[0]).toBe("animals-1");
  });

  it("keeps each category at least 14 days apart, with its sets in order", () => {
    const categoryOf = new Map(CATEGORIES.flatMap((c) => c.sets.map((s) => [s.slug, c.slug] as const)));
    const lastDay = new Map<string, number>();
    SCHEDULE.forEach((id, day) => {
      const cat = categoryOf.get(id)!;
      const prev = lastDay.get(cat);
      expect(prev === undefined || day - prev >= 14, `${id} on day ${day + 1}`).toBe(true);
      lastDay.set(cat, day);
    });
    for (const c of CATEGORIES.filter((c) => !ENDLESS_ONLY.has(c.slug))) {
      const order = SCHEDULE.filter((id) => categoryOf.get(id) === c.slug);
      expect(order, c.slug).toEqual(c.sets.map((s) => s.slug));
    }
  });

  it("uses every daily set exactly once, and no endless-only set", () => {
    expect([...SCHEDULE].sort()).toEqual(DAILY_SETS.map((s) => s.slug).sort());
  });
});

describe("categories", () => {
  it("have unique slugs and at least 3 sets each", () => {
    expect(new Set(CATEGORIES.map((c) => c.slug)).size).toBe(CATEGORIES.length);
    for (const c of CATEGORIES) expect(c.sets.length, c.slug).toBeGreaterThanOrEqual(3);
  });

  for (const c of CATEGORIES) {
    it(`${c.slug}: no answer can mean two different things`, () => {
      const entities = c.sets[0].entities;
      const owner = new Map<string, string>();
      for (const [id, e] of Object.entries(entities)) {
        for (const a of e.aliases) {
          const n = normalize(a);
          expect(n, `${id}: empty alias`).not.toBe("");
          const prev = owner.get(n);
          expect(prev === undefined || prev === id, `"${a}" is used by ${prev} and ${id}`).toBe(true);
          owner.set(n, id);
        }
      }
      // A plural-stripped form of one answer must not be another answer.
      for (const [n, id] of owner) {
        for (const v of variants(n).slice(1)) {
          const other = owner.get(v);
          expect(other === undefined || other === id, `"${n}" also reads as ${other}`).toBe(true);
        }
      }
    });
  }
});

describe("sets", () => {
  for (const set of ALL_SETS) {
    it(`${set.slug}: one prompt per part, each always solvable`, () => {
      expect(set.prompts.map((p) => p.part)).toEqual(PARTS.map((p) => p.id));
      set.prompts.forEach((p, k) => {
        expect(new Set(p.accept).size, `${p.text}: duplicate answers`).toBe(p.accept.length);
        for (const id of p.accept) expect(set.entities[id], id).toBeDefined();
        // Earlier prompts can use up at most k answers, so prompt k needs k + 1.
        expect(p.accept.length, `"${p.text}" needs at least ${k + 1} answers`).toBeGreaterThanOrEqual(k + 1);
        expect(new Set(set.prompts.map((q) => q.text)).size).toBe(set.prompts.length);
      });
    });

    it(`${set.slug}: scored prompts are broad and tiered, the last two are short lists`, () => {
      set.prompts.forEach((p) => {
        if (isScored(p.part)) {
          expect(p.accept.length, `"${p.text}" needs at least 30 answers`).toBeGreaterThanOrEqual(30);
          expect(p.tiers, `"${p.text}" has no tiers`).toBeDefined();
          expect(Object.keys(p.tiers!).sort()).toEqual([...p.accept].sort());
          const rare = p.accept.filter((id) => p.tiers![id] === 3).length;
          expect(rare, `"${p.text}" needs at least 5 rare answers`).toBeGreaterThanOrEqual(5);
          expect(
            p.accept.some((id) => p.tiers![id] === 1),
            `"${p.text}" has no obvious answers`,
          ).toBe(true);
        } else {
          // Pass-or-fail prompts never reach the AI judge, so their lists must stay short enough to be complete.
          expect(p.accept.length, `"${p.text}" must have 40 answers or fewer`).toBeLessThanOrEqual(40);
          expect(p.tiers).toBeUndefined();
        }
      });
    });
  }
});
