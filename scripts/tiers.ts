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
import { PARTS } from "@/lib/parts";

const OBVIOUS = 0.25;
const UNCOMMON = 0.4;
const MIN_RARE = 5;

type Views = Record<string, Record<string, { views: number; page: string | null }>>;
const views: Views = JSON.parse(readFileSync(process.argv[2], "utf8"));

mkdirSync("data/tiers", { recursive: true });
for (const c of CATEGORIES) {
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
      added += `\n${head} ${p.text}\n`;
      added += `uncommon: ${ranked.slice(obvious, rareFrom).map(name).join(" | ")}\n`;
      added += `rare: ${ranked.slice(rareFrom).map(name).join(" | ")}\n`;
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
