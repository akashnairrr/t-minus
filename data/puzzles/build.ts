import type { Entity, Puzzle, PuzzlePrompt } from "@/lib/validation/types";
import { PARTS } from "@/lib/parts";

/**
 * One prompt: which entries it accepts, and its text. The selector is "*" for
 * every entry, or space-separated tags that an entry must all have; a tag
 * starting with "-" must be absent. "eu -z" = EU members outside the eurozone.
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
export function defineCategory(opts: { slug: string; name: string; data: string; sets: PromptDef[][] }): Category {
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
    const id = names[0].toLowerCase().replace(/[^a-z0-9]+/g, "-");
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
  return { slug: opts.slug, name: opts.name, sets };
}

function select(selector: string, all: string[], tags: Record<string, string[]>): string[] {
  if (selector === "*") return all;
  let out = all;
  for (const t of selector.split(/\s+/).filter(Boolean)) {
    const name = t.replace(/^-/, "");
    if (!tags[name]) throw new Error(`Unknown tag "${name}" in selector "${selector}"`);
    const set = new Set(tags[name]);
    out = out.filter((id) => set.has(id) !== t.startsWith("-"));
  }
  return out;
}
