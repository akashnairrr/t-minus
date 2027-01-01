// The scrap bots, the power cell they pass round, its blast and the life hearts: robots knocked together
// from rocket junk. Low-poly, in the rocket's colours and light (lib.js).
import { ball, box, cone, cyl, glow, group, ico, lathe, part, rnd, shade, shape, SHAPES, torus } from "./lib.js";

const CREAM = "#fff1dc";
const ORANGE = "#ff5a1f";
const RED = "#e5383b";
const GOLD = "#f0a43a";
const METAL = "#9a90a6";
const DARK = "#3a2a40";
const PURPLE = "#6a46c0";
const TAPE = "#cfc8b8";
const TIN = "#b9b9c2";
const CARD = "#c9a36a";
const SOOT = "#5a4a48";

const cross = (p, pos, m, s = 1, z = 45) => {
  box(p, [0.5 * s, 0.13 * s, 0.05], m, pos, [0, 0, z]);
  box(p, [0.5 * s, 0.13 * s, 0.05], m, pos, [0, 0, -z]);
};

/* ------------------------------------------------------------------ the players */

export function bot(root, i, out) {
  const t = (c) => (out ? shade(c, 0.52, 0, 0.3) : c);
  const g = group(root, [0, -0.08, 0], [0, -16, 0]);
  const eye = out ? "#1c1416" : glow(["#7cf2ff", "#ffd36a", "#9dff8a"][i % 3]);
  // neck and collar: the same for every bot, so the heads carry the differences
  cyl(g, 0.24, 0.24, 0.4, t(METAL), [0, -0.78, 0], [0, 0, 0], 8);
  for (const y of [-0.68, -0.84]) torus(g, 0.26, 0.04, t(DARK), [0, y, 0], [90, 0, 0], 10, 4);
  lathe(
    g,
    [
      [0.96, -1.38],
      [0.9, -1.14],
      [0.6, -0.96],
      [0.3, -0.92],
    ],
    t("#7d7488"),
    [0, 0, 0],
    8,
  );
  box(g, [0.5, 0.2, 0.06], t(TAPE), [0.1, -1.14, 0.74], [-30, 12, -12]);
  for (const x of [-0.55, -0.35]) ball(g, 0.05, t(DARK), [x, -1.14, 0.72]);

  const eyes = (y, z, dx = 0.3, r = 0.17, kind = 0) => {
    for (const s of [-1, 1]) {
      if (out) cross(g, [s * dx, y, z + 0.06], "#160f10", r * 3.6);
      else if (kind === 1) box(g, [r * 1.7, r * 1.1, 0.06], eye, [s * dx, y, z + 0.04]);
      else {
        cyl(g, r * 1.28, r * 1.28, 0.08, DARK, [s * dx, y, z], [90, 0, 0], 12);
        cyl(g, r * 0.85, r * 0.85, 0.06, eye, [s * dx, y, z + 0.05], [90, 0, 0], 12);
        ball(g, r * 0.22, glow("#ffffff"), [s * dx - r * 0.25, y + r * 0.28, z + 0.09]);
      }
    }
  };
  const mouth = (y, z, w = 0.42) => {
    box(g, [w, 0.16, 0.06], t(DARK), [0, y, z]);
    for (let k = -2; k <= 2; k++) box(g, [0.035, 0.11, 0.03], out ? "#3a3030" : TIN, [(k * w) / 5.4, y, z + 0.04]);
  };
  const antenna = (x, y, tip = "#ff5a4a") => {
    cyl(g, 0.035, 0.035, 0.42, t(METAL), [x, y + 0.2, 0], [0, 0, -x * 20], 6);
    ball(g, 0.11, out ? SOOT : glow(tip), [x * 1.1, y + 0.44, 0]);
  };
  const ears = (x, y, c) => {
    for (const s of [-1, 1]) cyl(g, 0.2, 0.2, 0.18, t(c), [s * x, y, 0], [0, 0, 90], 8);
  };

  if (i === 0) {
    cyl(g, 0.82, 0.82, 1.4, t(TIN), [0, 0.12, 0], [0, 0, 0], 12);
    for (const y of [0.82, -0.58]) torus(g, 0.83, 0.06, t("#d8d8de"), [0, y, 0], [90, 0, 0], 24, 4);
    cyl(g, 0.835, 0.835, 0.4, t("#c84b3a"), [0, -0.28, 0], [0, 0, 0], 12);
    eyes(0.34, 0.8);
    mouth(-0.3, 0.83);
    antenna(0.3, 0.84);
  }
  if (i === 1) {
    cyl(g, 0.86, 0.86, 0.75, t(CREAM), [0, -0.22, 0], [0, 0, 0], 12);
    lathe(
      g,
      [
        [0.86, 0.15],
        [0.78, 0.6],
        [0.55, 1.0],
      ],
      t(CREAM),
      [0, 0, 0],
      12,
    );
    lathe(
      g,
      [
        [0.56, 1.0],
        [0.28, 1.32],
        [0, 1.46],
      ],
      t(RED),
      [0, 0, 0],
      12,
    );
    torus(g, 0.87, 0.07, t(RED), [0, -0.58, 0], [90, 0, 0], 24, 4);
    eyes(0.04, 0.86, 0.32, 0.2);
    mouth(-0.36, 0.87);
    ears(0.94, -0.08, RED);
  }
  if (i === 2) {
    cyl(g, 0.72, 0.82, 0.7, t(TIN), [0, -0.24, 0], [0, 0, 0], 10);
    cone(g, 0.78, 1.45, t("#ff7a1a"), [0, 0.82, 0], [0, 0, -5], 12);
    box(g, [1.7, 0.16, 1.7], t("#ff7a1a"), [0, 0.16, 0], [0, 10, -3]);
    cyl(g, 0.43, 0.53, 0.24, t("#fff4e0"), [0.05, 0.78, 0], [0, 0, -5], 12);
    eyes(-0.14, 0.76, 0.28, 0.16);
    mouth(-0.47, 0.8, 0.36);
  }
  if (i === 3) {
    box(g, [1.4, 1.2, 1.1], t("#b8a98a"), [0, -0.02, 0], [0, 0, 0], 0.16);
    part(g, 1.05, t("#9aa0aa"), [0, Math.PI * 2, 0, 0.9], [0, -0.02, 0], [1, 1, 1], 14, 4);
    torus(g, 0.84, 0.07, t("#c4c8d0"), [0, 0.63, 0], [90, 0, 0], 22, 5);
    ball(g, 0.16, t(DARK), [0, 1.08, 0]);
    eyes(0.14, 0.58, 0.34, 0.2);
    mouth(-0.34, 0.58);
    ears(0.76, -0.04, DARK);
  }
  if (i === 4) {
    cyl(g, 0.86, 0.86, 1.46, t(ORANGE), [0, 0.14, 0], [0, 0, 0], 12);
    for (const y of [0.62, -0.34]) cyl(g, 0.875, 0.875, 0.13, t("#2b1407"), [0, y, 0], [0, 0, 0], 12);
    part(g, 0.86, t(ORANGE), [0, Math.PI * 2, 0, 1.57], [0, 0.86, 0], [1, 0.4, 1], 12, 3);
    box(g, [0.5, 0.44, 0.06], t("#9a9aa6"), [-0.42, 0.86, 0.72], [-18, -28, 12]);
    eyes(0.18, 0.86, 0.3, 0.2);
    mouth(-0.5, 0.88, 0.36);
    box(g, [0.24, 0.24, 0.24], t(GOLD), [0, 1.28, 0], [0, 45, 0]);
  }
  if (i === 5) {
    box(g, [1.6, 1.46, 1.2], t(CREAM), [0, 0.12, 0], [0, 0, 0], 0.24);
    torus(g, 0.5, 0.13, t(GOLD), [0, 0.22, 0.6], [0, 0, 0], 16, 6);
    cyl(g, 0.45, 0.45, 0.08, out ? "#241c22" : glow("#7cd0ff"), [0, 0.22, 0.6], [90, 0, 0], 16);
    if (out) cross(g, [0, 0.22, 0.68], "#d8cfc8", 1.4);
    else {
      cyl(g, 0.18, 0.18, 0.06, glow("#173a66"), [0.06, 0.2, 0.65], [90, 0, 0], 14);
      ball(g, 0.07, glow("#ffffff"), [-0.1, 0.38, 0.68]);
    }
    mouth(-0.42, 0.62, 0.5);
    ears(0.86, 0.12, GOLD);
    antenna(-0.4, 0.84, "#8fe6ff");
  }
  if (i === 6) {
    cyl(g, 0.8, 0.8, 1.44, t(PURPLE), [0, 0.06, 0], [0, 0, 0], 12);
    for (const y of [0.8, -0.66]) cyl(g, 0.86, 0.86, 0.22, t(GOLD), [0, y, 0], [0, 0, 0], 12);
    cyl(g, 0.34, 0.34, 0.24, t(TIN), [0, 1.02, 0], [0, 0, 0], 10);
    eyes(0.28, 0.77, 0.3, 0.16, 1);
    shape(g, SHAPES.bolt, 0.08, out ? SOOT : glow("#ffd36a"), [0, -0.26, 0.82], [0, 0, 0], 0.3);
  }
  if (i === 7) {
    box(g, [1.6, 1.46, 1.2], t(CARD), [0, 0.1, 0], [0, 0, -3]);
    box(g, [0.55, 0.12, 1.22], t("#a8834f"), [-0.62, 0.9, 0], [0, 0, 28]);
    box(g, [0.6, 0.12, 1.22], t("#a8834f"), [0.62, 0.86, 0], [0, 0, -22]);
    box(g, [0.22, 1.48, 0.04], t(TAPE), [0.34, 0.1, 0.62], [0, 0, -3]);
    eyes(0.22, 0.6, 0.36, 0.2);
    mouth(-0.34, 0.62, 0.62);
  }
  if (i === 8) {
    box(g, [1.74, 1.36, 0.9], t("#5a6a7a"), [0, 0.12, 0], [0, 0, 0], 0.14);
    box(g, [1.4, 1.02, 0.06], out ? "#1a1418" : "#14283a", [0, 0.12, 0.45], [0, 0, 0]);
    eyes(0.26, 0.5, 0.33, 0.17, 1);
    if (!out)
      for (let k = 0; k < 7; k++)
        box(g, [0.1, 0.09, 0.03], eye, [
          (k - 3) * 0.11,
          -0.16 - (k === 0 || k === 6 ? -0.08 : Math.abs(k - 3) < 2 ? 0.05 : 0),
          0.5,
        ]);
    antenna(-0.35, 0.78);
    antenna(0.35, 0.78);
    ears(0.92, 0.12, DARK);
  }
  if (i === 9) {
    shape(
      g,
      [
        [-0.8, -0.72],
        [0.8, -0.72],
        [0.8, 0.5],
        [0.46, 0.84],
        [-0.8, 0.84],
      ],
      0.94,
      t(RED),
      [0, 0.04, 0],
    );
    box(g, [0.62, 0.16, 0.24], t(DARK), [-0.28, 1.06, 0]);
    for (const x of [-0.53, -0.05]) box(g, [0.14, 0.24, 0.22], t(DARK), [x, 0.94, 0]);
    cyl(g, 0.16, 0.2, 0.4, t(TIN), [0.66, 0.9, 0], [0, 0, -44], 8);
    eyes(0.18, 0.48, 0.34, 0.2);
    mouth(-0.4, 0.49, 0.46);
  }
  if (i === 10) {
    lathe(
      g,
      [
        [1.02, -0.6],
        [0.84, -0.05],
        [0.62, 0.5],
        [0.46, 0.76],
      ],
      t(METAL),
      [0, 0, 0],
      12,
    );
    cyl(g, 0.56, 0.56, 0.22, t(DARK), [0, 0.86, 0], [0, 0, 0], 12);
    torus(g, 1.01, 0.08, t(GOLD), [0, -0.56, 0], [90, 0, 0], 24, 5);
    eyes(0.14, 0.8, 0.28, 0.19);
    mouth(-0.3, 0.93, 0.44);
    antenna(0, 0.96, "#ffd36a");
  }
  if (i === 11) {
    box(g, [1.72, 1.18, 0.96], t("#2fb3a8"), [0, -0.02, 0], [0, 0, 0], 0.34);
    for (const x of [-0.36, 0.36]) {
      box(g, [0.5, 0.62, 0.22], t("#e0a862"), [x, 0.74, 0], [0, 0, x * 16], 0.14);
    }
    box(g, [0.14, 0.46, 0.2], t(DARK), [0.94, 0.06, 0]);
    eyes(0.08, 0.5, 0.36, 0.17);
    mouth(-0.36, 0.5, 0.4);
  }
}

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
