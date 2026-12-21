import type { Entity, PromptKind, Puzzle, PuzzlePrompt } from "@/lib/validation/types";
import { PARTS } from "@/lib/parts";
import type { Tier } from "@/lib/scoring";
import { normalize, variants } from "@/lib/validation/normalize";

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
  /** Entry ids by tag, so theme days can draw seed answers from the category. */
  tags: Record<string, string[]>;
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
      return { part: PARTS[k].id, kind: "list", text, accept };
    });
    return { slug: `${opts.slug}-${i + 1}`, category: opts.name, entities, prompts };
  });
  if (opts.tiers) applyTiers(opts.tiers, sets, entities);
  return { slug: opts.slug, name: opts.name, sets, tags };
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

const TIER_WORDS: Record<string, Tier> = { obvious: 1, uncommon: 2, rare: 3 };

/** One prompt of a theme day: an open prompt with judge notes, or a list prompt copied from a category's set. */
export type DayPrompt =
  { kind: Exclude<PromptKind, "list">; text: string; notes: string } | { kind: "list"; from: Puzzle; prompt: number };

/**
 * Builds a theme day: one puzzle whose prompts mix open prompts and list prompts. A list prompt
 * is copied from a category's set (`prompt` counts from 1) with its answers and tiers. An open
 * prompt's answers are its seed list, from `seeds`, which has one block per open prompt:
 *
 *   [#2] Name something that has a shell.
 *   @ uncommon
 *   Hermit Crab | Hermit Crabs
 *   rare: Nautilus
 *   < sea-creatures mo,cr
 *   ! Sea Slug
 *
 * The header gives the prompt number (1 to 7); the text after it is a reminder. Answer lines are
 * `Name | alias | alias`, optionally after a tier (`rare: Nautilus`); `@ tier` sets the tier of
 * the lines after it (obvious until then). `< slug selector` adds a category's entries that match
 * a selector (see PromptDef) from `pools`, at the current tier, keeping any tier an earlier line
 * gave them; `! name` drops an answer the block would otherwise accept. Tiers are only for the five scored prompts. Answers with the same name in different
 * prompts are the same answer, so they can't be used twice in a run.
 */
