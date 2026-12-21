import { describe, expect, it } from "vitest";
import { appendToBlock, blockLines, clean, setBlock } from "@/scripts/seeds-file";
import { draftLines, draftRequest } from "@/scripts/draft-seeds";
import { estimateRequest, tierLines } from "@/scripts/estimate-tiers";
import { candidates, coverage, foldLines, keysFor, knownNames, readAnswers } from "@/scripts/prewarm";
import { parseSeeds } from "@/data/puzzles/build";
import { puzzleById } from "@/lib/puzzles";
import { normalize } from "@/lib/validation/normalize";

const day = puzzleById("theme-wild");
const body = "[#2] Shell\nCrab\n@ rare\nNautilus\n\n[#7] Fins\nCod\n";

describe("seeds file", () => {
  it("reads, replaces and appends blocks, keeping prompt order", () => {
    expect(blockLines(body, 1)).toEqual(["Crab", "@ rare", "Nautilus"]);
    expect(blockLines(body, 3)).toBeNull();
    const added = setBlock(body, 3, "Sting", ["Wasp"]);
    expect(added).toBe("[#2] Shell\nCrab\n@ rare\nNautilus\n\n[#4] Sting\nWasp\n\n[#7] Fins\nCod\n");
    expect(blockLines(appendToBlock(added, 6, "Fins", ["Pike"]), 6)).toEqual(["Cod", "Pike"]);
    expect([...parseSeeds(added).keys()]).toEqual([1, 3, 6]);
  });

  it("cleans names so they can't break the template or the line format", () => {
    expect(clean(" Fish ` | ${x}\n chips ")).toBe("Fish x} chips");
  });
});

describe("draft-seeds", () => {
  it("asks for more answers on Nav and Fins than on scored prompts", () => {
    expect(draftRequest(day, 1)).toContain(`What counts: ${day.prompts[1].notes}`);
    expect(draftRequest(day, 1)).toContain("between 180 and 250");
    expect(draftRequest(day, 5)).toContain("between 250 and 400");
  });

  it("writes one line per answer with aliases, dropping repeats", () => {
    const lines = draftLines([
      { name: "Eggplant", aliases: ["Aubergine", "Brinjal"] },
      { name: "aubergine", aliases: [] },
      { name: "Okra", aliases: ["Bhindi", "Ladies' Fingers", "okra"] },
      { name: " ", aliases: [] },
    ]);
    expect(lines).toEqual(["Eggplant | Aubergine | Brinjal", "Okra | Bhindi | Ladies' Fingers"]);
  });
});

describe("estimate-tiers", () => {
  it("numbers the answers and groups them by the model's levels, uncommon when missed", () => {
    const p = day.prompts[1];
    const req = estimateRequest(day, 1);
    expect(req).toContain(`1. ${day.entities[p.accept[0]].aliases[0]}`);
    const lines = tierLines(day, 1, { obvious: [1, 1, 999], uncommon: [], rare: [2, 1] });
    expect(lines.slice(0, 2)).toEqual(["@ obvious", day.entities[p.accept[0]].aliases.join(" | ")]);
    expect(lines).toContain("@ rare");
    expect(lines.indexOf("@ uncommon")).toBe(2);
    // Every answer kept, once.
    expect(lines.filter((l) => !l.startsWith("@")).length).toBe(p.accept.length);
  });
});

describe("prewarm", () => {
  it("reads answer blocks, first names only", () => {
    expect([...readAnswers("[#1]\nZebras | x\n\n[#6]\nArrow\n")]).toEqual([
      [0, ["Zebras"]],
      [5, ["Arrow"]],
    ]);
  });

  it("sends likely answers and the day's other answers, minus those the seeds accept", async () => {
    const seeded = day.entities[day.prompts[1].accept[0]].aliases[0];
    const list = await candidates(day, 1, ["Bullet Casing", "bullet casing", seeded, "Zebras"]);
    expect(list[0]).toBe("Bullet Casing");
    expect(list.filter((a) => normalize(a) === "bullet casing").length).toBe(1);
    expect(list).not.toContain(seeded);
    // Zebra is an answer elsewhere in the day but has no shell.
    expect(list).toContain("Zebras");
    expect(list.length).toBeGreaterThan(1000);
    expect(await candidates(day, 1, ["Bullet Casing", seeded], true)).toEqual(["Bullet Casing"]);
  });

  it("folds accepted answers with the judge's name, the typed answer as an alias, and the tier", () => {
    expect(
      foldLines(day, 1, [
        { answer: "brinjal", verdict: { valid: true, name: "Eggplant", tier: 3 } },
        { answer: "Eggplants", verdict: { valid: true, name: "Eggplant", tier: 2 } },
        { answer: "Kiwi Fruit", verdict: { valid: true, name: "Kiwi Fruit" } },
      ]),
    ).toEqual(["rare: Eggplant | brinjal", "uncommon: Kiwi Fruit"]);
    expect(foldLines(day, 5, [{ answer: "arrow", verdict: { valid: true, name: "Arrow" } }])).toEqual(["Arrow"]);
  });

  it("uses the day's own name and tier for an answer it has, and never joins two answers", () => {
    // Snail is obvious on the shell prompt; Tiger is an answer elsewhere in the day.
    expect(
      foldLines(day, 1, [
        { answer: "Snail Shell", verdict: { valid: true, name: "Snail", tier: 3 } },
        { answer: "Tigers", verdict: { valid: true, name: "Crab", tier: 2 } },
        { answer: "Marsh Snapper", verdict: { valid: true, name: "Marsh Snappers", tier: 3 } },
      ]),
    ).toEqual(["obvious: Snail | Snail Shell", "obvious: Crab", "rare: Marsh Snappers | Marsh Snapper"]);
    // "Man o' War" is another name of an answer the day has, so it goes by that answer's first name.
    expect(foldLines(day, 5, [{ answer: "Man o' War", verdict: { valid: true, name: "Man o' War" } }])).toEqual([
      "Portuguese Man o' War | Man o' War",
    ]);
  });

  it("gives an answer new to two prompts one name", () => {
    const known = knownNames(day);
    const fold = (k: number, answer: string, name: string) =>
      foldLines(day, k, [{ answer, verdict: { valid: true, name, tier: 2 } }], known);
    expect(fold(1, "gizmo", "Gizmo Thing")).toEqual(["uncommon: Gizmo Thing | gizmo"]);
    expect(fold(3, "Gizmos", "Gizmo")).toEqual(["uncommon: Gizmo Thing | Gizmo"]);
  });

  it("stores a verdict under the answer's singular forms too", () => {
    expect(keysFor("Penguins")).toEqual(["penguins", "penguin"]);
    expect(keysFor("Fish")).toEqual(["fish"]);
  });

  it("counts held-out answers as caught when listed or judged ahead", async () => {
    const seeded = day.entities[day.prompts[1].accept[0]].aliases[0];
    const c = await coverage(day, 1, [seeded, "Bullet Casing", "Spaceship"], new Set(["bullet casing"]));
    expect(c).toEqual({ total: 3, seeded: 1, caught: 2, missed: ["Spaceship"] });
  });
});
