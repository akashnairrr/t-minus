// Estimates tiers (obvious, uncommon, rare) for a theme day's open scored prompts with Claude.
// Player counts will replace these estimates in a later phase.
//
// Usage: pnpm seeds:tiers <day-slug> [prompt number] [--force]
//
// Only prompts whose seeds have no tiers yet are estimated, unless you name one or pass --force.
// The block in data/seeds/<day-slug>.ts is rewritten as explicit lines under `@ obvious`,
// `@ uncommon` and `@ rare` (pool lines are expanded). Needs ANTHROPIC_API_KEY in the environment.
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import type Anthropic from "@anthropic-ai/sdk";
import { PARTS } from "@/lib/parts";
import type { Tier } from "@/lib/scoring";
import type { Puzzle } from "@/lib/validation/types";
import { blockLines, claude, dayBySlug, DRAFT_MODEL, readSeeds, setBlock, writeSeeds } from "./seeds-file";

const Estimate = z.object({ obvious: z.array(z.number()), uncommon: z.array(z.number()), rare: z.array(z.number()) });

const SYSTEM = `You estimate how obscure answers are in a daily word game. Players see a prompt, have 25 seconds, and type one answer. Sort the numbered answers into three levels by how many players would think of each one:
- obvious: what most players would say first (about a quarter of the list);
- uncommon: takes some thought or knowledge (about 40%);
- rare: few players would come up with it (about 35%).
Judge for players all over the world, not one country. Return every number exactly once.`;

export function estimateRequest(day: Puzzle, k: number): string {
  const p = day.prompts[k];
  const names = p.accept.map((id, i) => `${i + 1}. ${day.entities[id].aliases[0]}`);
  return [`Theme: ${day.category}`, `Prompt: ${p.text}`, `What counts: ${p.notes}`, "", ...names].join("\n");
}

/** The block's new lines from the model's levels. Numbers it missed are uncommon. */
export function tierLines(day: Puzzle, k: number, est: z.infer<typeof Estimate>): string[] {
  const p = day.prompts[k];
  const tier = new Map<number, Tier>();
  for (const [t, nums] of [
    [1, est.obvious],
    [2, est.uncommon],
    [3, est.rare],
  ] as const)
    for (const n of nums) if (n >= 1 && n <= p.accept.length && !tier.has(n)) tier.set(n, t);
  const lines: string[] = [];
  for (const [t, word] of [
    [1, "obvious"],
    [2, "uncommon"],
    [3, "rare"],
  ] as const) {
    const ids = p.accept.filter((_, i) => (tier.get(i + 1) ?? 2) === t);
    if (ids.length) lines.push(`@ ${word}`, ...ids.map((id) => day.entities[id].aliases.join(" | ")));
  }
  return lines;
}

export async function estimate(client: Anthropic, day: Puzzle, k: number): Promise<string[]> {
  const response = await client.messages.parse({
    model: DRAFT_MODEL,
    max_tokens: 16000,
    system: SYSTEM,
    output_config: { effort: "medium", format: zodOutputFormat(Estimate) },
    messages: [{ role: "user", content: estimateRequest(day, k) }],
  });
  if (!response.parsed_output) throw new Error(`No estimate for ${day.slug} #${k + 1} (${response.stop_reason})`);
  return tierLines(day, k, response.parsed_output);
}

const hasTiers = (lines: string[] | null) => !!lines?.some((l) => /^(@|(obvious|uncommon|rare):)/.test(l.trim()));

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const [slug, only] = args.filter((a) => !a.startsWith("--"));
  const day = dayBySlug(slug);
  const client = claude();
  let body = readSeeds(day.slug);
  for (const [k, p] of day.prompts.entries()) {
    if (p.kind === "list" || !PARTS[k].weight || !p.accept.length) continue;
    if (only ? Number(only) !== k + 1 : !force && hasTiers(blockLines(body, k))) continue;
    body = setBlock(body, k, p.text, await estimate(client, day, k));
    writeSeeds(day.slug, body);
    console.log(`${day.slug} #${k + 1}: tiers estimated for ${p.accept.length} answers.`);
  }
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/estimate-tiers.ts"))
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
