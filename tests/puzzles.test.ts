import { describe, expect, it } from "vitest";
import { ALL_SETS, CATEGORIES, DAILY_SETS, ENDLESS_ONLY } from "@/data/puzzles";
import { SCHEDULE } from "@/data/schedule";
import { TRIAL_DAYS } from "@/data/trial-days";
import { PARTS } from "@/lib/parts";
import { isScored } from "@/lib/scoring";
import { normalize, variants } from "@/lib/validation/normalize";

describe("schedule", () => {
  it("starts with launch day's puzzle", () => {
    expect(SCHEDULE[0]).toBe("animals-1");
  });

  it("keeps the days before the first trial day as they were", () => {
    const before =
      "animals-1 shapes-1 rocks-gems-1 composers-1 pasta-noodles-1 rivers-lakes-1 weather-1 cheeses-1 countries-1 " +
      "greek-myths-1 clothing-1 vehicles-1 artists-1 dog-breeds-1 islands-1 drinks-1 currencies-1 dances-1 " +
      "programming-languages-1";
    expect(SCHEDULE.slice(0, 19)).toEqual(before.split(" "));
  });

  it("keeps each category at least 14 days apart, with its sets in order", () => {
    const categoryOf = new Map(CATEGORIES.flatMap((c) => c.sets.map((s) => [s.slug, c.slug] as const)));
    const lastDay = new Map<string, number>();
    SCHEDULE.forEach((id, day) => {
      const cat = categoryOf.get(id)!;
      // Each theme day has its own theme; data/trial-days.ts sets their days.
      if (cat === "theme") return;
      const prev = lastDay.get(cat);
      expect(prev === undefined || day - prev >= 14, `${id} on day ${day + 1}`).toBe(true);
      lastDay.set(cat, day);
    });
    for (const c of CATEGORIES.filter((c) => !ENDLESS_ONLY.has(c.slug) && c.slug !== "theme")) {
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
      // A category's sets share one answer list; each theme day has its own.
      for (const entities of new Set(c.sets.map((s) => s.entities))) checkAnswers(entities);
    });
  }
});

function checkAnswers(entities: Record<string, { aliases: string[] }>) {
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
}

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
        } else if (p.kind === "list") {
          // Pass-or-fail list prompts never reach the AI judge, so their lists must stay short enough to be complete.
          expect(p.accept.length, `"${p.text}" must have 40 answers or fewer`).toBeLessThanOrEqual(40);
          expect(p.tiers).toBeUndefined();
        } else {
          // Open Nav and Fins prompts go to the judge, backed by a seed list.
          expect(p.kind, p.text).toBe("two-way");
          expect(p.tiers).toBeUndefined();
        }
      });
    });
  }
});

describe("theme days", () => {
  const days = CATEGORIES.find((c) => c.slug === "theme")!.sets;

  it("are scheduled on their trial days, one or two a week", () => {
    const trial = Object.entries(TRIAL_DAYS).map(([day, slug]) => [Number(day), slug] as const);
    expect(trial.map(([, slug]) => slug).sort()).toEqual(days.map((d) => d.slug).sort());
    for (const [day, slug] of trial) expect(SCHEDULE[day - 1], `day ${day}`).toBe(slug);
    const on = trial.map(([day]) => day);
    for (const day of on) expect(on.filter((d) => d >= day && d < day + 7).length).toBeLessThanOrEqual(2);
  });

  it("never repeat a prompt from a day close to them", () => {
    const texts = (id: string) => ALL_SETS.find((s) => s.slug === id)!.prompts.map((p) => p.text);
    for (const [day, slug] of Object.entries(TRIAL_DAYS)) {
      const own = new Set(texts(slug));
      SCHEDULE.forEach((id, i) => {
        if (id === slug || Math.abs(i + 1 - Number(day)) > 10) return;
        for (const text of texts(id)) expect(own.has(text), `${slug} and ${id}: "${text}"`).toBe(false);
      });
    }
  });

  for (const day of days) {
    it(`${day.slug}: four open prompts and one list among the scored five, open two-way Nav and Fins`, () => {
      const scored = day.prompts.filter((p) => isScored(p.part));
      expect(scored.filter((p) => p.kind === "list").length).toBe(1);
      expect(scored.filter((p) => p.kind === "trait" || p.kind === "connection").length).toBe(4);
      expect(day.prompts.slice(5).map((p) => p.kind)).toEqual(["two-way", "two-way"]);
    });

    it(`${day.slug}: open prompts have judge notes and 150-400 seed answers, Nav and Fins the most`, () => {
      const open = day.prompts.filter((p) => p.kind !== "list");
      for (const p of open) {
        expect(p.notes?.length, `"${p.text}" has no judge notes`).toBeGreaterThan(40);
        expect(p.accept.length, `"${p.text}" seeds`).toBeGreaterThanOrEqual(150);
        expect(p.accept.length, `"${p.text}" seeds`).toBeLessThanOrEqual(400);
      }
      const largestScored = Math.max(...open.filter((p) => isScored(p.part)).map((p) => p.accept.length));
      for (const p of day.prompts.slice(5))
        expect(p.accept.length, `"${p.text}" needs at least ${largestScored} seeds`).toBeGreaterThanOrEqual(
          largestScored,
        );
    });
  }
});
