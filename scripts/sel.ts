// Dev helper: count which entries a selector picks. Usage: tsx scripts/sel.ts <category> "<sel>" ["<sel>" ...]
import { readFileSync } from "node:fs";
import { normalize } from "@/lib/validation/normalize";
import { select } from "@/data/puzzles/build";
const [slug, ...sels] = process.argv.slice(2);
const src = readFileSync(`data/puzzles/${slug}.ts`, "utf8");
const data = src.slice(src.indexOf("`") + 1, src.indexOf("`;"));
const tags: Record<string, string[]> = {};
const all: string[] = [];
let defaults = "";
for (const raw of data.split("\n")) {
  const l = raw.trim();
  if (!l || l.startsWith("#")) continue;
  if (l.startsWith("@")) {
    defaults = l.slice(1);
    continue;
  }
  const i = l.indexOf(":");
  const tp = i >= 0 ? l.slice(0, i) : "";
  const names = (i >= 0 ? l.slice(i + 1) : l)
    .split("|")
    .map((x) => x.trim())
    .filter(Boolean);
  const id = normalize(names[0]).replace(/ /g, "-");
  all.push(id);
  for (const t of new Set(`${defaults} ${tp}`.split(/\s+/).filter(Boolean))) (tags[t] ??= []).push(id);
}
for (const s of sels) {
  try {
    const r = select(s, all, tags);
    console.log(`${String(r.length).padStart(4)}  ${s}${r.length <= 18 ? "  : " + r.join(", ") : ""}`);
  } catch (e) {
    console.log(`ERR ${s}: ${(e as Error).message}`);
  }
}
