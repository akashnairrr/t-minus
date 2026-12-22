// Day maths. Puzzles reset at 00:00 UTC.
// The game restarted on 24 Dec 2026 with theme days only, so numbering starts again there.
export const LAUNCH_DATE_UTC = Date.UTC(2026, 11, 24); // 24 Dec 2026 = puzzle #1
const DAY = 86_400_000;

/** The day's puzzle number. Before launch day it is 1, so an early visit plays puzzle #1. */
export function puzzleNumberFor(now: number = Date.now()): number {
  return Math.max(1, Math.floor((now - LAUNCH_DATE_UTC) / DAY) + 1);
}

/** When the next puzzle comes out. Puzzle #1 stays up until the end of launch day, however early it was played. */
export function nextResetAt(now: number = Date.now()): number {
  return Math.max(Math.floor(now / DAY) * DAY, LAUNCH_DATE_UTC) + DAY;
}

/** Time left as "04:12:09", with whole days in front while there are any: "2 days 04:12:09". */
export function timeLeft(ms: number): string {
  const s = Math.floor(ms / 1000);
  const days = Math.floor(s / 86_400);
  const clock = [Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  return days ? `${days} ${days === 1 ? "day" : "days"} ${clock}` : clock;
}
