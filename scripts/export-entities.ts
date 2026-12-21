// Writes every puzzle answer, with its names, to a JSON file for the page-view script.
// Usage: pnpm tsx scripts/export-entities.ts <out.json>
import { writeFileSync } from "node:fs";
import { CATEGORIES as ALL } from "@/data/puzzles";
import { themeDays } from "@/data/puzzles/themes";

// Theme days get model tier estimates (pnpm seeds:tiers), not page views.
const CATEGORIES = ALL.filter((c) => c !== themeDays);

// Wikipedia's words for a disambiguated page in each category, e.g. "Python (programming language)".
const HINTS: Record<string, string[]> = {
  alphabets: ["alphabet", "script"],
  animals: ["animal"],
  artists: ["artist", "painter"],
  birds: ["bird"],
  breads: ["bread"],
  capitals: ["city"],
  "car-brands": ["automobile", "car", "company"],
  cheeses: ["cheese"],
  cities: ["city"],
  clothing: ["clothing", "garment"],
  composers: ["composer"],
  countries: ["country"],
  currencies: ["currency"],
  dances: ["dance"],
  desserts: ["dessert", "food", "confectionery"],
  dinosaurs: ["dinosaur", "genus"],
  "dog-breeds": ["dog", "dog breed"],
  drinks: ["drink", "beverage", "cocktail"],
  elements: ["element"],
  fabrics: ["fabric", "textile"],
  flowers: ["plant", "flower"],
  fruits: ["fruit", "plant"],
  games: ["game", "card game", "board game"],
  "greek-myths": ["mythology"],
  "herbs-spices": ["spice", "herb", "plant"],
  "human-body": ["anatomy"],
  india: ["India", "city"],
  insects: ["insect"],
  instruments: ["instrument", "musical instrument"],
  islands: ["island"],
  languages: ["language"],
  mountains: ["mountain", "volcano"],
  "music-genres": ["music", "genre"],
  "pasta-noodles": ["pasta", "noodle", "food"],
  "programming-languages": ["programming language"],
  "rivers-lakes": ["river", "lake"],
  "rocks-gems": ["mineral", "rock", "gemstone"],
  scientists: ["scientist"],
  "sea-creatures": ["animal", "fish"],
  shapes: ["geometry", "shape"],
  space: ["astronomy", "moon", "constellation", "star"],
  "sports-teams": ["football club", "sports team"],
  sports: ["sport"],
  trees: ["tree", "plant"],
  units: ["unit"],
  "us-states": ["U.S. state"],
  vegetables: ["vegetable", "plant"],
  vehicles: ["vehicle"],
  weather: ["weather", "meteorology"],
  "world-myths": ["mythology", "deity"],
};

const out = CATEGORIES.map((c) => ({
  slug: c.slug,
  name: c.name,
  hints: HINTS[c.slug] ?? [],
  entities: Object.entries(c.sets[0].entities).map(([id, e]) => ({ id, names: e.aliases })),
}));
const missing = CATEGORIES.filter((c) => !HINTS[c.slug]).map((c) => c.slug);
if (missing.length) console.warn("No hints for", missing.join(", "));
writeFileSync(process.argv[2], JSON.stringify(out));
console.log(`${out.reduce((n, c) => n + c.entities.length, 0)} entities in ${out.length} categories`);
