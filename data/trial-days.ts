/**
 * Theme days on trial, by the day number they are played on: two a week, a Tuesday and a Saturday,
 * from Tue 29 Dec 2026 (day 20) to Sat 23 Jan 2027 (day 45). `pnpm schedule` puts them on these days
 * and fills the rest around them. Never change a day that may have been played: to move the ones
 * ahead, edit them here, then run `pnpm schedule --from N` with N no later than the first one moved.
 */
export const TRIAL_DAYS: Record<number, string> = {
  20: "theme-town",
  24: "theme-sky",
  27: "theme-garden",
  31: "theme-house",
  34: "theme-kitchen",
  38: "theme-moving",
  41: "theme-party",
  45: "theme-wild",
};
