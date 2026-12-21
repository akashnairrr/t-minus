// Shared by the seed scripts (draft-seeds, estimate-tiers, prewarm): finding a theme day, editing
// its seeds file (data/seeds/<slug>.ts, read by defineDay) block by block, and the Claude client.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";
import { themeDays } from "@/data/puzzles/themes";
import type { Puzzle } from "@/lib/validation/types";

/** The model that drafts seed lists, likely answers and tier estimates. The judge itself stays on worker/src/judge.ts's model. */
export const DRAFT_MODEL = "claude-opus-5-5";

export function dayBySlug(slug: string | undefined): Puzzle {
  const day = themeDays.sets.find((d) => d.slug === slug);
  if (!day) throw new Error(`No theme day "${slug}". Theme days: ${themeDays.sets.map((d) => d.slug).join(", ")}`);
  return day;
}

/** Reads ANTHROPIC_API_KEY from the environment. Never put the key in the repo. */
export function claude(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("Set ANTHROPIC_API_KEY in the environment (an Anthropic Console API key).");
  return new Anthropic({ apiKey, baseURL: process.env.ANTHROPIC_BASE_URL || undefined });
}

export const seedsPath = (slug: string) => `data/seeds/${slug}.ts`;

const HEADER =
  "// Seed answers for the open prompts of {slug} (see defineDay in data/puzzles/build.ts).\n" +
  "// Drafted offline by a model and pruned by hand; tiers on the scored prompts are model estimates.\n";

/** The text inside a seeds file's template literal. */
export function readSeeds(slug: string): string {
  const path = seedsPath(slug);
  if (!existsSync(path)) return "";
  const file = readFileSync(path, "utf8");
  return file.slice(file.indexOf("`") + 1, file.lastIndexOf("`"));
}

export function writeSeeds(slug: string, body: string) {
  const path = seedsPath(slug);
  const old = existsSync(path) ? readFileSync(path, "utf8") : "";
  const head = old ? old.slice(0, old.indexOf("`") + 1) : `${HEADER.replace("{slug}", slug)}const seeds = \``;
  const tail = old ? old.slice(old.lastIndexOf("`")) : "`;\nexport default seeds;\n";
  writeFileSync(path, `${head}\n${body.trim()}\n${tail}`);
}

/** Makes a name safe inside the template literal and the line format. */
export function clean(name: string): string {
  return name
    .replace(/[`|\n\r]|\$\{/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const headerOf = (k: number) => new RegExp(`^\\[#${k + 1}\\]`);

/** The lines of block k (prompt index 0 to 6) without its header, or null when it has none. */
export function blockLines(body: string, k: number): string[] | null {
  const lines = body.split("\n");
  const start = lines.findIndex((l) => headerOf(k).test(l.trim()));
  if (start < 0) return null;
  const end = lines.findIndex((l, i) => i > start && /^\[#\d\]/.test(l.trim()));
  return lines.slice(start + 1, end < 0 ? undefined : end).filter((l) => l.trim());
}

/** Replaces block k (or adds it, in prompt order) with a header and lines. */
export function setBlock(body: string, k: number, header: string, lines: string[]): string {
  const blocks = new Map<number, string>();
  let current = -1;
  const pre: string[] = [];
  for (const line of body.split("\n")) {
    const m = line.trim().match(/^\[#(\d)\]/);
    if (m) current = Number(m[1]) - 1;
    if (current < 0) pre.push(line);
    else blocks.set(current, `${blocks.get(current) ?? ""}${line}\n`);
  }
  blocks.set(k, `[#${k + 1}] ${header}\n${lines.join("\n")}\n`);
  const out = [...blocks.entries()].sort((a, b) => a[0] - b[0]).map(([, text]) => text.trim());
  return [pre.join("\n").trim(), ...out].filter(Boolean).join("\n\n") + "\n";
}

/** Adds lines to the end of block k. */
export function appendToBlock(body: string, k: number, header: string, lines: string[]): string {
  return setBlock(body, k, header, [...(blockLines(body, k) ?? []), ...lines]);
}
