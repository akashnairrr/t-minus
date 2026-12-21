import { describe, expect, it } from "vitest";
import { defineCategory, defineDay, parseSeeds, type DayPrompt } from "@/data/puzzles/build";

// A small category to draw list prompts and pools from.
const cats = defineCategory({
  slug: "cats",
  name: "Cats",
  data: `
b: Lion
b: Tiger
b: Snow Leopard | Ounce
Cat | House Cat
Lynx
Ocelot
Margay
`,
  sets: [
    [
      ["*", "Name a cat."],
      ["*", "Name any cat."],
      ["*", "Name a cat of any kind."],
      ["*", "Name a feline."],
      ["*", "Name one cat."],
      ["b", "Name a big cat."],
      ["-b", "Name a small cat."],
    ],
  ],
  tiers: `
[cats-1 #1] Name a cat.
uncommon: Lynx
rare: Margay | Ocelot
`,
});

const open = (text: string): DayPrompt => ({ kind: "trait", text, notes: `What counts for ${text}` });
const twoWay = (text: string): DayPrompt => ({ kind: "two-way", text, notes: `What counts for ${text}` });
const prompts = (over: Partial<Record<number, DayPrompt>> = {}): DayPrompt[] =>
  [
    { kind: "list", from: cats.sets[0], prompt: 1 } as DayPrompt,
    open("Name something striped."),
    open("Name something spotted."),
    open("Name something fast."),
    open("Name something wild."),
    twoWay("Name something furry and big."),
    twoWay("Name something small and fast."),
  ].map((p, k) => over[k] ?? p);

const seeds = `
[#2] Name something striped.
Zebra
Tiger
rare: Okapi | Okapis
@ uncommon
Bee | Honey Bee
[#3] Name something spotted.
@ rare
Ocelot
@ uncommon
< cats b
! Lion
Ladybirds
[#4]
Cheetah
[#5]
Wolf
[#6]
Bear
Lion
[#7]
Mouse
Ladybird
`;

const day = (over: Partial<Parameters<typeof defineDay>[0]> = {}) =>
  defineDay({ slug: "test-day", theme: "Testing", prompts: prompts(), seeds, pools: [cats], ...over });

describe("defineDay", () => {
  it("builds one puzzle with the theme as its category", () => {
    const d = day();
    expect(d.slug).toBe("test-day");
    expect(d.category).toBe("Testing");
    expect(d.prompts.map((p) => p.kind)).toEqual(["list", "trait", "trait", "trait", "trait", "two-way", "two-way"]);
    expect(d.prompts[1].notes).toBe("What counts for Name something striped.");
  });

  it("copies a list prompt with its answers and tiers", () => {
    const p = day().prompts[0];
    expect(p.text).toBe("Name a cat.");
    expect(p.accept.length).toBe(7);
    expect(p.tiers).toMatchObject({ lion: 1, lynx: 2, margay: 3, ocelot: 3 });
  });

  it("reads seed tiers from @ lines and tier prefixes, obvious by default", () => {
    const p = day().prompts[1];
    expect(p.tiers).toEqual({ zebra: 1, tiger: 1, okapi: 3, bee: 2 });
  });

  it("adds pool entries at the current tier, keeps earlier tiers, and drops ! lines", () => {
    const p = day().prompts[2];
    expect(p.tiers).toEqual({ ocelot: 3, tiger: 2, "snow-leopard": 2, ladybirds: 2 });
  });

  it("treats one name in different prompts, or its plural, as one answer", () => {
    const d = day();
    // Tiger in the list prompt and the seeds; Ladybirds then Ladybird.
    expect(d.prompts[1].accept).toContain("tiger");
    expect(d.prompts[6].accept).toEqual(["mouse", "ladybirds"]);
    expect(d.entities.ladybirds.aliases).toEqual(["Ladybirds", "Ladybird"]);
    expect(d.entities["snow-leopard"].aliases).toEqual(["Snow Leopard", "Ounce"]);
  });

  it("gives Nav and Fins no tiers", () => {
    const d = day();
    expect(d.prompts[5].tiers).toBeUndefined();
    expect(d.prompts[6].tiers).toBeUndefined();
  });

  it("refuses bad days", () => {
    const bad: [Partial<Parameters<typeof defineDay>[0]>, RegExp][] = [
      [{ seeds: seeds.replace("Mouse", "rare: Mouse") }, /Nav and Fins have no tiers/],
      [{ prompts: prompts({ 1: twoWay("Name x.") }) }, /two-way prompts are for Nav and Fins/],
      [{ seeds: seeds + "\n[#1]\nZebra\n" }, /a list prompt takes no seeds/],
      [{ seeds: seeds.replace("< cats b", "< dogs b") }, /no pool "dogs"/],
      [{ seeds: seeds.replace("Cheetah", "Cheetah | Zebra | Okapi") }, /joins/],
      [{ seeds: seeds.replace("! Lion", "! Puma") }, /can't drop "Puma"/],
      [{ seeds: seeds.replace("@ uncommon\nBee", "@ common\nBee") }, /isn't a tier/],
      [{ prompts: prompts().slice(1) }, /needs 7 prompts/],
    ];
    for (const [over, message] of bad) expect(() => day(over)).toThrow(message);
  });
});

describe("parseSeeds", () => {
  it("splits blocks by prompt index and drops comments", () => {
    const blocks = parseSeeds("[#2] Text\n# a comment\nA | B\n\n[#7]\nC\n");
    expect([...blocks]).toEqual([
      [1, ["A | B"]],
      [6, ["C"]],
    ]);
  });

  it("refuses lines before a header and repeated headers", () => {
    expect(() => parseSeeds("A\n[#1]\n")).toThrow(/before any/);
    expect(() => parseSeeds("[#1]\nA\n[#1]\nB\n")).toThrow(/two blocks/);
  });
});
