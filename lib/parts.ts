// The seven rocket parts, in the order they are built (least to most important).
// If a part is missing, the flight fails at that part's `failStage`.
// The earliest failure in flight order is the one the player sees.

export type PartId =
  | "nav"
  | "life"
  | "power"
  | "nose"
  | "fins"
  | "fuel"
  | "booster";

export type Stage =
  | "pad"
  | "ignition"
  | "liftoff"
  | "maxq"
  | "staging"
  | "orbit"
  | "deepspace"
  | "escaped";

export interface PartDef {
  id: PartId;
  name: string;
  short: string;
  icon: string;
  blocking: boolean;
  failStage: Exclude<Stage, "escaped">;
  failTitle: string;
  failText: string;
}

export const PARTS: PartDef[] = [
  {
    id: "nav",
    name: "Navigation Computer",
    short: "NAV",
    icon: "🧭",
    blocking: false,
    failStage: "deepspace",
    failTitle: "Lost in the void",
    failText:
      "You cleared Earth, but with no navigation computer there was no course to set. The ship drifts into deep space with nowhere to go.",
  },
  {
    id: "life",
    name: "Life Support",
    short: "LIFE",
    icon: "🫁",
    blocking: false,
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
    blocking: false,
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
    blocking: false,
    failStage: "maxq",
    failTitle: "Torn apart at Max-Q",
    failText:
      "With no nose cone, the air pressure at peak aerodynamic stress ripped the top of the rocket apart a minute after launch.",
  },
  {
    id: "fins",
    name: "Guidance Fins",
    short: "FINS",
    icon: "🪽",
    blocking: false,
    failStage: "liftoff",
    failTitle: "Cartwheel",
    failText:
      "The rocket cleared the tower, but with no guidance fins it couldn't hold itself straight. It tipped over, cartwheeled and broke up.",
  },
  {
    id: "fuel",
    name: "Fuel Tank",
    short: "FUEL",
    icon: "⛽",
    blocking: true,
    failStage: "ignition",
    failTitle: "Flameout",
    failText:
      "The engines lit, sputtered with nothing to feed them, and the rocket slumped back onto the pad.",
  },
  {
    id: "booster",
    name: "Booster Engine",
    short: "BOOST",
    icon: "🔥",
    blocking: true,
    failStage: "pad",
    failTitle: "No thrust",
    failText:
      "Without a booster engine there was no thrust at all. The rocket sat on the pad as Earth came apart around it.",
  },
];

export const STAGES: Stage[] = [
  "pad",
  "ignition",
  "liftoff",
  "maxq",
  "staging",
  "orbit",
  "deepspace",
  "escaped",
];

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

/** Works out how far the rocket gets, given which parts were attached. */
export function computeOutcome(attached: Record<PartId, boolean>): {
  stage: Stage;
  failedPart: PartDef | null;
} {
  let worst: PartDef | null = null;
  for (const p of PARTS) {
    if (attached[p.id]) continue;
    if (!worst || STAGES.indexOf(p.failStage) < STAGES.indexOf(worst.failStage)) {
      worst = p;
    }
  }
  return worst
    ? { stage: worst.failStage, failedPart: worst }
    : { stage: "escaped", failedPart: null };
}
