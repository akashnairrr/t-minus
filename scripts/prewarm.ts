// Prewarms the judge for a theme day before it goes live, so players rarely wait for the model.
//
// Usage: pnpm prewarm <day-slug> [--draft] [--likely-only] [--dry-run] [--held-out <file>] [--kv <file>]
//
// For each open prompt it gathers likely answers: the prompt's list in data/prewarm/<day-slug>.txt
// (write it by hand, or pass --draft to have Claude draft it) plus every other answer of the day,
// since players often reuse those. Answers the seed list already accepts are skipped. The rest go to
// the judge (the same code and model as the Worker, worker/src/judge.ts): accepted answers are folded
// into data/seeds/<day-slug>.ts with the judge's tier, and every verdict is written to a Workers KV
// bulk file, so the Worker answers those from its cache. Upload it with the command the script prints.
//
// --likely-only  sends only the likely answers, not the day's other answers: about a tenth of the judge
//             calls, and 350 to 1,050 KV writes (Cloudflare's free plan allows 1,000 a day).
// --dry-run   asks no model and writes nothing: shows how many answers would go to the judge.
// --held-out  a file in the same format with answers held back from the likely list (e.g. typed by
//             testers): reports what share of them prewarm catches, so the game answers them without
//             a live model call.
//
// Needs ANTHROPIC_API_KEY in the environment (not with --dry-run). Uploading needs `pnpm wrangler login`.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import type Anthropic from "@anthropic-ai/sdk";
import { parseSeeds } from "@/data/puzzles/build";
import { PARTS } from "@/lib/parts";
import { TIER_NAME, type Tier } from "@/lib/scoring";
import { listValidator } from "@/lib/validation/listValidator";
import { normalize, variants } from "@/lib/validation/normalize";
import type { Puzzle } from "@/lib/validation/types";
import { stored, verdictKey } from "@/worker/src/index";
import { CACHE_TTL, judge, MAX_ANSWER, type Verdict } from "@/worker/src/judge";
import { appendToBlock, claude, clean, dayBySlug, DRAFT_MODEL, readSeeds, writeSeeds } from "./seeds-file";

const CONCURRENCY = 8;
export const likelyPath = (slug: string) => `data/prewarm/${slug}.txt`;

/** Answers by prompt index from a file of `[#n]` blocks, one answer per line (only the first name counts). */
export function readAnswers(text: string): Map<number, string[]> {
  const out = new Map<number, string[]>();
  for (const [k, lines] of parseSeeds(text)) out.set(k, lines.map((l) => clean(l.split("|")[0])).filter(Boolean));
  return out;
}

/** True when the seed list accepts the answer for prompt k as it stands, so no judge is needed. */
async function listed(day: Puzzle, k: number, answer: string): Promise<boolean> {
  const res = await listValidator.validate({ puzzle: day, promptIndex: k, answer, used: [], mode: "submit" });
  return res.status === "accepted";
}

/** The answers to send to the judge for prompt k: likely ones and the day's other answers, minus listed ones. */
export async function candidates(day: Puzzle, k: number, likely: string[], likelyOnly = false): Promise<string[]> {
  const others = likelyOnly
    ? []
    : day.prompts.flatMap((p, i) => (i === k ? [] : p.accept.map((id) => day.entities[id].aliases[0])));
  const seen = new Set<string>();
  const out: string[] = [];
  for (const a of [...likely, ...others]) {
    const norm = normalize(a);
    if (!norm || a.length > MAX_ANSWER || seen.has(norm)) continue;
    seen.add(norm);
    if (!(await listed(day, k, a))) out.push(a);
  }
  return out;
}

/**
 * The cache keys one verdict is stored under: the answer and its singular forms ("penguins" also
 * answers "penguin"), as the game treats simple plurals as the same answer.
 */
export const keysFor = (answer: string) => variants(normalize(answer));

/** The name each known answer goes by: any of its names, or their singulars, to its first name. */
export function knownNames(day: Puzzle): Map<string, string> {
  const known = new Map<string, string>();
  for (const e of Object.values(day.entities)) addNames(known, e.aliases);
  return known;
}

