// Drafts a seed list for a theme day's open prompts with Claude, for pruning by hand.
//
// Usage: pnpm seeds:draft <day-slug> [prompt number]
//
// Write the day's prompts and judge notes in data/puzzles/themes.ts first. The script drafts every
// open prompt that has no seeds yet (or only the prompt you name, replacing its seeds) and writes the
// answers to data/seeds/<day-slug>.ts, one per line with regional and local names as aliases. Then
// prune the list by hand and run `pnpm seeds:tiers <day-slug>` for the scored prompts' tiers.
// Needs ANTHROPIC_API_KEY in the environment.
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import type Anthropic from "@anthropic-ai/sdk";
import { PARTS } from "@/lib/parts";
import type { Puzzle } from "@/lib/validation/types";
import { blockLines, claude, clean, dayBySlug, DRAFT_MODEL, readSeeds, setBlock, writeSeeds } from "./seeds-file";

const Draft = z.object({
  answers: z.array(z.object({ name: z.string(), aliases: z.array(z.string()) })),
});

const SYSTEM = `You draft answer lists for a daily word game. Players see a prompt and type one answer in 25 seconds. Your list seeds the game's answer checker: answers on it are accepted instantly, and a judge model decides the rest.

Rules:
- Every answer must clearly fit the prompt as the notes describe it. Leave out anything doubtful.
- Cover the whole range, from the answers most players would give first to rare but fair ones, and from every part of the world, not one country.
- Use the standard English name, singular and in title case. Give regional and local names for the same thing as aliases (Eggplant: Aubergine, Brinjal), and common alternative spellings.
- One entry per thing: no duplicates, no entry that is a plural or a spelling of another.`;

export function draftRequest(day: Puzzle, k: number): string {
  const p = day.prompts[k];
  const target = PARTS[k].weight
    ? "between 180 and 250"
    : "between 250 and 400 (this pass-or-fail prompt needs the day's largest list)";
  return [`Theme: ${day.category}`, `Prompt: ${p.text}`, `What counts: ${p.notes}`, `Give ${target} answers.`].join(
    "\n",
  );
}

/** Seed lines from the model's answers: `Name | alias`, cleaned and without repeats. */
export function draftLines(answers: z.infer<typeof Draft>["answers"]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const a of answers) {
    const name = clean(a.name);
    if (!name || seen.has(name.toLowerCase())) continue;
    const names: string[] = [];
    for (const n of [name, ...a.aliases.map(clean)]) {
      if (!n || seen.has(n.toLowerCase())) continue;
      seen.add(n.toLowerCase());
      names.push(n);
    }
    out.push(names.join(" | "));
  }
  return out;
}

export async function draft(client: Anthropic, day: Puzzle, k: number): Promise<string[]> {
  const response = await client.messages.parse({
    model: DRAFT_MODEL,
    max_tokens: 32000,
    system: SYSTEM,
    output_config: { effort: "medium", format: zodOutputFormat(Draft) },
    messages: [{ role: "user", content: draftRequest(day, k) }],
  });
  if (!response.parsed_output) throw new Error(`No draft for ${day.slug} #${k + 1} (${response.stop_reason})`);
  return draftLines(response.parsed_output.answers);
}

async function main() {
  const [slug, only] = process.argv.slice(2);
  const day = dayBySlug(slug);
  const client = claude();
  let body = readSeeds(day.slug);
  for (const [k, p] of day.prompts.entries()) {
    if (p.kind === "list") continue;
    if (only ? Number(only) !== k + 1 : blockLines(body, k)?.length) continue;
    const lines = await draft(client, day, k);
    body = setBlock(body, k, p.text, lines);
    writeSeeds(day.slug, body);
    console.log(`${day.slug} #${k + 1}: ${lines.length} answers drafted. Prune them by hand.`);
  }
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/draft-seeds.ts"))
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
