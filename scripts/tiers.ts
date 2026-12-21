// Drafts answer tiers for the scored prompts from Wikipedia page views.
//
// Usage: pnpm tiers <pageviews.json>
//
// pageviews.json comes from fetch-pageviews.mjs (run it with entities.json from
// `pnpm tsx scripts/export-entities.ts entities.json`). For each scored prompt the accepted
// answers are ranked by page views: the top quarter are obvious, the next 40% uncommon and
// the rest rare (at least MIN_RARE). An answer with no Wikipedia page counts as rare.
//
// The script only adds blocks for prompts that data/tiers/<category>.ts doesn't have yet,
// so hand edits are kept. Delete a block (or the file) to draft it again.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { CATEGORIES } from "@/data/puzzles";
import { themeDays } from "@/data/puzzles/themes";
import { PARTS } from "@/lib/parts";
import type { Tier } from "@/lib/scoring";
import { normalize } from "@/lib/validation/normalize";

const OBVIOUS = 0.25;
const UNCOMMON = 0.4;
const MIN_RARE = 5;

type Views = Record<string, Record<string, { views: number; page: string | null; name: string }>>;
const views: Views = JSON.parse(readFileSync(process.argv[2], "utf8"));

// Several answers can land on one Wikipedia page (Continental Tiger redirects to Tiger). Only the
// answer named like the page keeps its views; the others get a twentieth, so they rank as rare.
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
for (const cat of Object.values(views)) {
  const byPage = new Map<string, string[]>();
  for (const [id, v] of Object.entries(cat)) if (v.page) byPage.set(v.page, [...(byPage.get(v.page) ?? []), id]);
  for (const [page, ids] of byPage) {
    if (ids.length < 2) continue;
    const owner = ids.find((id) => squash(page.replace(/ \(.*\)$/, "")) === squash(cat[id].name));
    if (owner) for (const id of ids) if (id !== owner) cat[id].views = Math.round(cat[id].views / 20);
  }
}

// Hand corrections: answers whose page views misjudge how well known they are, by category.
// They take this tier in every prompt of the category that accepts them.
const FORCE: Record<string, Record<string, Tier>> = JSON.parse(readFileSync("scripts/tier-overrides.json", "utf8"));

mkdirSync("data/tiers", { recursive: true });
// Theme days get model estimates instead (pnpm seeds:tiers).
for (const c of CATEGORIES.filter((c) => c !== themeDays)) {
  const file = `data/tiers/${c.slug}.ts`;
  const old = existsSync(file) ? readFileSync(file, "utf8") : "";
  const body = old ? old.slice(old.indexOf("`") + 1, old.lastIndexOf("`")) : "";
  let added = "";
  for (const set of c.sets) {
    set.prompts.forEach((p, k) => {
      if (!PARTS[k].weight) return;
      const head = `[${set.slug} #${k + 1}]`;
      if (body.includes(head)) return;
      const v = (id: string) => views[c.slug]?.[id]?.views ?? 0;
      const ranked = [...p.accept].sort((a, b) => v(b) - v(a));
      const n = ranked.length;
      const obvious = Math.round(n * OBVIOUS);
      const rareFrom = Math.min(obvious + Math.round(n * UNCOMMON), n - Math.min(MIN_RARE, n - obvious));
      const name = (id: string) => set.entities[id].aliases[0];
      const tier = new Map<string, Tier>(ranked.map((id, i) => [id, i < obvious ? 1 : i < rareFrom ? 2 : 3]));
      for (const [n, t] of Object.entries(FORCE[c.slug] ?? {})) {
        const id = normalize(n).replace(/ /g, "-");
        if (!set.entities[id]) throw new Error(`tier-overrides: no "${n}" in ${c.slug}`);
        if (tier.has(id)) tier.set(id, t);
      }
      const list = (t: Tier) =>
        ranked
          .filter((id) => tier.get(id) === t)
          .map(name)
          .join(" | ");
      added += `\n${head} ${p.text}\n`;
      added += `uncommon: ${list(2)}\n`;
      added += `rare: ${list(3)}\n`;
    });
  }
  if (!added) continue;
  const header =
    "// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page\n" +
    "// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.\n";
  writeFileSync(
    file,
    `${header}const tiers = \`${body.trim() ? body.trimEnd() + "\n" : ""}${added}\`;\nexport default tiers;\n`,
  );
  console.log(`${c.slug}: ${added.split("\n[").length - 1} prompts drafted`);
}