function addNames(known: Map<string, string>, names: string[]) {
  for (const n of names) for (const v of variants(normalize(n))) if (!known.has(v)) known.set(v, names[0]);
}

/**
 * Seed lines for answers the judge accepted: the answer's name, the typed answer as an alias, and the
 * tier. An answer the day already has goes by the name it has there, and keeps its tier if the prompt
 * lists it. A typed answer known as something else doesn't become an alias, which would join the two.
 * New names are added to `known`, so the day's later prompts use them too.
 */
export function foldLines(
  day: Puzzle,
  k: number,
  accepted: { answer: string; verdict: Verdict }[],
  known = knownNames(day),
): string[] {
  const p = day.prompts[k];
  const listedTier = new Map(p.accept.map((id) => [day.entities[id].aliases[0], p.tiers?.[id]]));
  const find = (name: string) =>
    variants(normalize(name))
      .map((v) => known.get(v))
      .find(Boolean);
  const lines = new Map<string, { tier: Tier; names: string[] }>();
  for (const { answer, verdict } of accepted) {
    const judged = clean(verdict.name) || clean(answer);
    const name = find(judged) ?? judged;
    const line = lines.get(name) ?? { tier: listedTier.get(name) ?? verdict.tier ?? 2, names: [name] };
    lines.set(name, line);
    for (const n of [judged, clean(answer)]) {
      if (line.names.some((x) => variants(normalize(n)).includes(normalize(x))) || (find(n) ?? name) !== name) continue;
      line.names.push(n);
    }
    addNames(known, line.names);
  }
  return [...lines.values()].map(
    ({ tier, names }) => (PARTS[k].weight ? `${TIER_NAME[tier]}: ` : "") + names.join(" | "),
  );
}

/** How many held-out answers the game would answer without a live judge call: listed, or already judged. */
export async function coverage(day: Puzzle, k: number, heldOut: string[], judged: Set<string>) {
  const missed: string[] = [];
  let seeded = 0;
  for (const a of heldOut) {
    if (await listed(day, k, a)) seeded++;
    else if (!judged.has(normalize(a))) missed.push(a);
  }
  return { total: heldOut.length, seeded, caught: heldOut.length - missed.length, missed };
}

const Likely = z.object({ answers: z.array(z.string()) });

async function draftLikely(client: Anthropic, day: Puzzle, k: number): Promise<string[]> {
  const p = day.prompts[k];
  const response = await client.messages.parse({
    model: DRAFT_MODEL,
    max_tokens: 16000,
    system:
      "You predict what players of a daily word game will type. They see a prompt and have 25 seconds to type one answer. List what real players from around the world would type: right answers (common and creative ones), regional and local names, plurals and short forms, near misses and common wrong answers. One answer per item, as a player would type it.",
    output_config: { effort: "medium", format: zodOutputFormat(Likely) },
    messages: [
      {
        role: "user",
        content: `Theme: ${day.category}\nPrompt: ${p.text}\nWhat counts: ${p.notes}\nList 400 likely answers.`,
      },
    ],
  });
  return (response.parsed_output?.answers ?? []).map(clean).filter(Boolean);
}

