// The Sunset Arcade palette. The page is dark plum; cards, dialogs and buttons are cream with thick ink outlines.
export const C = {
  /** Page background, and text on it. */
  root: "#1e0b1c",
  cream: "#fff4e0",
  muted: "#e2c9d8",
  /** Text and outlines on cream. */
  ink: "#2b1407",
  inkSoft: "#6b4a38",
  /** The drop under cards and tiles on the dark page. */
  drop: "#0e040d",
  /** Panels sunk into a cream card. */
  sand: "#f9e6c8",
  sandLine: "#ebd7bc",
  /** Tiles on the dark page. */
  tile: "#3a1a35",
  tileLine: "#6b3a60",
  tileText: "#c4a0b8",
  /** The scrollbar: readable on the dark page and on cream. */
  scroll: "#b0633c",
  orange: "#ff5a1f",
  gold: "#ffc145",
  red: "#e5383b",
  /** Small headings and links on cream. */
  berry: "#a3172e",
  /** Good and bad news on cream. */
  good: "#1f6b45",
  bad: "#c2212b",
} as const;

/** Each grade's colour: duct-taped, flight-ready, starship-grade. */
export const TIER_COLOR = { 1: "#d9b8cb", 2: "#ff9a5c", 3: C.gold } as const;
