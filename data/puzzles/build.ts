import type { Entity, Puzzle, PuzzlePrompt } from "@/lib/validation/types";
import type { PartId } from "@/lib/parts";

/**
 * Small helper so puzzles can be written as plain text.
 * Each line: `tag1 tag2: Display Name | alias | alias`
 * Each prompt accepts every entity that has its tag ("*" = every entity).
 */
export function buildPuzzle(opts: {
  slug: string;
  category: string;
  data: string;
  prompts: { part: PartId; text: string; tag: string }[];
}): Puzzle {
  const entities: Record<string, Entity> = {};
  const tags: Record<string, string[]> = {};
  for (const raw of opts.data.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf(":");
    const tagPart = idx >= 0 ? line.slice(0, idx) : "";
    const names = (idx >= 0 ? line.slice(idx + 1) : line)
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
    const id = names[0].toLowerCase().replace(/[^a-z0-9]+/g, "-");
    if (entities[id]) throw new Error(`Duplicate entity ${id} in ${opts.slug}`);
    entities[id] = { aliases: names };
    for (const t of tagPart.split(/\s+/).filter(Boolean)) {
      (tags[t] ??= []).push(id);
    }
  }
  const prompts: PuzzlePrompt[] = opts.prompts.map((p) => {
    const accept = p.tag === "*" ? Object.keys(entities) : (tags[p.tag] ?? []);
    if (!accept.length) throw new Error(`Prompt "${p.text}" accepts nothing`);
    return { part: p.part, text: p.text, accept };
  });
  return { slug: opts.slug, category: opts.category, entities, prompts };
}
