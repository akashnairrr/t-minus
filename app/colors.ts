// The Last light palette: burnt black and ash, where heat is the only colour.
export const C = {
  /** Page background, and text on it. */
  root: "#0e0b0b",
  text: "#f1e7dc",
  muted: "#b5a69b",
  /** Cards and dialogs, their edge, and text on them. */
  card: "#1c1716",
  line: "#46352f",
  ink: "#f4eadf",
  inkSoft: "#b9aa9e",
  /** Panels sunk into a card. */
  inset: "#272020",
  insetLine: "#3d302c",
  /** Text fields, chips and keys. */
  field: "#0f0c0c",
  fieldLine: "#7e6153",
  /** Tiles and icon buttons on the page. */
  tile: "#241c1b",
  tileLine: "#43342f",
  tileText: "#9d8b80",
  scroll: "#8a5a42",
  /** The main buttons, and text on them, on gold and on the grade pills. */
  ember: "#ff4b14",
  emberHover: "#ff6a38",
  onBright: "#170703",
  gold: "#ffc145",
  red: "#ff4a3a",
  /** Small headings and links on cards. */
  kicker: "#ff7d4a",
  /** Good and bad news, and warnings. */
  good: "#8fd6a4",
  bad: "#ff6c5c",
  warn: "#ffb347",
} as const;

/** Each grade's colour: duct-taped, flight-ready, starship-grade. */
export const TIER_COLOR = { 1: "#a99a90", 2: "#ff8d55", 3: C.gold } as const;

/** Corners, in pixels. */
export const RADIUS = 6;