export function defineDay(opts: {
  slug: string;
  /** Shown in the header and the share text, like a category's name. */
  theme: string;
  prompts: DayPrompt[];
  seeds: string;
  pools?: Category[];
}): Puzzle {
  const where = (k: number) => `${opts.slug} #${k + 1}`;
  if (opts.prompts.length !== PARTS.length) throw new Error(`${opts.slug} needs ${PARTS.length} prompts`);
  const entities: Record<string, Entity> = {};
  const byName = new Map<string, string>();
  /** Names with a plural ending taken off ("balloons" -> "balloon"), so "Balloon" finds "Balloons". */
  const byStem = new Map<string, string>();
  /** Adds an answer, or more names for one we have (a plural is the same answer), and returns its id. */
  const add = (names: string[], k: number): string => {
    const ids = new Set(
      names
        .flatMap((n) => [...variants(normalize(n)).map((v) => byName.get(v)), byStem.get(normalize(n))])
        .filter((id) => id !== undefined),
    );
    if (ids.size > 1) throw new Error(`${where(k)}: "${names.join(" | ")}" joins ${[...ids].join(" and ")}`);
    const id = [...ids][0] ?? normalize(names[0]).replace(/ /g, "-");
    const e = (entities[id] ??= { aliases: [] });
    for (const n of names) {
      if (byName.has(normalize(n))) continue;
      e.aliases.push(n);
      byName.set(normalize(n), id);
      for (const v of variants(normalize(n)).slice(1)) if (!byStem.has(v)) byStem.set(v, id);
    }
    return id;
  };
  const blocks = parseSeeds(opts.seeds, opts.slug);
  const poolOf = (line: string, k: number) => {
    const [slug, ...sel] = line.slice(1).trim().split(/\s+/);
    const pool = opts.pools?.find((c) => c.slug === slug);
    if (!pool) throw new Error(`${where(k)}: no pool "${slug}"`);
    const ents = pool.sets[0].entities;
    return select(sel.join(" ") || "*", Object.keys(ents), pool.tags).map((id) => ents[id].aliases);
  };
  // Entries from categories go in first, so a hand-written line joins the category's entry for the
  // same thing instead of starting its own.
  opts.prompts.forEach((def, k) => {
    if (def.kind === "list")
      for (const id of def.from.prompts[def.prompt - 1]?.accept ?? []) add(def.from.entities[id].aliases, k);
    for (const line of blocks.get(k) ?? [])
      if (line.startsWith("<")) for (const names of poolOf(line, k)) add(names, k);
  });
  const prompts = opts.prompts.map((def, k): PuzzlePrompt => {
    const part = PARTS[k];
    if (def.kind === "two-way" && part.weight) throw new Error(`${where(k)}: two-way prompts are for Nav and Fins`);
    if (def.kind === "list") {
      if (blocks.has(k)) throw new Error(`${where(k)}: a list prompt takes no seeds`);
      const src = def.from.prompts[def.prompt - 1];
      if (!src) throw new Error(`${where(k)}: ${def.from.slug} has no prompt #${def.prompt}`);
      if (part.weight && !src.tiers) throw new Error(`${where(k)}: ${def.from.slug} #${def.prompt} has no tiers`);
      const ids = src.accept.map((id) => add(def.from.entities[id].aliases, k));
      const tiers = part.weight ? Object.fromEntries(src.accept.map((id, i) => [ids[i], src.tiers![id]])) : undefined;
      return { part: part.id, kind: "list", text: src.text, accept: ids, ...(tiers ? { tiers } : {}) };
    }
    const lines = blocks.get(k) ?? [];
    const accept = new Map<string, Tier>();
    const drop = new Set<string>();
    let tier: Tier = 1;
    for (const line of lines) {
      if (line.startsWith("@")) {
        tier = tierWord(line.slice(1).trim(), where(k));
      } else if (line.startsWith("<")) {
        for (const names of poolOf(line, k)) {
          const id = add(names, k);
          if (!accept.has(id)) accept.set(id, tier);
        }
      } else if (line.startsWith("!")) {
        const id = byName.get(normalize(line.slice(1)));
        if (!id) throw new Error(`${where(k)}: can't drop "${line.slice(1).trim()}", it isn't an answer`);
        drop.add(id);
      } else {
        const m = line.match(/^(obvious|uncommon|rare):(.*)$/);
        const names = (m ? m[2] : line)
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean);
        accept.set(add(names, k), m ? tierWord(m[1], where(k)) : tier);
      }
      if (!part.weight && (line.startsWith("@") || /^(obvious|uncommon|rare):/.test(line)))
        throw new Error(`${where(k)}: Nav and Fins have no tiers`);
    }
    for (const id of drop) accept.delete(id);
    const ids = [...accept.keys()];
    return {
      part: part.id,
      kind: def.kind,
      text: def.text,
      notes: def.notes,
      accept: ids,
      ...(part.weight ? { tiers: Object.fromEntries(accept) } : {}),
    };
  });
  for (const k of blocks.keys())
    if (!opts.prompts[k] || opts.prompts[k].kind === "list") throw new Error(`${where(k)}: seeds for no open prompt`);
  return { slug: opts.slug, category: opts.theme, entities, prompts };
}

function tierWord(word: string, where: string): Tier {
  const t = TIER_WORDS[word];
  if (!t) throw new Error(`${where}: "${word}" isn't a tier (obvious, uncommon or rare)`);
  return t;
}

/** Splits a seeds text into its blocks' lines, by prompt index (0 to 6). Comments and blank lines are dropped. */
export function parseSeeds(text: string, slug = "seeds"): Map<number, string[]> {
  const out = new Map<number, string[]>();
  let current: string[] | null = null;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith("//")) continue;
    const head = line.match(/^\[#(\d)\]/);
    if (head) {
      const k = Number(head[1]) - 1;
      if (out.has(k)) throw new Error(`${slug}: two blocks for #${k + 1}`);
      out.set(k, (current = []));
      continue;
    }
    if (!current) throw new Error(`${slug}: "${line}" comes before any [#n] header`);
    current.push(line);
  }
  return out;
}
