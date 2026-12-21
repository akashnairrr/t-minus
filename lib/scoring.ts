// Flight scoring and endings.
//
// Every part is scored. Each accepted answer has a tier for its prompt:
// obvious (5 points), uncommon (20) or rare (50). A part scores its weight times its
// tier's points; a missing part scores 0. The total is never shown to players: it only
// picks the ending. Players see each part's tier by its TIER_LABEL name.
//
// How a flight ends:
// 1. A part is missing: the first missing part in build order decides the ending
//    (see each part's failTitle and failText in lib/parts.ts).
// Every part attached always escapes. The score and tiers only pick how the escape goes:
// 2. Score under 1,000: the first Duct-taped part (always the Booster or the Fuel) decides a
//    rough escape.
// 3. Score 1,000 or more with a Duct-taped Booster or Fuel, or a score from 1,000 to 2,099: the
//    first Duct-taped part decides a bumpy escape.
// 4. Score 2,100 or more, Booster and Fuel both Flight-ready or better: a clean escape.
//    Every part Starship-grade: the best ending, a new Earth-like home.
// A run with no Duct-taped parts always scores at least 2,100 (every part Flight-ready), so every
// run lands on one ending.

import { PARTS, type PartDef, type PartId, type Stage } from "./parts";
import type { Tone } from "./scene/scene";
import type { PartResult } from "./types";

/** How obscure an answer is for its prompt: 1 obvious, 2 uncommon, 3 rare. */
export type Tier = 1 | 2 | 3;

export const TIER_POINTS: Record<Tier, number> = { 1: 5, 2: 20, 3: 50 };
/** What players see for each tier. */
export const TIER_LABEL: Record<Tier, string> = { 1: "Duct-taped", 2: "Flight-ready", 3: "Starship-grade" };
/** Short form for the small part slots. */
export const TIER_SHORT: Record<Tier, string> = { 1: "TAPED", 2: "READY", 3: "STARSHIP" };
export const TIER_NAME: Record<Tier, string> = { 1: "obvious", 2: "uncommon", 3: "rare" };

/** Below this, a weak part means a rough escape. */
export const LOW_SCORE = 1000;
/** At or above this, with a good Booster and Fuel, the rocket escapes. Every part Flight-ready makes exactly this. */
export const ESCAPE_SCORE = 2100;

export const SCORED_PARTS: PartDef[] = PARTS.filter((p) => p.weight > 0);
export const MAX_SCORE = SCORED_PARTS.reduce((n, p) => n + p.weight * TIER_POINTS[3], 0);

/** Parts whose prompts are scored: since the 24 Dec 2026 restart, all seven. */
export function isScored(part: PartId): boolean {
  return SCORED_PARTS.some((p) => p.id === part);
}

/** An accepted answer with no known tier (e.g. a run saved before tiers existed) counts as obvious. */
function tierOf(r: PartResult | undefined): Tier {
  return r?.tier ?? 1;
}

export function flightScore(results: PartResult[]): number {
  let total = 0;
  for (const p of SCORED_PARTS) {
    const r = results.find((x) => x.part === p.id);
    if (r?.attached) total += p.weight * TIER_POINTS[tierOf(r)];
  }
  return total;
}

export type EndingId =
  `missing-${PartId}` | "rough-booster" | "rough-fuel" | `close-${ScoredId}` | "escaped" | "new-earth";
type ScoredId = PartId;

export interface Ending {
  id: EndingId;
  title: string;
  text: string;
  emoji: string;
  /** Which launch animation plays, and which row of the stats chart it counts toward. */
  stage: Stage;
  /** The last caption shown in the launch animation. */
  caption: string;
  /** Colour of that caption: "warn" for an escape with a weak part. */
  captionTone: Tone;
  escaped: boolean;
}

// Under 1,000 points the Booster or the Fuel is always Duct-taped (both at Flight-ready, with every other
// part Duct-taped, already make 1,125), so only those two have a rough ending.
const ROUGH: Record<"booster" | "fuel", Pick<Ending, "title" | "text" | "caption" | "emoji">> = {
  booster: {
    title: "Barely out",
    text: "The booster wheezed you off the ground and only just past the edge of the atmosphere. You made it out of Earth, but only barely.",
    caption: "BARELY CLEAR",
    emoji: "😮‍💨",
  },
  fuel: {
    title: "Stranded",
    text: "You escaped Earth, but the fuel ran out soon after. The ship is stranded in space with empty tanks.",
    caption: "TANKS EMPTY",
    emoji: "🪫",
  },
};

