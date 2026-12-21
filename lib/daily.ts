// Day maths. Puzzles reset at 00:00 UTC.
// The game restarted on 24 Dec 2026 with theme days only, so numbering starts again there.
export const LAUNCH_DATE_UTC = Date.UTC(2026, 11, 24); // 24 Dec 2026 = puzzle #1
const DAY = 86_400_000;

/** The day's puzzle number. Before launch day it is 1, so an early visit plays puzzle #1. */
export function puzzleNumberFor(now: number = Date.now()): number {
  return Math.max(1, Math.floor((now - LAUNCH_DATE_UTC) / DAY) + 1);
}

export function nextResetAt(now: number = Date.now()): number {
  return Math.floor(now / DAY) * DAY + DAY;
}
