/// <reference types="next/image-types/global" />
// The big explosions: simulated fire played back frame by frame, and the Earth breaking into plates.
import fireSheet from "./fire.webp";
import earthSheet from "./earth.webp";
import { EARTH, FIRE, PLATES, STEPS } from "./blastAtlas";

const images = new Map<string, HTMLImageElement>();
function loaded(src: string): HTMLImageElement | null {
  let im = images.get(src);
  if (!im) {
    im = new Image();
    // the biggest files of the game, and not needed until the end
    im.fetchPriority = "low";
    im.src = src;
    images.set(src, im);
  }
  return im.complete && im.naturalWidth > 0 ? im : null;
}
/** Starts loading the explosions, so they're there when they're needed. */
/** For a scene that only needs the fireball, like party mode's. */
export function preloadFire() {
  loaded(fireSheet.src);
}

export function preloadBlasts() {
  loaded(fireSheet.src);
  loaded(earthSheet.src);
}

const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
/** A repeatable random number from 0 to 1. */
export const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * One moment of a fireball. `air` hangs around (x, y); `ground` stands on y and climbs. `age` runs from 0 to 1:
 * white-hot, then fire, then smoke. `size` is the side of the box the fire was simulated in; it fills about 3/4 of it.
 */
export function drawFire(
  g: CanvasRenderingContext2D,
  kind: "air" | "ground",
  age: number,
  x: number,
  y: number,
  size: number,
  turn = 0,
  flip = false,
) {
  const img = loaded(fireSheet.src);
  if (!img || age < 0 || age >= 1) return;
  const step = 3 + 49 * Math.pow(age, 0.82);
  let i = STEPS.findIndex((s) => s > step) - 1;
  if (i < 0) i = STEPS.length - 1;
  const [sx, sy, w, h, bx, by, bw, bh] = FIRE[(kind === "air" ? "A" : "G") + i];
  g.save();
  g.imageSmoothingQuality = "low";
  g.translate(x, y);
  if (turn) g.rotate(turn);
  g.scale(flip ? -size : size, size);
  g.drawImage(img, sx, sy, w, h, bx, by, bw, bh);
  g.restore();
}

function piece(g: CanvasRenderingContext2D, name: string, dx = 0, dy = 0) {
  const img = loaded(earthSheet.src);
  if (!img) return;
  const [sx, sy, w, h, bx, by, bw, bh] = EARTH[name];
  g.drawImage(img, sx, sy, w, h, bx - dx, by - dy, bw, bh);
}

type Glow = (x: number, y: number, r: number, alpha: number) => void;

export interface Globe {
  x: number;
  y: number;
  r: number;
}

/** The whole dying Earth. `strain` from 0 to 1: light pours out of its cracks just before it goes. */
export function drawGlobe(g: CanvasRenderingContext2D, { x, y, r }: Globe, strain: number, now: number, glow: Glow) {
  g.save();
  g.globalCompositeOperation = "lighter";
  glow(x, y, r * (1.45 + strain * 0.7), 0.35 + strain * 0.6);
  g.restore();
  g.save();
  g.translate(x, y);
  const swell = 1 + 0.035 * strain * strain;
  g.scale(r * swell, r * swell);
  piece(g, "globe");
  if (strain > 0) {
    // the cracks burn brighter: the globe added to itself only lifts what already glows
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 2; i++) {
      g.globalAlpha = clamp01(strain * 2 - i);
      piece(g, "globe");
    }
  }
  g.restore();
  if (strain <= 0.2) return;
  // beams of light through the cracks
  g.save();
  g.globalCompositeOperation = "lighter";
  g.translate(x, y);
  const k = (strain - 0.2) / 0.8;
  for (let i = 0; i < 13; i++) {
    const a = hash(i) * 6.283 + now * 0.05 * (i % 2 ? 1 : -1);
    const long = r * (1.1 + (0.5 + hash(i + 40)) * 1.1 * k);
    const wide = 0.03 + 0.055 * hash(i + 80) * k;
    const beam = g.createRadialGradient(0, 0, r * 0.4, 0, 0, long);
    beam.addColorStop(0, `rgba(255, 214, 140, ${0.5 * k})`);
    beam.addColorStop(1, "rgba(255, 110, 30, 0)");
    g.fillStyle = beam;
    g.beginPath();
    g.moveTo(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3);
    g.lineTo(Math.cos(a - wide) * long, Math.sin(a - wide) * long);
    g.lineTo(Math.cos(a + wide) * long, Math.sin(a + wide) * long);
    g.fill();
  }
  g.restore();
}

