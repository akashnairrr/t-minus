// The seven rocket parts, in the order they are built.
// The first five are scored: each accepted answer has a tier (how obscure it is), and
// weight x tier points add up to the flight score (see lib/scoring.ts). The last two
// are pass or fail. If a part is missing, the flight fails at that part's `failStage`;
// the first missing part in build order is the one the player sees.

export type PartId = "booster" | "fuel" | "life" | "power" | "nose" | "nav" | "fins";

export type Stage = "pad" | "ignition" | "liftoff" | "maxq" | "staging" | "orbit" | "deepspace" | "escaped";

export interface PartDef {
  id: PartId;
  name: string;
  short: string;
  icon: string;
  /** Points per tier point. 0 for the pass-or-fail parts, whose answers have no tier. */
  weight: number;
  failStage: Exclude<Stage, "escaped">;
  failTitle: string;
  failText: string;
}

export const PARTS: PartDef[] = [
  {
    id: "booster",
    name: "Booster Engine",
    short: "BOOST",
    icon: "🔥",
    weight: 20,
    failStage: "pad",
    failTitle: "No thrust",
    failText:
      "Without a booster engine there was no thrust at all. The rocket sat on the pad as Earth came apart around it.",
  },
  {
    id: "fuel",
    name: "Fuel Tank",
    short: "FUEL",
    icon: "⛽",
    weight: 20,
    failStage: "ignition",
    failTitle: "Flameout",
    failText: "The engines lit, sputtered with nothing to feed them, and the rocket slumped back onto the pad.",
  },
  {
    id: "life",
    name: "Life Support",
    short: "LIFE",
    icon: "🫁",
    weight: 15,
    failStage: "orbit",
    failTitle: "Silent orbit",
    failText:
      "You made it to orbit, but with no oxygen or temperature control the crew couldn't survive the journey. The ship goes silent.",
  },
  {
    id: "power",
    name: "Solar Power Array",
    short: "POWER",
    icon: "🔋",
    weight: 15,
    failStage: "staging",
    failTitle: "Power failure",
    failText:
      "The booster dropped away on schedule, but the upper stage had no power. Every system died and the ship fell back toward the burning planet.",
  },
  {
    id: "nose",
    name: "Nose Cone & Heat Shield",
    short: "NOSE",
    icon: "🔺",
    weight: 15,
    failStage: "maxq",
    failTitle: "Torn apart at Max-Q",
    failText:
      "With no nose cone, the air pressure at peak aerodynamic stress ripped the top of the rocket apart a minute after launch.",
  },
  {
    id: "nav",
    name: "Navigation Computer",
    short: "NAV",
    icon: "🧭",
    weight: 0,
    failStage: "deepspace",
    failTitle: "Lost in the void",
    failText:
      "You cleared Earth and reached space, but with no navigation computer you have no idea where you're going. The ship drifts on into the dark.",
  },
  {
    id: "fins",
    name: "Guidance Fins",
    short: "FINS",
    icon: "🪽",
    weight: 0,
    failStage: "deepspace",
    failTitle: "Bound for Venus",
    failText:
      "With no guidance fins the rocket slid off its trajectory on the way up. You got away from Earth, but now you're flying straight toward Venus.",
  },
];

/** The stages a flight can end at, in flight order. "liftoff" is no longer an ending but old saved stats may hold it. */
export const STAGES: Stage[] = ["pad", "ignition", "maxq", "staging", "orbit", "deepspace", "escaped"];

export const STAGE_LABEL: Record<Stage, string> = {
  pad: "Launch pad",
  ignition: "Ignition",
  liftoff: "Liftoff",
  maxq: "Max-Q",
  staging: "Stage separation",
  orbit: "Orbit",
  deepspace: "Deep space",
  escaped: "Escaped",
};

export const STAGE_EMOJI: Record<Stage, string> = {
  pad: "🏗️",
  ignition: "🔥",
  liftoff: "🌪️",
  maxq: "💥",
  staging: "🪂",
  orbit: "🛰️",
  deepspace: "🌌",
  escaped: "🚀",
};
