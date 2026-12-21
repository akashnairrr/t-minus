import { beforeEach, describe, expect, it, vi } from "vitest";
import { makeAiValidator, clearVerdictCache } from "@/lib/validation/aiValidator";
import { puzzleById } from "@/lib/puzzles";
import type { ValidateInput } from "@/lib/validation/types";
import { CATEGORIES } from "@/data/puzzles";

const puzzle = puzzleById("theme-wild");
/** An old list set: no longer played, but the validator still handles list prompts. */
const listSet = CATEGORIES.find((c) => c.slug === "animals")!.sets[0];
const input = (answer: string, over: Partial<ValidateInput> = {}): ValidateInput => ({
  puzzle,
  promptIndex: 0,
  answer,
  used: [],
  mode: "submit",
  ...over,
});
const reply = (body: unknown, status = 200) =>
  vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch &
    ReturnType<typeof vi.fn>;

describe("AI validator", () => {
  beforeEach(() => clearVerdictCache());

  it("accepts list answers without asking the judge", async () => {
    const f = reply({ valid: false, name: "x" });
    const known = puzzle.entities[puzzle.prompts[0].accept[0]].aliases[0];
    const res = await makeAiValidator("https://judge", f).validate(input(known));
    expect(res.status).toBe("accepted");
    expect(f).not.toHaveBeenCalled();
  });

  it("rejects list repeats without asking the judge", async () => {
    const f = reply({ valid: true, name: "x" });
    const id = puzzle.prompts[0].accept[0];
    const res = await makeAiValidator("https://judge", f).validate(
      input(puzzle.entities[id].aliases[0], { used: [id] }),
    );
    expect(res).toMatchObject({ status: "rejected", reason: "repeat" });
    expect(f).not.toHaveBeenCalled();
  });

  it("accepts an unlisted answer the judge approves, with an ai: id", async () => {
    const f = reply({ valid: true, name: "Zorbleflap", tier: 3 });
    const res = await makeAiValidator("https://judge", f).validate(input("zorbleflaps"));
    expect(res).toEqual({ status: "accepted", id: "ai:zorbleflap", display: "Zorbleflap", tier: 3, judged: true });
    const [url, init] = f.mock.calls[0];
    expect(url).toBe("https://judge/check");
    expect(JSON.parse(init.body)).toEqual({ set: "theme-wild", prompt: 0, answer: "zorbleflaps" });
  });

  it("treats a judge-approved answer as a repeat once used", async () => {
    const f = reply({ valid: true, name: "Zorbleflap" });
    const res = await makeAiValidator("https://judge", f).validate(input("Zorbleflap", { used: ["ai:zorbleflap"] }));
    expect(res).toMatchObject({ status: "rejected", reason: "repeat" });
  });

  it("maps a judge-approved name onto a known entry so repeats still work", async () => {
    // An entry known to the puzzle but not accepted for the last scored prompt.
    const other = Object.keys(puzzle.entities).find((id) => !puzzle.prompts[4].accept.includes(id))!;
    const name = puzzle.entities[other].aliases[0];
    const f = reply({ valid: true, name });
    const v = makeAiValidator("https://judge", f);
    const at4 = { promptIndex: 4 };
    // No tier from the judge: uncommon.
    expect(await v.validate(input(name, at4))).toMatchObject({
      status: "accepted",
      id: other,
      display: name,
      tier: 2,
    });
    expect(await v.validate(input(name, { ...at4, used: [other] }))).toMatchObject({
      status: "rejected",
      reason: "repeat",
    });
  });

  it("falls back to the list's answer when the judge says no, errors or is down", async () => {
    for (const f of [
      reply({ valid: false, name: "Zorbleflap" }),
      reply({ error: "busy" }, 429),
      vi.fn(async () => {
        throw new TypeError("network");
      }) as unknown as typeof fetch,
    ]) {
      clearVerdictCache();
      const res = await makeAiValidator("https://judge", f).validate(input("zorbleflap"));
      expect(res).toEqual({ status: "rejected", reason: "not-accepted" });
    }
  });

  it("keeps the typo suggestion when the judge rejects a misspelling", async () => {
    const id = puzzle.prompts[0].accept.find((x) => puzzle.entities[x].aliases[0].length >= 7)!;
    const name = puzzle.entities[id].aliases[0];
    const typo = name.slice(0, -2) + name.slice(-1) + name.slice(-2, -1); // swap the last two letters
    const f = reply({ valid: false, name: typo });
    const res = await makeAiValidator("https://judge", f).validate(input(typo));
    expect(res).toMatchObject({ status: "suggest", id });
  });

  it("gives list answers their tier for the prompt", async () => {
    const f = reply({ valid: false, name: "x" });
    const p = puzzle.prompts[0];
    for (const tier of [1, 2, 3] as const) {
      const id = p.accept.find((x) => p.tiers![x] === tier)!;
      const res = await makeAiValidator("https://judge", f).validate(input(puzzle.entities[id].aliases[0]));
      expect(res).toMatchObject({ status: "accepted", id, tier });
    }
  });

  it("never asks the judge about a list prompt without tiers, and gives those answers no tier", async () => {
    const f = reply({ valid: true, name: "Zorbleflap" });
    const v = makeAiValidator("https://judge", f);
    for (const promptIndex of [5, 6]) {
      const at = { promptIndex, puzzle: listSet };
      expect(await v.validate(input("zorbleflap", at))).toMatchObject({ status: "rejected" });
      const id = listSet.prompts[promptIndex].accept[0];
      const res = await v.validate(input(listSet.entities[id].aliases[0], at));
      expect(res).toEqual({ status: "accepted", id, display: listSet.entities[id].aliases[0] });
    }
    expect(f).not.toHaveBeenCalled();
  });

  it("asks the judge about Nav and Fins, and scores those answers too", async () => {
    const day = puzzleById("theme-wild");
    const f = reply({ valid: true, name: "Zorbleflap" });
    const v = makeAiValidator("https://judge", f);
    for (const promptIndex of [5, 6]) {
      expect(day.prompts[promptIndex].kind).toBe("two-way");
      const res = await v.validate({ ...input("zorbleflap", { promptIndex }), puzzle: day });
      // No tier from the judge: uncommon.
      expect(res).toMatchObject({ status: "accepted", id: "ai:zorbleflap", tier: 2 });
    }
    expect(f).toHaveBeenCalledTimes(2);
    expect(JSON.parse(f.mock.calls[0][1].body)).toEqual({ set: "theme-wild", prompt: 5, answer: "zorbleflap" });
  });

  it("checks seed lists first, so seeded answers to open prompts never reach the judge", async () => {
    const day = puzzleById("theme-wild");
    const f = reply({ valid: false, name: "x" });
    const p = day.prompts[0];
    const id = p.accept.find((x) => p.tiers![x] === 3)!;
    const res = await makeAiValidator("https://judge", f).validate({
      ...input(day.entities[id].aliases[0]),
      puzzle: day,
    });
    expect(res).toMatchObject({ status: "accepted", id, tier: 3 });
    expect(f).not.toHaveBeenCalled();
  });

  it("asks the judge once per answer", async () => {
    const f = reply({ valid: false, name: "Zorbleflap" });
    const v = makeAiValidator("https://judge", f);
    await v.validate(input("zorbleflap"));
    await v.validate(input("Zorbleflap"));
    expect(f).toHaveBeenCalledTimes(1);
  });
});
