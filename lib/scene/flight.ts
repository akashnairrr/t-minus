// How the ship moves in each ending, so that every one plays out the story its text tells.
// The launch script in scene.ts decides what happens when; this file is the flying.
import type { EndingId } from "@/lib/scoring";

/** Where the ship is, relative to the middle of the screen, how it's turned (radians) and how big it looks. */
export interface Pose {
  x: number;
  y: number;
  turn: number;
  size: number;
}

const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
/** Eases from 0 to 1 between two moments. */
export const between = (t: number, from: number, to: number) => {
  const p = clamp01((t - from) / (to - from));
  return p * p * (3 - 2 * p);
};

/** When the ending's big moment comes, in seconds after the countdown starts. */
export const MOMENT = {
  /** The shockwave reaches a ship that climbed too slowly. */
  shockwave: 12.8,
  /** Debris goes through the hull, then the crew patches the holes one by one. */
  holes: [12.3, 12.8, 13.3],
  patches: [14.2, 14.8, 15.4],
  /** A ship without power starts to fall, and hits the planet. */
  fall: 9.8,
  crash: 13.2,
};

/** `t` is the time since the countdown started. `calm` keeps swaying and shaking small, for reduced motion. */
export function pose(ending: EndingId, t: number, calm: boolean): Pose {
  const p: Pose = { x: 0, y: 0, turn: 0, size: 1 };
  const sway = calm ? 0.15 : 1;
  switch (ending) {
    case "missing-life":
      // silent: it just slides along its orbit
      p.x = 34 * between(t, 12.4, 24);
      p.turn = 0.22 * between(t, 12.4, 24);
      break;
    case "missing-power": {
      // tumbling back into the burning planet
      const q = clamp01((t - MOMENT.fall) / (MOMENT.crash - MOMENT.fall));
      p.x = 22 * q;
      p.y = -16 * Math.sin(q * Math.PI * 0.6) + 112 * q * q;
      p.turn = (calm ? 0.6 : 2.7) * q * q;
      p.size = 1 - 0.9 * Math.pow(q, 1.3);
      break;
    }
    case "missing-nav":
      // no idea where to: smaller and smaller in the dark
      p.size = 1 - 0.68 * between(t, 13, 24);
      p.x = -30 * between(t, 13, 24);
      p.y = -26 * between(t, 13, 24);
      break;
    case "missing-fins": {
      // slides off its line on the way up, then ends up flying at Venus (see venus())
      const off = between(t, 5.2, 8.2);
      const go = between(t, 13, 18.5);
      p.x = 24 * off + 4 * go;
      p.y = -16 * go;
      p.turn = 0.38 * off + 0.45 * between(t, 12.6, 15);
      p.size = 1 - 0.62 * go;
      break;
    }
    case "rough-booster": {
      // scrapes along the top of the air, then limps clear
      const cough = Math.sin(t * 17) * Math.sin(t * 7.3);
      p.y = 26 * between(t, 9, 11.4) - 58 * between(t, 12.6, 18);
      p.x = cough * 1.6 * sway;
      p.turn = 0.05 * Math.sin(t * 2.6) * sway;
      break;
    }
    case "rough-fuel":
      p.y = -14 * between(t, 13, 14.5) + 10 * between(t, 15.4, 19);
      break;
    case "close-booster": {
      // thrown over by the shockwave, then steadied on a crooked course
      const k = t < MOMENT.shockwave ? 0 : 1 - Math.exp(-(t - MOMENT.shockwave) * 1.7);
      p.x = 26 * k;
      p.y = -14 * k;
      p.turn = (calm ? 0 : Math.PI * 2) * k + 0.4 * k;
      break;
    }
    case "close-fuel":
      // a short push, then parked
      p.y = -18 * between(t, 13, 14.6) + 2 * Math.sin(t * 0.9) * sway;
      p.turn = 0.1 * between(t, 13.4, 16);
      break;
    case "close-life":
      p.y = 4 * Math.sin(t * 0.8) * sway;
      p.turn = 0.05 * Math.sin(t * 0.55) * sway;
      break;
    case "close-nose":
      for (const [i, hit] of MOMENT.holes.entries())
        if (t > hit) p.turn += (i % 2 ? -0.13 : 0.13) * Math.exp(-4 * (t - hit)) * Math.cos((t - hit) * 14) * sway;
      break;
    case "close-nav": {
      // swings from one heading to the next and never quite settles
      const on = between(t, 13.2, 14.2) * (1 - 0.5 * between(t, 17.5, 21)) * (calm ? 0.35 : 1);
      p.turn = 0.62 * Math.sin((t - 13.2) * 1.35) * on;
      p.x = 24 * Math.sin((t - 13.2) * 1.35 - 0.7) * on;
      break;
    }
    case "close-fins": {
      // weaving all the way up, with an echo of it once it's clear
      const on = between(t, 4.1, 5.2) * (1 - 0.72 * between(t, 10.5, 14)) * sway;
      p.turn = 0.17 * Math.sin(t * 3) * on;
      p.x = 15 * Math.sin(t * 3 - 0.8) * on;
      break;
    }
    case "escaped":
      // away into the stars
      p.size = 1 - 0.42 * between(t, 14.6, 20);
      p.y = -22 * between(t, 14.6, 20);
      break;
  }
  return p;
}
