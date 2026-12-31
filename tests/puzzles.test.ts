import { describe, expect, it } from "vitest";
import { ALL_SETS, CATEGORIES } from "@/data/puzzles";
import { SCHEDULE } from "@/data/schedule";
import { PARTS } from "@/lib/parts";
import { normalize, variants } from "@/lib/validation/normalize";

describe("schedule", () => {
  it("uses every theme day exactly once", () => {
    expect([...SCHEDULE].sort()).toEqual(ALL_SETS.map((s) => s.slug).sort());
  });

  it("plays the festive day while it is still the Christmas season", () => {
    expect(SCHEDULE[4]).toBe("theme-festive"); // 5 Jan 2027
  });

  it("never repeats a prompt within 10 days", () => {
    const texts = (id: string) => ALL_SETS.find((s) => s.slug === id)!.prompts.map((p) => p.text);
    SCHEDULE.forEach((id, i) => {
      const own = new Set(texts(id));
      for (const other of SCHEDULE.slice(i + 1, i + 11))
        for (const text of texts(other)) expect(own.has(text), `${id} and ${other}: "${text}"`).toBe(false);
    });
  });
});

describe("answer pools", () => {
  for (const c of CATEGORIES) {
    it(`${c.slug}: no answer can mean two different things`, () => {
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

describe("theme days", () => {
  it("have unique slugs and themes", () => {
    expect(new Set(ALL_SETS.map((s) => s.slug)).size).toBe(ALL_SETS.length);
    expect(new Set(ALL_SETS.map((s) => s.category)).size).toBe(ALL_SETS.length);
  });

  it("never reuse a prompt", () => {
    const all = ALL_SETS.flatMap((s) => s.prompts.map((p) => p.text));
    expect(all.length - new Set(all).size).toBe(0);
  });

  for (const day of ALL_SETS) {
    it(`${day.slug}: one open prompt per part, Nav and Fins two-way`, () => {
      expect(day.prompts.map((p) => p.part)).toEqual(PARTS.map((p) => p.id));
      expect(day.prompts.map((p) => p.kind === "two-way")).toEqual([false, false, false, false, false, true, true]);
      for (const p of day.prompts) {
        expect(p.kind, p.text).not.toBe("list");
        expect(p.notes?.length, `"${p.text}" has no judge notes`).toBeGreaterThan(40);
      }
    });

    it(`${day.slug}: every prompt has a tiered seed list with obvious, uncommon and rare answers`, () => {
      day.prompts.forEach((p) => {
        expect(new Set(p.accept).size, `${p.text}: duplicate answers`).toBe(p.accept.length);
        for (const id of p.accept) expect(day.entities[id], id).toBeDefined();
        // Earlier prompts can use up at most six answers, so each seed list is far longer than that.
        expect(p.accept.length, `"${p.text}" seeds`).toBeGreaterThanOrEqual(20);
        expect(Object.keys(p.tiers ?? {}).sort()).toEqual([...p.accept].sort());
        for (const t of [1, 2, 3])
          expect(
            p.accept.filter((id) => p.tiers![id] === t).length,
            `"${p.text}" needs answers of tier ${t}`,
          ).toBeGreaterThanOrEqual(t === 3 ? 3 : 5);
      });
    });

    it(`${day.slug}: no answer can mean two different things`, () => checkAnswers(day.entities));
  }
});
