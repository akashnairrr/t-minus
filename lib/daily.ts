// Day maths. Puzzles reset at 00:00 UTC.
export const LAUNCH_DATE_UTC = Date.UTC(2026, 11, 10); // 10 Dec 2026 = puzzle #1
const DAY = 86_400_000;

export function puzzleNumberFor(now: number = Date.now()): number {
  return Math.floor((now - LAUNCH_DATE_UTC) / DAY) + 1;
}

export function dateForNumber(n: number): string {
  return new Date(LAUNCH_DATE_UTC + (n - 1) * DAY).toISOString().slice(0, 10);
}

export function nextResetAt(now: number = Date.now()): number {
  return Math.floor(now / DAY) * DAY + DAY;
}