interface Shard {
  n: string;
  c: readonly [number, number, number];
  v: number;
  scale: number;
  spin: number;
  roll: number;
}
const SHARDS: Shard[] = [
  ...PLATES.map((p, i) => ({
    ...p,
    v: 0.75 + hash(i) * 0.95,
    scale: 1,
    spin: (hash(i + 9) - 0.5) * 1.1,
    roll: 0.9 + hash(i + 17) * 1.2,
  })),
  // rubble: the same plates, small and faster
  ...Array.from({ length: 46 }, (_, i): Shard => {
    const z = hash(i + 100) * 2 - 1;
    const a = hash(i + 200) * 6.283;
    const s = Math.sqrt(1 - z * z);
    return {
      n: PLATES[Math.floor(hash(i + 300) * PLATES.length)].n,
      c: [Math.cos(a) * s, z, Math.sin(a) * s],
      v: 0.9 + hash(i + 400) * 2.6,
      scale: 0.07 + hash(i + 500) ** 2 * 0.24,
      spin: (hash(i + 600) - 0.5) * 5,
      roll: 1 + hash(i + 700) * 3,
    };
  }),
];

/**
 * The Earth coming apart, `t` seconds after it went. `calm` slows the tumbling, for reduced motion.
 * `left` is how far the ship has flown since: the wreck shrinks into the distance, and pieces near the player drop past.
 */