/** Runs f over items, a few at a time. */
async function pool<T, R>(items: T[], f: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await f(items[i]);
      }
    }),
  );
  return out;
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (name: string) => args.includes(name);
  const value = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
  const day = dayBySlug(args.find((a) => !a.startsWith("--") && a !== value("--held-out") && a !== value("--kv")));
  const dry = flag("--dry-run");
  const client = dry ? undefined : claude();
  const open = day.prompts.flatMap((p, k) => (p.kind === "list" ? [] : [k]));

  let likely = existsSync(likelyPath(day.slug))
    ? readAnswers(readFileSync(likelyPath(day.slug), "utf8"))
    : new Map<number, string[]>();
  if (flag("--draft")) {
    if (!client) throw new Error("--draft asks Claude: leave out --dry-run.");
    likely = new Map(await Promise.all(open.map(async (k) => [k, await draftLikely(client, day, k)] as const)));
    const text = open.map((k) => `[#${k + 1}] ${day.prompts[k].text}\n${likely.get(k)!.join("\n")}`).join("\n\n");
    mkdirSync(dirname(likelyPath(day.slug)), { recursive: true });
    writeFileSync(likelyPath(day.slug), text + "\n");
    console.log(`Drafted likely answers into ${likelyPath(day.slug)}.`);
  }

  // A rerun reuses the verdicts of an earlier one, so no answer is paid for twice. The keys hold the
  // prompt's wording, so verdicts for an older wording aren't reused.
  const kvFile = value("--kv") ?? `prewarm-${day.slug}.kv.json`;
  const earlier = new Map<string, Verdict>(
    existsSync(kvFile)
      ? (JSON.parse(readFileSync(kvFile, "utf8")) as { key: string; value: string }[]).map((e) => [
          e.key,
          JSON.parse(e.value),
        ])
      : [],
  );
  const known = knownNames(day);
  const kv: { key: string; value: string; expiration_ttl: number }[] = [];
  const judged = new Map<number, Set<string>>();
  let body = readSeeds(day.slug);
  let sent = 0;
  let keys = 0;
  for (const k of open) {
    const list = await candidates(day, k, likely.get(k) ?? [], flag("--likely-only"));
    judged.set(k, new Set(list.flatMap(keysFor)));
    sent += list.length;
    keys += judged.get(k)!.size;
    if (!client) {
      console.log(`#${k + 1}: ${list.length} answers would go to the judge.`);
      continue;
    }
    const verdicts = await pool(list, async (answer) => {
      const v =
        earlier.get(verdictKey(day, k, normalize(answer))) ?? (await judge(client, day, k, answer).catch(() => null));
      return v && { answer, verdict: stored(v, answer) };
    });
    const ok = verdicts.filter((v) => v !== null);
    for (const { answer, verdict } of ok)
      for (const norm of keysFor(answer))
        kv.push({ key: verdictKey(day, k, norm), value: JSON.stringify(verdict), expiration_ttl: CACHE_TTL });
    const fold = foldLines(
      day,
      k,
      ok.filter((v) => v.verdict.valid),
      known,
    );
    if (fold.length) body = appendToBlock(body, k, day.prompts[k].text, [`# Added by pnpm prewarm`, ...fold]);
    console.log(
      `#${k + 1}: ${list.length} sent, ${fold.length} accepted and folded into the seeds, ${list.length - ok.length} failed.`,
    );
  }
  console.log(`${sent} answers ${client ? "sent to" : "would go to"} the judge, for up to ${keys} KV writes.`);
  if (client) {
    writeSeeds(day.slug, body);
    writeFileSync(kvFile, JSON.stringify(kv));
    console.log(
      `Upload the verdicts: pnpm wrangler kv bulk put ${kvFile} --binding VERDICTS -c worker/wrangler.toml --remote`,
    );
  }

  const heldOutFile = value("--held-out");
  if (heldOutFile) {
    const heldOut = readAnswers(readFileSync(heldOutFile, "utf8"));
    let total = 0;
    let caught = 0;
    let seeded = 0;
    for (const k of open) {
      const c = await coverage(day, k, heldOut.get(k) ?? [], judged.get(k) ?? new Set());
      total += c.total;
      caught += c.caught;
      seeded += c.seeded;
      console.log(
        `#${k + 1}: caught ${c.caught}/${c.total} (seeds alone ${c.seeded}). Missed: ${c.missed.join(", ") || "none"}`,
      );
    }
    const pct = (n: number) => `${Math.round((100 * n) / total)}%`;
    console.log(`Seeds alone catch ${seeded}/${total} held-out answers (${pct(seeded)}).`);
    console.log(`With prewarm: ${caught}/${total} (${pct(caught)}).`);
  }
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/prewarm.ts"))
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
