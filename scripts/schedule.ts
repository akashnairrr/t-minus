/**
 * Appends every theme day that isn't in the schedule yet, in random order. Existing entries never
 * move, so days that were already played keep their puzzle.
 *
 * With --from N, days N and later are dropped and rebuilt from every theme day not scheduled
 * before day N, in the order they had where they had one, with new days after them. N must be
 * after tomorrow, so no played or live day changes.
 *
 * Usage: pnpm schedule [--from N]
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALL_SETS } from "../data/puzzles";
import { SCHEDULE } from "../data/schedule";
import { puzzleNumberFor } from "../lib/daily";

const known = new Set(ALL_SETS.map((s) => s.slug));
const gone = SCHEDULE.filter((id) => !known.has(id));
if (gone.length) throw new Error(`The schedule names days that no longer exist: ${gone.join(", ")}.`);
const fromArg = process.argv.indexOf("--from");
const from = fromArg > 0 ? Number(process.argv[fromArg + 1]) : SCHEDULE.length + 1;
const tomorrow = puzzleNumberFor() + 1;
if (fromArg > 0 && (!Number.isInteger(from) || from <= tomorrow || from > SCHEDULE.length + 1))
  throw new Error(`--from must be a day after tomorrow (day ${tomorrow}) and at most ${SCHEDULE.length + 1}.`);
const kept = SCHEDULE.slice(0, from - 1);
const placed = new Set(kept);
// Days that had a place keep their order; new days follow in random order.
const rebuilt = SCHEDULE.slice(from - 1).filter((id) => !placed.has(id));
const fresh = ALL_SETS.map((s) => s.slug).filter((id) => !placed.has(id) && !rebuilt.includes(id));
for (let i = fresh.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [fresh[i], fresh[j]] = [fresh[j], fresh[i]];
}
const schedule = [...kept, ...rebuilt, ...fresh];

const body = schedule.map((id) => `  "${id}",`).join("\n");
const file = join(import.meta.dirname, "../data/schedule.ts");
writeFileSync(
  file,
  `// Day n of the game uses SCHEDULE[n - 1]; past the end it starts over. \`pnpm schedule\` appends
// new theme days. Never edit a day that may have been played: \`pnpm schedule --from N\` rebuilds
// only days N and later (N must be after tomorrow). Days 1 and 2 are Christmas Eve and Christmas Day.
export const SCHEDULE: string[] = [
${body}
];
`,
);
// A relative path: with a shell, a space in the repo's own path would split an absolute one.
execFileSync("prettier", ["--write", "data/schedule.ts"], {
  cwd: join(import.meta.dirname, ".."),
  stdio: "ignore",
  shell: true,
});
console.log(`${schedule.length} days scheduled (${schedule.length - kept.length} placed from day ${from}).`);