export function drawEarthBreaking(
  g: CanvasRenderingContext2D,
  e: Globe,
  t: number,
  calm: boolean,
  glow: Glow,
  left: number,
) {
  const far = 1 / (1 + left / 190);
  const x = e.x;
  const y = e.y + e.r * 0.55 * (1 - far);
  const r = e.r * far;
  const add = (fn: () => void) => {
    g.save();
    g.globalCompositeOperation = "lighter";
    fn();
    g.restore();
  };
  // what's left glows for a long time
  add(() => {
    glow(x, y, r * (2.1 + easeOut(t / 1.5) * 1.5), 0.16 + 0.84 * Math.exp(-1.1 * t));
    glow(x, y, r * 1.1, 0.12 + 0.88 * Math.exp(-0.9 * t));
  });

  const fade = clamp01(1 - t / 2.7);
  const ring = (front: boolean) => {
    if (fade <= 0) return;
    // the shockwave runs out through space, tilted towards the player
    const rad = r * (0.7 + 4.4 * easeOut(t / 3));
    add(() => {
      g.translate(x, y);
      g.rotate(-0.16);
      for (const [wide, color] of [
        [0.34, `rgba(255, 90, 24, ${0.13 * fade})`],
        [0.16, `rgba(255, 140, 54, ${0.26 * fade})`],
        [0.045, `rgba(255, 214, 150, ${0.75 * fade})`],
        [0.014, `rgba(255, 250, 235, ${0.95 * fade})`],
      ] as const) {
        g.strokeStyle = color;
        g.lineWidth = wide * r;
        g.beginPath();
        g.ellipse(0, 0, rad, rad * 0.27, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
        g.stroke();
      }
    });
  };

  const shards = SHARDS.map((s) => {
    // thrown out hard, and never slowing to a stop: there is nothing in space to hold it
    const out = 1 + s.v * (0.7 * (1 - Math.exp(-2.2 * t)) + 0.9 * t);
    const z = s.c[1] * out;
    return { s, out, z, near: 1 / (1 - 0.2 * Math.max(-1.6, Math.min(3.2, z))) };
  }).sort((a, b) => a.z - b.z);
  const draw = ({ s, out, z, near }: (typeof shards)[number]) => {
    // it has flown past the player, or away into the dark
    const seen = Math.min(clamp01((3.1 - z) / 0.7), clamp01((z + 8) / 4));
    if (seen <= 0) return;
    const drop = left * 0.75 * clamp01(z);
    const [cx, , cy] = s.c;
    const box = EARTH[s.n];
    const [mx, my] = [box[4] + box[6] / 2, box[5] + box[7] / 2];
    const home = s.scale === 1;
    const [px, py] = [cx * out + (home ? mx - cx : 0), cy * out + (home ? my - cy : 0)];
    const w = calm ? 0.25 : 1;
    g.save();
    g.translate(x + px * r * near, y + py * r * near + drop);
    g.rotate(s.spin * t * w);
    const k = (r * s.scale) / (1 - 0.2 * Math.min(3.2, z));
    // turning over: it narrows and widens again
    g.scale(k * (1 - 0.6 * Math.sin(s.roll * t * 0.5 * w) ** 2), k);
    g.globalAlpha = seen * (home ? 1 : clamp01(t * 8));
    piece(g, s.n, mx, my);
    g.restore();
  };

  ring(false);
  for (const s of shards) if (s.z < 0) draw(s);
  // the molten core, bare for a moment
  if (t < 1.3) {
    g.save();
    g.globalAlpha = clamp01((1.3 - t) / 0.7);
    g.translate(x, y);
    g.scale(r * (1 + t * 0.12), r * (1 + t * 0.12));
    piece(g, "core");
    g.restore();
  }
  for (const [at, size, dx, dy, turn, flip] of [
    [0, 3.3, 0, 0, 0.4, false],
    [0.1, 2.3, -0.5, 0.2, 2.2, true],
    [0.16, 2.1, 0.55, -0.15, 4.1, false],
  ] as const) {
    const age = (t - at) / 2.5;
    if (age <= 0 || age >= 1) continue;
    g.globalAlpha = clamp01((1 - age) * 2.2) * clamp01(age * 12);
    const grown = size * (0.35 + 0.65 * easeOut(age * 3.2));
    drawFire(g, "air", 0.14 + 0.86 * age, x + dx * r, y + dy * r, grown * r, turn, flip);
    g.globalAlpha = 1;
  }
  for (const s of shards) if (s.z >= 0) draw(s);
  ring(true);

  // sparks, drawn as streaks along the way they fly
  if (t < 2.6) {
    add(() => {
      g.lineCap = "round";
      for (let i = 0; i < 90; i++) {
        const a = hash(i + 900) * 6.283;
        const v = r * (1.2 + hash(i + 1000) * 5.2);
        const life = 0.7 + hash(i + 1100) * 1.8;
        const q = t / life;
        if (q >= 1) continue;
        const reach = (s: number) => r * 0.6 + v * (1 - Math.exp(-1.7 * Math.max(0, s))) * 0.75;
        const [d0, d1] = [reach(t - 0.075), reach(t)];
        g.globalAlpha = (1 - q) * 0.95;
        g.strokeStyle = q < 0.25 ? "#fff3d0" : q < 0.6 ? "#ffb24a" : "#ff5a1c";
        g.lineWidth = r * (0.008 + hash(i + 1200) * 0.016);
        g.beginPath();
        g.moveTo(x + Math.cos(a) * d0, y + Math.sin(a) * d0);
        g.lineTo(x + Math.cos(a) * d1, y + Math.sin(a) * d1);
        g.stroke();
      }
    });
  }
}

/** A lump of the ground, thrown up: one of the plates, small. */
export function drawRubble(g: CanvasRenderingContext2D, i: number, x: number, y: number, size: number, turn: number) {
  const n = PLATES[i % PLATES.length].n;
  const b = EARTH[n];
  g.save();
  g.translate(x, y);
  g.rotate(turn);
  g.scale(size, size);
  piece(g, n, b[4] + b[6] / 2, b[5] + b[7] / 2);
  g.restore();
}
