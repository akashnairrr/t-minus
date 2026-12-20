import { describe, expect, it } from "vitest";
import { CATEGORIES } from "@/data/puzzles";
import { lintPrompt } from "@/scripts/lint-prompts";

describe("lintPrompt", () => {
  it("flags prompts that name too few places", () => {
    expect(lintPrompt("Name a Japanese artist.", 0, "artists")).toHaveLength(1);
    expect(lintPrompt("Name a French or Italian cheese.", 0, "cheeses")).toHaveLength(1);
    expect(lintPrompt("Name a British, Dutch or Swiss cheese.", 0, "cheeses")).toHaveLength(1); // one continent
  });

  it("accepts several places across continents, regions, exclusions and themes", () => {
    expect(lintPrompt("Name a painter from Mexico, Japan, India or Spain.", 0, "artists")).toEqual([]);
    expect(lintPrompt("Name a flower native to the Americas, South Africa or Australia.", 0, "flowers")).toEqual([]);
    expect(lintPrompt("Name an artist who isn't American.", 0, "artists")).toEqual([]);
    expect(lintPrompt("Name a Latin American dance.", 0, "dances")).toEqual([]);
    expect(lintPrompt("Name a Greek hero.", 0, "greek-myths")).toEqual([]);
    expect(lintPrompt("Name a state in New England.", 0, "us-states")).toEqual([]);
  });

  it("flags specialist terms, and letter rules on Nav and Fins only", () => {
    expect(lintPrompt("Name a species in the genus Panthera.", 5, "animals")).not.toEqual([]);
    expect(lintPrompt("Name a composer of the Classical era.", 0, "composers")).not.toEqual([]);
    expect(lintPrompt("Name a pasta that starts with R.", 5, "pasta-noodles")).toEqual(["letter rule on Nav or Fins"]);
    expect(lintPrompt("Name a pasta that starts with R.", 4, "pasta-noodles")).toEqual([]);
  });
});

// CI runs the tests, so this keeps every prompt to the fairness rules (pnpm lint:prompts prints the details).
describe("every prompt", () => {
  it("passes the fairness lint", () => {
    const problems = CATEGORIES.flatMap((c) =>
      c.sets.flatMap((s) =>
        s.prompts.flatMap((p, k) => lintPrompt(p.text, k, c.slug).map((x) => `${s.slug} #${k + 1}: ${x}`)),
      ),
    );
    expect(problems).toEqual([]);
  });
});
