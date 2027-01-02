// The power cell the players pass round, its blast and the life hearts. Low-poly, in the rocket's colours and light (lib.js).
import { box, cyl, glow, group, ico, rnd, shape, SHAPES, torus } from "./lib.js";

const GOLD = "#f0a43a";
const METAL = "#9a90a6";
const PURPLE = "#6a46c0";
const TAPE = "#cfc8b8";
const TIN = "#b9b9c2";

/* ------------------------------------------------------------------ the thing that gets passed round */

// state: 0 calm, 1 leaking, 2 about to blow
// B: a reactor cell, the Power part's battery
export function cell(root, state) {
  const g = group(root, [0, -0.08, 0], [0, -10, state === 2 ? 7 : 0]);
  const core = state === 2 ? "#ff5a7a" : PURPLE;
  cyl(g, 0.64, 0.64, 1.5, core, [0, -0.05, 0], [0, 0, 0], 10);
  for (const y of [0.72, -0.82]) cyl(g, 0.74, 0.74, 0.26, GOLD, [0, y, 0], [0, 0, 0], 10);
  cyl(g, 0.28, 0.28, 0.22, TIN, [0, 0.96, 0], [0, 0, 0], 8);
  shape(g, SHAPES.bolt, 0.08, glow(state === 2 ? "#ffffff" : "#ffd36a"), [0, -0.04, 0.68], [0, 0, 0], 0.48);
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.5;
    box(g, [0.1, 1.56, 0.1], METAL, [Math.sin(a) * 0.72, -0.05, Math.cos(a) * 0.72]);
  }
  const arc = (x0, y0, x1, y1, c, seed, z = 0.8) => {
    let [px, py] = [x0, y0];
    for (let k = 1; k <= 5; k++) {
      const x = x0 + ((x1 - x0) * k) / 5 + (k < 5 ? (rnd(seed + k) - 0.5) * 0.34 : 0);
      const y = y0 + ((y1 - y0) * k) / 5 + (k < 5 ? (rnd(seed + k * 9) - 0.5) * 0.34 : 0);
      box(
        g,
        [Math.hypot(x - px, y - py) + 0.04, 0.06, 0.05],
        glow(c),
        [(x + px) / 2, (y + py) / 2, z],
        [0, 0, (Math.atan2(y - py, x - px) * 180) / Math.PI],
      );
      [px, py] = [x, y];
    }
  };
  if (state >= 1) {
    arc(-0.4, 0.84, -1.25, 0.1, "#8fe6ff", 3);
    arc(0.5, -0.8, 1.22, -0.1, "#8fe6ff", 11);
  }
  if (state === 2) {
    arc(0.4, 0.9, 1.3, 0.75, "#ffffff", 21);
    arc(-0.6, -0.6, -1.3, -0.9, "#ffffff", 31);
    arc(0, 1.06, -0.3, 1.5, "#8fe6ff", 41);
    for (const [x, y, a, l] of [
      [-0.3, 0.38, 40, 0.4],
      [0.34, -0.46, -50, 0.36],
    ])
      box(g, [l, 0.06, 0.04], glow("#fff3c0"), [x, y, 0.68], [0, 0, a]);
  }
}

/* ------------------------------------------------------------------ the blast, one frame at t (0 to 1) */

const fly = (k, t, speed = 1, gravity = 1.7, n = 14) => {
  const a = (k / n) * Math.PI * 2 + rnd(k) * 0.6;
  const v = (1.4 + rnd(k * 3) * 1.4) * speed;
  const out = 1 - Math.pow(1 - t, 2.2);
  return [Math.cos(a) * v * out, Math.sin(a) * v * out + 0.5 * out - gravity * t * t, (rnd(k * 5) - 0.5) * 1.2];
};
const ring = (g, t, col, y = -0.5) => {
  if (t < 0.6) torus(g, 0.3 + t * 3.6, 0.11 * (1 - t / 0.6), glow(col, 1 - t), [0, y, 0], [76, 0, 0], 48, 6);
};
const burst = [...Array(22)].map((_, i) => {
  const a = (i / 22) * Math.PI * 2;
  const r = i % 2 ? 0.55 : 0.82 + rnd(i) * 0.36;
  return [Math.cos(a) * r, Math.sin(a) * r];
});
const flash = (g, t, col, rim) => {
  if (t > 0.2) return;
  shape(g, burst, 0.05, glow(rim), [0, 0, 1.3], [0, 0, t * 90], 1.15 + t * 6);
  shape(g, burst, 0.05, glow(col), [0, 0, 1.4], [0, 0, 24 - t * 60], 0.72 + t * 4);
};

// B: the cell pops: bolts, gears, plates and tape, a blue crackle and a ring of smoke
export function boom(g, t) {
  flash(g, t, "#ffffff", "#5ac8ff");
  ring(g, t, "#8fe6ff");
  const puff = Math.min(1, t * 2.2);
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const r = 0.25 + puff * 1.25 + t * 0.5;
    const s = (0.44 + rnd(k) * 0.26) * Math.min(1, t * 5) * (1 - t * 0.5);
    ico(
      g,
      s,
      glow(k % 2 ? "#8d8494" : "#6c6376", 0.9 * (1 - t * t)),
      [Math.cos(a) * r, Math.sin(a) * r * 0.62 - 0.35 + t * 0.6, -0.6],
      [1, 1, 1],
      1,
    );
  }
  for (let k = 0; k < 16; k++) {
    const o = group(
      g,
      fly(k, t, 1.1, 1.9, 16),
      [t * 360 * rnd(k), t * 360 * rnd(k * 3), t * 520 * (rnd(k * 2) - 0.5)],
      (1 - t * 0.55) * 1.75,
    );
    if (k % 4 === 0) {
      cyl(o, 0.09, 0.09, 0.3, TIN, [0, 0, 0], [0, 0, 0], 6);
      cyl(o, 0.17, 0.17, 0.09, TIN, [0, 0.18, 0], [0, 0, 0], 6);
    } else if (k % 4 === 1) {
      torus(o, 0.24, 0.09, GOLD, [0, 0, 0], [0, 0, 0], 12, 5);
      for (let j = 0; j < 8; j++) {
        const b = (j / 8) * Math.PI * 2;
        box(o, [0.1, 0.1, 0.14], GOLD, [Math.cos(b) * 0.33, Math.sin(b) * 0.33, 0], [0, 0, (b * 180) / Math.PI]);
      }
    } else if (k % 4 === 2) box(o, [0.46, 0.3, 0.07], k % 8 === 2 ? PURPLE : METAL);
    else box(o, [0.56, 0.14, 0.04], TAPE);
  }
  for (let k = 0; k < 7; k++)
    shape(g, SHAPES.bolt, 0.05, glow("#aef0ff"), fly(k + 60, t, 1.2, 0.4, 7), [0, 0, k * 51], 0.3 * (1 - t));
}

/* ------------------------------------------------------------------ a life, full or lost */

export function heart(g, full) {
  shape(group(g, [0, 0, 0], [8, -14, 0]), SHAPES.heart, 0.5, full ? "#ff4b3a" : "#4a3a38", [0, 0, 0], [0, 0, 0], 1.25);
}
