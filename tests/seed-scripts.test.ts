import { describe, expect, it } from "vitest";
import { appendToBlock, blockLines, clean, setBlock } from "@/scripts/seeds-file";
import { draftLines, draftRequest } from "@/scripts/draft-seeds";
import { estimateRequest, tierLines } from "@/scripts/estimate-tiers";
import { parseSeeds } from "@/data/puzzles/build";
import { puzzleById } from "@/lib/puzzles";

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
  it("asks for a short list, mostly the answers players give first, on every prompt", () => {
    expect(draftRequest(day, 1)).toContain(`What counts: ${day.prompts[1].notes}`);
    expect(draftRequest(day, 1)).toContain("between 30 and 60");
    expect(draftRequest(day, 5)).toContain("between 30 and 60");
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
