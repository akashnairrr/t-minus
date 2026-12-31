// Shows the judge Worker's counts for each daily puzzle: how prompts ended and what the judge did.
//
// Usage: pnpm judge:stats [days]   (default 35; Cloudflare keeps the counts for three months)
//
// Needs two values in the environment (never in the repo):
//   CLOUDFLARE_ACCOUNT_ID       from the Cloudflare dashboard, or `pnpm wrangler whoami`
//   CLOUDFLARE_ANALYTICS_TOKEN  an API token with only "Account Analytics: Read". It isn't called
//                               CLOUDFLARE_API_TOKEN because wrangler would use that to deploy.
import { LAUNCH_AT, puzzleNumberFor } from "@/lib/daily";
import { setIdForDay } from "@/lib/puzzles";

/** One line of the query below. */
export interface CountRow {
  day: string;
  puzzle: string;
  event: string;
  n: number | string;
}

/** The UTC date of the launch, 18:30 UTC on 31 Dec. */
const FIRST_DAY = new Date(LAUNCH_AT).toISOString().slice(0, 10);

export const query = (days: number) => `SELECT
  formatDateTime(timestamp, '%Y-%m-%d') AS day,
  blob1 AS puzzle,
  blob3 AS event,
  SUM(_sample_interval) AS n
FROM t_minus_judge
WHERE timestamp > NOW() - INTERVAL '${days}' DAY
GROUP BY day, puzzle, event`;

/**
 * Adds the counts up by daily puzzle. Cloudflare's days are UTC and puzzles change at 18:30 UTC, so a
 * day holds that date's puzzle and the start of the next one. Any other set was played in endless mode:
 * number 0. Counts from before the launch used the old numbering and are left out.
 */
export function byPuzzle(rows: CountRow[]): Map<number, Record<string, number>> {
  const out = new Map<number, Record<string, number>>();
  for (const r of rows) {
    if (r.day < FIRST_DAY) continue;
    const today = puzzleNumberFor(Date.parse(`${r.day}T00:00:00Z`));
    const number = [today, today + 1].find((n) => setIdForDay(n) === r.puzzle) ?? 0;
    const counts = out.get(number) ?? {};
    counts[r.event] = (counts[r.event] ?? 0) + Number(r.n);
    out.set(number, counts);
  }
  return new Map([...out].sort((a, b) => a[0] - b[0]));
}

const pct = (part: number, whole: number) => (whole ? `${Math.round((100 * part) / whole)}%` : "-");

/** The table's cells for one puzzle. */
export function line(number: number, c: Record<string, number>) {
  const n = (event: string) => c[event] ?? 0;
  const calls = n("judge-call") + n("judge-slow") + n("judge-failed");
  const asked = calls + n("cache-hit") + n("judge-limited");
  const prompts = n("listed") + n("judged") + n("timeout");
  return {
    puzzle: number ? `#${number} ${setIdForDay(number)}` : "endless mode",
    prompts,
    "timed out": `${n("timeout")} (${pct(n("timeout"), prompts)})`,
    "list caught": `${n("listed")} (${pct(n("listed"), n("listed") + asked)})`,
    "cache hits": n("cache-hit"),
    "judge calls": calls,
    "over 6 s": n("judge-slow"),
    failed: n("judge-failed"),
    limited: n("judge-limited"),
  };
}

async function main() {
  const days = Number(process.argv[2] ?? 35);
  if (!Number.isInteger(days) || days < 1) throw new Error("Usage: pnpm judge:stats [days]");
  const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_ANALYTICS_TOKEN: token } = process.env;
  if (!account || !token)
    throw new Error("Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_ANALYTICS_TOKEN (see worker/README.md).");
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/analytics_engine/sql`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: query(days),
  });
  if (!res.ok) throw new Error(`Cloudflare said ${res.status}: ${await res.text()}`);
  const { data } = (await res.json()) as { data: CountRow[] };
  if (!data.length) console.log(`No counts in the last ${days} days.`);
  else console.table([...byPuzzle(data)].map(([number, counts]) => line(number, counts)));
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/judge-stats.ts"))
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