const CLOSE: Record<ScoredId, Pick<Ending, "title" | "text" | "caption" | "emoji">> = {
  booster: {
    title: "Caught by the shockwave",
    text: "A slow climb meant the blast caught up with you. The shockwave knocked the ship off course, but you're alive.",
    caption: "SHOCKWAVE HIT",
    emoji: "🌊",
  },
  fuel: {
    title: "Waiting for rescue",
    text: "You cleared the blast, but there was only enough fuel to park nearby. Now you wait for someone to come and find you.",
    caption: "FUEL RESERVE",
    emoji: "🆘",
  },
  life: {
    title: "Deep sleep",
    text: "You escaped, but life support can't keep everyone awake. The crew goes into emergency hibernation for the long trip.",
    caption: "HIBERNATION",
    emoji: "😴",
  },
  power: {
    title: "Reserve power",
    text: "You escaped, but you're running on reserve power with half the systems switched off.",
    caption: "LOW POWER MODE",
    emoji: "🔋",
  },
  nose: {
    title: "Patched hull",
    text: "A rough ride. Debris punched holes in the hull and the crew patched it up as you went.",
    caption: "HULL PATCHED",
    emoji: "🩹",
  },
  nav: {
    title: "The long way round",
    text: "You escaped, but the navigation computer kept losing its fix. You'll get somewhere safe, just not by the shortest route.",
    caption: "COURSE CORRECTING",
    emoji: "🗺️",
  },
  fins: {
    title: "A wobbly climb",
    text: "Shaky fins sent the rocket weaving all the way up. You cleared the blast, but the crew won't forget that ride.",
    caption: "WOBBLED CLEAR",
    emoji: "🌀",
  },
};

const ESCAPED: Ending = {
  id: "escaped",
  title: "You made it off Earth",
  text: "Every part held. The planet broke apart behind you as the engines carried you out into the stars.",
  emoji: "🚀",
  stage: "escaped",
  caption: "ESCAPED!",
  captionTone: "good",
  escaped: true,
};

const NEW_EARTH: Ending = {
  id: "new-earth",
  title: "A new home",
  text: "A perfect rocket. You escaped Earth and flew all the way to a new planet with the same air, water and sky as home.",
  emoji: "🌍",
  stage: "escaped",
  caption: "NEW HOME FOUND",
  captionTone: "good",
  escaped: true,
};

/** Last captions for missing parts whose animation would otherwise say something else. */
const MISSING_CAPTION: Partial<Record<PartId, string>> = { fins: "HEADING FOR VENUS" };

function missingEnding(p: PartDef): Ending {
  return {
    id: `missing-${p.id}`,
    title: p.failTitle,
    text: p.failText,
    emoji: p.icon,
    stage: p.failStage,
    caption: MISSING_CAPTION[p.id] ?? "",
    captionTone: "bad",
    escaped: false,
  };
}

/** Every ending, for endless mode and tests. */
export const ENDINGS: Ending[] = [
  ...PARTS.map(missingEnding),
  ...(["booster", "fuel"] as const).map(
    (id) => ({ id: `rough-${id}`, ...ROUGH[id], stage: "escaped", captionTone: "warn", escaped: true }) as Ending,
  ),
  ...SCORED_PARTS.map(
    (p) =>
      ({
        id: `close-${p.id}`,
        ...CLOSE[p.id as ScoredId],
        stage: "escaped",
        captionTone: "warn",
        escaped: true,
      }) as Ending,
  ),
  ESCAPED,
  NEW_EARTH,
];

export function endingById(id: EndingId): Ending {
  const e = ENDINGS.find((x) => x.id === id);
  if (!e) throw new Error(`Unknown ending ${id}`);
  return e;
}

/** Picks the ending for a finished run. */
export function computeEnding(results: PartResult[]): Ending {
  const byPart = (id: PartId) => results.find((r) => r.part === id);
  const missing = PARTS.find((p) => !byPart(p.id)?.attached);
  if (missing) return missingEnding(missing);

  const score = flightScore(results);
  const weak = SCORED_PARTS.find((p) => tierOf(byPart(p.id)) === 1);
  if (score < LOW_SCORE && (weak?.id === "booster" || weak?.id === "fuel")) return endingById(`rough-${weak.id}`);
  const weakEngine = ["booster", "fuel"].some((id) => tierOf(byPart(id as PartId)) === 1);
  if (weak && (score < ESCAPE_SCORE || weakEngine)) return endingById(`close-${weak.id as ScoredId}`);
  if (SCORED_PARTS.every((p) => tierOf(byPart(p.id)) === 3)) return NEW_EARTH;
  return ESCAPED;
}

/**
 * A made-up set of results that ends in `id`, for endless mode's "play ending" menu.
 * Tries every mix of tiers, best parts first, and keeps the first that fits.
 */
export function exampleResults(id: EndingId): PartResult[] {
  if (id.startsWith("missing-")) {
    const gone = id.slice("missing-".length);
    return PARTS.map((p) => ({
      part: p.id,
      attached: p.id !== gone,
      ...(p.id !== gone ? { answer: "(test)", tier: 2 as Tier } : {}),
    }));
  }
  for (let i = 3 ** SCORED_PARTS.length - 1; i >= 0; i--) {
    const results: PartResult[] = PARTS.map((p, k) => ({
      part: p.id,
      attached: true,
      answer: "(test)",
      tier: ((Math.floor(i / 3 ** k) % 3) + 1) as Tier,
    }));
    if (computeEnding(results).id === id) return results;
  }
  throw new Error(`No run ends in ${id}`);
}
