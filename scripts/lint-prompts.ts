// Checks every prompt (daily and endless-only) against the fairness rules:
// - a prompt that names countries names at least three, from at least two continents
//   ("not American" and "outside India" are fine: they widen a prompt, they don't gate it);
// - no specialist terms (genus, family, era and the like) that only experts know;
// - no letter rules ("starts with S or T") on Nav and Fins.
//
// Usage: pnpm lint:prompts
import { CATEGORIES } from "@/data/puzzles";
import { SCHEDULE } from "@/data/schedule";
import { PARTS } from "@/lib/parts";
import { isScored } from "@/lib/scoring";

type Continent = "Africa" | "Asia" | "Europe" | "North America" | "South America" | "Oceania";

/** Words that tie a prompt to one country, and the continent it is on. Places inside a country count as it. */
const PLACES: [RegExp, string, Continent][] = [
  [
    /\b((?<!(latin|south|north|central) )american|united states|the us|us-born|nfl|nba|mlb|major league baseball|california|texas|hawaii(an)?)\b/,
    "US",
    "North America",
  ],
  [
    /\b(british|britain|uk|english|(?<!new )england|scottish|scotland|welsh|wales|london|premier league|channel islands)\b/,
    "UK",
    "Europe",
  ],
  [/\b(irish|ireland)\b/, "Ireland", "Europe"],
  [/\b(indian?|ipl|hindu|vishnu|maharashtra|tamil nadu|kerala|karnataka|uttar pradesh)\b/, "India", "Asia"],
  [/\b(japan(ese)?|japan's)\b/, "Japan", "Asia"],
  [/\b(chin(a|ese))\b/, "China", "Asia"],
  [/\b(korean?)\b/, "Korea", "Asia"],
  [/\b(indonesian?)\b/, "Indonesia", "Asia"],
  [/\b(french|france)\b/, "France", "Europe"],
  [/\b(italian|italy|roman)\b/, "Italy", "Europe"],
  [/\b(spanish(?!-speaking)|spain|canary)\b/, "Spain", "Europe"],
  [/\b(portuguese|portugal)\b/, "Portugal", "Europe"],
  [/\b(german|germany)\b/, "Germany", "Europe"],
  [/\b(austrian|austria)\b/, "Austria", "Europe"],
  [/\b(dutch|netherlands|flemish|belgian|belgium)\b/, "Low Countries", "Europe"],
  [/\b(swiss|switzerland)\b/, "Switzerland", "Europe"],
  [/\b(greek|greece|cyclades|ionian)\b/, "Greece", "Europe"],
  [/\b(cypriot|cyprus)\b/, "Cyprus", "Europe"],
  [/\b(russian|russia)\b/, "Russia", "Europe"],
  [/\b(norse|norwegian|norway|swedish|sweden|danish|denmark|scandinavian|nordic)\b/, "Scandinavia", "Europe"],
  [/\b(celtic|arthurian)\b/, "Celtic lands", "Europe"],
  [/\b(iceland(ic)?)\b/, "Iceland", "Europe"],
  [/\b(turkish|turkey)\b/, "Turkey", "Asia"],
  [/\b(egypt(ian)?)\b/, "Egypt", "Africa"],
  [/\b(south african?)\b/, "South Africa", "Africa"],
  [/\b((?<!(gulf of|new) )mexic(o|an)|aztec|maya)\b/, "Mexico", "North America"],
  [/\b(canad(a|ian))\b/, "Canada", "North America"],
  [/\b(brazil(ian)?)\b/, "Brazil", "South America"],
  [/\b(australian?)\b/, "Australia", "Oceania"],
];

/** Regions. They count towards the places a prompt offers, but a prompt naming only regions is fine. */
const REGIONS: [RegExp, string, Continent][] = [
  [/\b(latin america|south america)n?\b/, "Latin America", "South America"],
  [/\b(the americas|caribbean)\b/, "the Americas", "North America"],
  [/\b(?<!south )africa(n)?\b/, "Africa", "Africa"],
  [/\b(middle east(ern)?)\b/, "the Middle East", "Asia"],
  [/\b(asia|asian)\b/, "Asia", "Asia"],
  [/\b(europe|european)\b/, "Europe", "Europe"],
  [/\b(oceania|pacific)\b/, "Oceania", "Oceania"],
];

/** Terms an everyday player wouldn't know. Prompts should say what they mean in plain words. */
const SPECIALIST =
  /\b(genus|family|species|subspecies|carnivora|era|period \d|ratites?|passerines?|theropods?|sauropods?|ornithischian|ceratopsians?|hadrosaurs?|ankylosaurs?|dromaeosaurs?|elapids?|baleen|brassicas?|alliums?|actinides?|transition metals?|isotopes?|igneous|sedimentary|mohs|archimedean|carpal|tarsal|endocrine|indo-european|indo-aryan|dravidian|austronesian|sino-tibetan|turkic|uralic|pasta filata|akc|stellantis|volkswagen group|baroque|primordial|abstract expressionists?|post-impressionists?|statically typed|dynamically typed|virtual machine)\b/;

/** A clause that widens a prompt ("isn't American", "outside India"): places after it don't gate anything. */
const EXCLUDE = /\b(isn't|aren't|wasn't|not|never|outside|doesn't|didn't|except|other than)\b/;

/** Places that are part of a theme, not a country to know: Greek myths, the Greek alphabet, language names. */
const LANGUAGE_NAMES = ["UK", "Spain", "Portugal", "France", "Italy", "Germany", "Low Countries", "Greece", "Russia"];
const THEME_PLACES: Record<string, string[]> = {
  "greek-myths": ["Greece"],
  alphabets: ["Greece"],
  // Endless-only categories about one country: a player picks them on purpose.
  india: ["India"],
  "us-states": ["US"],
  // "Spanish" or "Turkish" in a languages prompt is a language, not a country to know.
  languages: [...LANGUAGE_NAMES, "Scandinavia", "Iceland", "Turkey", "Japan", "China", "Korea"],
};

export function lintPrompt(text: string, part: number, category: string): string[] {
  const problems: string[] = [];
  const lower = text.toLowerCase();
  // Only the part before a widening clause can gate the prompt.
  const gating = lower.split(EXCLUDE)[0];
  const named = new Map<string, Continent>();
  for (const [re, place, continent] of PLACES)
    if (re.test(gating) && !THEME_PLACES[category]?.includes(place)) named.set(place, continent);
  if (named.size) for (const [re, region, continent] of REGIONS) if (re.test(gating)) named.set(region, continent);
  if (named.size && (named.size < 3 || new Set(named.values()).size < 2))
    problems.push(`names ${[...named.keys()].join(", ")}: offer 3+ places from 2+ continents`);
  const term = lower.match(SPECIALIST);
  if (term) problems.push(`specialist term "${term[0]}"`);
  if (!isScored(PARTS[part].id) && /\bstarts? with\b/.test(lower)) problems.push("letter rule on Nav or Fins");
  return problems;
}

function main() {
  const dayOf = new Map(SCHEDULE.map((id, i) => [id, i + 1]));
  let count = 0;
  for (const c of CATEGORIES)
    for (const set of c.sets)
      set.prompts.forEach((p, k) => {
        for (const problem of lintPrompt(p.text, k, c.slug)) {
          const day = dayOf.get(set.slug);
          console.log(`${set.slug} #${k + 1} (${day ? `day ${day}` : "endless only"}): "${p.text}" ${problem}`);
          count++;
        }
      });
  console.log(count ? `${count} problems.` : "Every prompt passes.");
  if (count) process.exit(1);
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("scripts/lint-prompts.ts")) main();
