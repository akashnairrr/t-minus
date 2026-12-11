import type { Entity, Puzzle, PuzzlePrompt } from "@/lib/validation/types";
import { PARTS } from "@/lib/parts";
import type { Tier } from "@/lib/scoring";
import { normalize } from "@/lib/validation/normalize";

/**
 * One prompt: which entries it accepts, and its text. The selector is "*" for
 * every entry, or space-separated tags that an entry must all have; a tag
 * starting with "-" must be absent, "a,b" means either tag, and "^x" means
 * the name starts with x ("^x/y": with x or y). "u -z" = EU members outside the eurozone.
 */
export type PromptDef = [tag: string, text: string];

export interface Category {
  slug: string;
  name: string;
  /** The category's prompt sets. Each is one day's puzzle, with id `${slug}-${n}`. */
  sets: Puzzle[];
}

/**
 * Builds a category from plain text so puzzles are easy to write.
 *
 * `data` has one entry per line: `tag1 tag2: Display Name | alias | alias`.
 * Lines starting with # are comments. A line `@ tag1 tag2` adds those tags to
 * every entry after it, until the next `@` line. Every set has 7 prompts, one per rocket
 * part in build order, each normally narrower than the one before.
 */
export function defineCategory(opts: {
  slug: string;
  name: string;
  data: string;
  sets: PromptDef[][];
  /** Tiers for the scored prompts, in the format `parseTiers` reads. */
  tiers?: string;
}): Category {
  const entities: Record<string, Entity> = {};
  const tags: Record<string, string[]> = {};
  let defaults = "";
  for (const raw of opts.data.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("@")) {
      defaults = line.slice(1);
      continue;
    }
    const idx = line.indexOf(":");
    const tagPart = idx >= 0 ? line.slice(0, idx) : "";
    const names = (idx >= 0 ? line.slice(idx + 1) : line)
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
    const id = normalize(names[0]).replace(/ /g, "-");
    if (entities[id]) throw new Error(`Duplicate entry ${id} in ${opts.slug}`);
    entities[id] = { aliases: names };
    for (const t of new Set(`${defaults} ${tagPart}`.split(/\s+/).filter(Boolean))) (tags[t] ??= []).push(id);
  }
  const sets = opts.sets.map((defs, i): Puzzle => {
    if (defs.length !== PARTS.length) throw new Error(`${opts.slug} set ${i + 1} needs ${PARTS.length} prompts`);
    const prompts: PuzzlePrompt[] = defs.map(([tag, text], k) => {
      const accept = select(tag, Object.keys(entities), tags);
      if (!accept.length) throw new Error(`${opts.slug} set ${i + 1}: "${text}" accepts nothing`);
      return { part: PARTS[k].id, text, accept };
    });
    return { slug: `${opts.slug}-${i + 1}`, category: opts.name, entities, prompts };
  });
  if (opts.tiers) applyTiers(opts.tiers, sets, entities);
  return { slug: opts.slug, name: opts.name, sets };
}

export function select(selector: string, all: string[], tags: Record<string, string[]>): string[] {
  if (selector === "*") return all;
  let out = all;
  for (const t of selector.split(/\s+/).filter(Boolean)) {
    // "^b" = the entry's name starts with "b"; "^b/m" = with "b" or "m".
    if (t.startsWith("^")) {
      const starts = t.slice(1).split("/");
      out = out.filter((id) => starts.some((x) => id.startsWith(x)));
      continue;
    }
    const set = new Set<string>();
    for (const name of t.replace(/^-/, "").split(",")) {
      if (!tags[name]) throw new Error(`Unknown tag "${name}" in selector "${selector}"`);
      for (const id of tags[name]) set.add(id);
    }
    out = out.filter((id) => set.has(id) !== t.startsWith("-"));
  }
  return out;
}

/**
 * Reads a category's tiers and puts them on its scored prompts. The text has one block per
 * scored prompt:
 *
 *   [animals-1 #1] Name any animal.
 *   uncommon: Ocelot | Serval
 *   rare: Kodkod | Oncilla
 *
 * The header names the set and the prompt number (1 to 5); the text after it is a reminder
 * and is ignored. Answers are written by any of their names. Every accepted answer that is
 * not listed is obvious.
 */
function applyTiers(text: string, sets: Puzzle[], entities: Record<string, Entity>) {
  const byName = new Map<string, string>();
  for (const [id, e] of Object.entries(entities)) for (const a of e.aliases) byName.set(normalize(a), id);
  let prompt: PuzzlePrompt | null = null;
  let where = "";
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("//")) continue;
    const head = line.match(/^\[(\S+) #(\d)\]/);
    if (head) {
      const set = sets.find((s) => s.slug === head[1]);
      const k = Number(head[2]) - 1;
      if (!set || !PARTS[k]?.weight) throw new Error(`Tiers: no scored prompt ${head[1]} #${head[2]}`);
      prompt = set.prompts[k];
      prompt.tiers = Object.fromEntries(prompt.accept.map((id) => [id, 1 as Tier]));
      where = `${head[1]} #${head[2]}`;
      continue;
    }
    const m = line.match(/^(uncommon|rare):(.*)$/);
    if (!m || !prompt) throw new Error(`Tiers: can't read "${line}"`);
    const tier: Tier = m[1] === "rare" ? 3 : 2;
    for (const name of m[2]
      .split("|")
      .map((x) => x.trim())
      .filter(Boolean)) {
      const id = byName.get(normalize(name));
      if (!id || !prompt.accept.includes(id))
        throw new Error(`Tiers ${where}: "${name}" isn't an answer to this prompt`);
      prompt.tiers![id] = tier;
    }
  }
}
