// The Stowaways: animals in space suits. A few plain blocks each, in the power cell's paint and
// outline, so they belong on its deck. `fit` sizes every head to its helmet.
import { add, box, cone, cyl, glow, group, lathe, shade, THREE } from "./lib.js";

const CREAM = "#fff1dc";
const ORANGE = "#ff5a1f";
const RED = "#e5383b";
const GOLD = "#f0a43a";
const METAL = "#9a90a6";
const DARK = "#2b1c22";
const PURPLE = "#6a46c0";

/** The helmet's glass: how wide it is, where its middle is, and how low a chin may hang. */
const GLASS = 1.12;
const MIDDLE = 0.2;
const FLOOR = -0.6;

const two = (make) => [1, -1].forEach(make);

/** A head's main block: as wide as `top` at the brow and `jaw` at the chin. */
const block = (g, top, jaw, h, deep, c, y = 0, z = 0, sides = 8) =>
  add(g, new THREE.CylinderGeometry(top, jaw, h, sides), c, [0, y, z], [0, 180 / sides, 0], [1, 1, deep]);
const nose = (g, c, y, z, w = 0.2) => box(g, [w, w * 0.65, 0.12], c, [0, y, z], [0, 0, 0], 0.03);
const round = (g, r, c, x, y, z, thick = 0.2) => cyl(g, r, r, thick, c, [x, y, z], [90, 0, 0], 8);
const spikes = (g, t, c, inner, x, y, r, h) =>
  two((s) => {
    cone(g, r, h, t(c), [s * x, y, 0], [0, 45, s * -10], 4);
    cone(g, r * 0.58, h * 0.62, t(inner), [s * x, y - 0.04, r * 0.5], [0, 45, s * -10], 4);
  });

/** Two big eyes, set into the head: crosses for the knocked out. */
function eyes(g, out, { y, z, x = 0.29, r = 0.21, colour = "#3a2016" }) {
  two((s) => {
    cyl(g, r, r, 0.3, out ? "#8d8279" : glow("#fffaf0"), [s * x, y, z - 0.12], [90, 0, 0], 12);
    if (out) two((a) => box(g, [r * 1.5, r * 0.34, 0.05], "#160f10", [s * x, y, z + 0.05], [0, 0, a * 45]));
    else {
      cyl(g, r * 0.6, r * 0.6, 0.05, glow(colour), [s * x + r * 0.1, y, z + 0.05], [90, 0, 0], 10);
      box(g, [r * 0.3, r * 0.3, 0.03], glow("#ffffff"), [s * x - r * 0.1, y + r * 0.22, z + 0.09]);
    }
  });
}

// each is given `t`, which greys a colour for the knocked out, and returns the colours of its suit and its neck
const CREW = [
  function fox(g, t, out) {
    block(g, 0.74, 0.5, 0.72, 0.8, t("#e8641f"), 0.12);
    block(g, 0.56, 0.24, 0.4, 0.8, t(CREAM), -0.42, 0.02);
    spikes(g, t, "#e8641f", DARK, 0.42, 0.72, 0.26, 0.62);
    cone(g, 0.3, 0.62, t("#e8641f"), [0, -0.2, 0.72], [98, 0, 0], 6);
    nose(g, t(DARK), -0.24, 1.02);
    eyes(g, out, { y: 0.12, z: 0.62 });
    return [PURPLE, "#e8641f"];
  },
  function panda(g, t, out) {
    block(g, 0.8, 0.66, 1.1, 0.82, t(CREAM), 0, 0, 10);
    two((s) => round(g, 0.27, t(DARK), s * 0.66, 0.56, 0));
    two((s) => box(g, [0.6, 0.64, 0.08], t(DARK), [s * 0.35, 0.03, 0.63], [0, 0, s * 24], 0.03));
    box(g, [0.5, 0.3, 0.24], t(CREAM), [0, -0.34, 0.68], [0, 0, 0], 0.08);
    nose(g, t(DARK), -0.24, 0.82);
    eyes(g, out, { y: 0.08, z: 0.7, x: 0.32 });
    return [RED, CREAM];
  },
  function cat(g, t, out) {
    const fur = "#f0a03c";
    block(g, 0.74, 0.6, 0.94, 0.82, t(fur));
    spikes(g, t, fur, "#e8837a", 0.46, 0.68, 0.28, 0.5);
    for (const x of [-0.2, 0, 0.2]) box(g, [0.09, 0.24, 0.06], t("#a8541c"), [x, 0.38, 0.66 - Math.abs(x) * 0.3]);
    two((s) => box(g, [0.26, 0.2, 0.16], t(CREAM), [s * 0.12, -0.3, 0.6], [0, 0, 0], 0.05));
    nose(g, t("#d8525c"), -0.2, 0.7, 0.15);
    eyes(g, out, { y: 0.06, z: 0.64, colour: "#3f7a2c" });
    return [GOLD, fur];
  },
  function bear(g, t, out) {
    const fur = "#8f562f";
    block(g, 0.78, 0.68, 1.02, 0.84, t(fur), 0, 0, 10);
    two((s) => round(g, 0.26, t(fur), s * 0.58, 0.58, 0));
    two((s) => round(g, 0.15, t("#d9a66c"), s * 0.58, 0.58, 0.1, 0.06));
    box(g, [0.56, 0.38, 0.3], t("#d9a66c"), [0, -0.28, 0.66], [0, 0, 0], 0.08);
    nose(g, t(DARK), -0.16, 0.82, 0.24);
    eyes(g, out, { y: 0.14, z: 0.68 });
    return [PURPLE, fur];
  },
  function rabbit(g, t, out) {
    const fur = "#f0b3a4";
    block(g, 0.66, 0.56, 0.9, 0.84, t(fur), -0.1);
    two((s) => box(g, [0.3, 0.98, 0.18], t(fur), [s * 0.28, 0.78, 0], [0, 0, s * -8], 0.06));
    two((s) => box(g, [0.15, 0.7, 0.06], t("#d86a62"), [s * 0.285, 0.78, 0.1], [0, 0, s * -8]));
    box(g, [0.5, 0.28, 0.2], t(CREAM), [0, -0.32, 0.56], [0, 0, 0], 0.06);
    nose(g, t("#d86a62"), -0.2, 0.67, 0.17);
    box(g, [0.2, 0.18, 0.05], out ? "#8d8279" : glow("#ffffff"), [0, -0.52, 0.62]);
    eyes(g, out, { y: 0.06, z: 0.56 });
    return [ORANGE, fur];
  },
  function dog(g, t, out) {
    block(g, 0.66, 0.56, 0.96, 0.86, t("#d99a4e"), 0.04);
    two((s) => box(g, [0.2, 0.84, 0.46], t("#7d4722"), [s * 0.76, 0.08, 0], [0, 0, s * 10], 0.06));
    box(g, [0.18, 0.5, 0.06], t(CREAM), [0, 0.34, 0.6]);
    box(g, [0.58, 0.42, 0.4], t(CREAM), [0, -0.28, 0.66], [0, 0, 0], 0.08);
    nose(g, t(DARK), -0.14, 0.88, 0.26);
    box(g, [0.18, 0.2, 0.05], t("#e8837a"), [0.06, -0.5, 0.86]);
    eyes(g, out, { y: 0.18, z: 0.62 });
    return [GOLD, "#d99a4e"];
  },
  function tiger(g, t, out) {
    block(g, 0.78, 0.66, 0.98, 0.82, t("#f5842a"), 0, 0, 10);
    two((s) => round(g, 0.22, t("#f5842a"), s * 0.58, 0.56, 0));
    two((s) => round(g, 0.12, t(CREAM), s * 0.58, 0.56, 0.1, 0.06));
    for (const [y, w] of [
      [0.42, 0.46],
      [0.29, 0.28],
    ])
      box(g, [w, 0.08, 0.06], t(DARK), [0, y, 0.64]);
    two((s) => {
      for (const y of [-0.12, -0.3]) box(g, [0.24, 0.08, 0.3], t(DARK), [s * 0.64, y, 0.36], [0, s * 40, s * 10]);
    });
    box(g, [0.56, 0.32, 0.24], t(CREAM), [0, -0.3, 0.64], [0, 0, 0], 0.07);
    nose(g, t("#d8525c"), -0.2, 0.78, 0.2);
    eyes(g, out, { y: 0.06, z: 0.68 });
    return [RED, "#f5842a"];
  },
  function deer(g, t, out) {
    const [fur, horn] = ["#b06a35", "#8a6038"];
    block(g, 0.56, 0.42, 0.72, 0.9, t(fur), 0.08);
    block(g, 0.34, 0.27, 0.6, 1, t("#e9cfa4"), -0.3, 0.45);
    nose(g, t(DARK), -0.16, 0.82, 0.28);
    two((s) => {
      box(g, [0.5, 0.2, 0.1], t(fur), [s * 0.7, 0.24, 0], [0, 0, s * 14]);
      box(g, [0.1, 0.62, 0.1], t(horn), [s * 0.34, 0.68, 0], [0, 0, s * -20]);
      box(g, [0.1, 0.36, 0.1], t(horn), [s * 0.56, 0.84, 0], [0, 0, s * -60]);
      box(g, [0.1, 0.3, 0.1], t(horn), [s * 0.3, 1.0, 0], [0, 0, s * 16]);
    });
    eyes(g, out, { y: 0.14, z: 0.56, x: 0.27 });
    return [PURPLE, fur];
  },
  function monkey(g, t, out) {
    const [fur, skin] = ["#6b3f2a", "#f0bd8c"];
    block(g, 0.68, 0.6, 1.0, 0.84, t(fur), 0.06, 0, 10);
    two((s) => round(g, 0.27, t(fur), s * 0.76, 0.06, 0));
    two((s) => round(g, 0.16, t(skin), s * 0.78, 0.06, 0.1, 0.06));
    box(g, [0.96, 0.44, 0.1], t(skin), [0, 0.12, 0.54], [0, 0, 0], 0.04);
    box(g, [0.74, 0.44, 0.34], t(skin), [0, -0.3, 0.56], [0, 0, 0], 0.1);
    two((s) => box(g, [0.06, 0.06, 0.04], t(DARK), [s * 0.07, -0.18, 0.74]));
    box(g, [0.4, 0.06, 0.04], t(DARK), [0, -0.36, 0.74]);
    eyes(g, out, { y: 0.14, z: 0.62 });
    return [ORANGE, fur];
  },
  function raccoon(g, t, out) {
    const fur = "#a7a3ad";
    block(g, 0.78, 0.5, 0.94, 0.82, t(fur));
    spikes(g, t, fur, CREAM, 0.5, 0.62, 0.27, 0.42);
    box(g, [1.26, 0.36, 0.14], t(DARK), [0, 0.06, 0.55], [0, 0, 0], 0.04);
    two((s) => box(g, [0.5, 0.1, 0.1], t(CREAM), [s * 0.34, 0.3, 0.56], [0, 0, s * -10]));
    cone(g, 0.3, 0.5, t(CREAM), [0, -0.24, 0.66], [98, 0, 0], 6);
    nose(g, t(DARK), -0.26, 0.9, 0.2);
    eyes(g, out, { y: 0.06, z: 0.66 });
    return [ORANGE, fur];
  },
  function koala(g, t, out) {
    const fur = "#9aa0b4";
    block(g, 0.68, 0.6, 0.98, 0.84, t(fur), 0, 0, 10);
    two((s) => round(g, 0.38, t(fur), s * 0.78, 0.34, 0));
    two((s) => round(g, 0.22, t("#f0c4bd"), s * 0.8, 0.34, 0.1, 0.06));
    box(g, [0.24, 0.46, 0.2], t(DARK), [0, -0.14, 0.64], [-6, 0, 0], 0.06);
    eyes(g, out, { y: 0.14, z: 0.62, x: 0.32 });
    return [GOLD, fur];
  },
];
export const COUNT = CREW.length;

/** Sizes and places a finished head so all of it, ears and antlers too, is inside the glass and above the collar. */
function fit(head, name) {
  const points = [];
  head.updateWorldMatrix(true, true);
  const back = head.matrixWorld.clone().invert();
  head.traverse((o) => {
    const at = o.geometry?.attributes.position;
    const move = back.clone().multiply(o.matrixWorld);
    for (let i = 0; i < (at?.count ?? 0); i++)
      points.push(new THREE.Vector3().fromBufferAttribute(at, i).applyMatrix4(move));
  });
  // the middle of the smallest ball round it: keep stepping towards whatever is farthest
  const c = new THREE.Vector3();
  const farthest = () => points.reduce((a, b) => (b.distanceToSquared(c) > a.distanceToSquared(c) ? b : a));
  for (let k = 1; k < 2000; k++) c.addScaledVector(farthest().clone().sub(c), 1 / (k + 1));
  const r = farthest().distanceTo(c);
  const lowest = Math.min(...points.map((p) => p.y));
  const glass = new THREE.Vector3(0, MIDDLE, 0);
  const at = new THREE.Vector3();
  const clear = (k, y) =>
    lowest * k + y > FLOOR &&
    points.every((p) => at.set((p.x - c.x) * k, p.y * k + y, (p.z - c.z) * k).distanceTo(glass) < GLASS * 0.95);
  // as big as the glass allows, but a little smaller if that lets the chin come down to the collar
  const inside = GLASS * 0.94;
  let k = Math.min(1.3, inside / r, (inside + MIDDLE - FLOOR) / (r + c.y - lowest));
  let y;
  for (const least = k * 0.92; ; k *= 0.98) {
    y = MIDDLE - c.y * k + 0.4;
    while (!clear(k, y) && y > -2) y -= 0.01;
    while (clear(k, y - 0.01)) y -= 0.01;
    if (lowest * k + y < FLOOR + 0.1 || k < least) break;
  }
  head.scale.setScalar(k);
  head.position.set(-c.x * k, y, -c.z * k);
  for (const p of points) {
    p.multiplyScalar(k).add(head.position);
    if (p.distanceTo(new THREE.Vector3(0, MIDDLE, 0)) > GLASS * 0.96 || p.y < FLOOR - 0.01)
      throw new Error(`${name} pokes out of the helmet`);
  }
}

export function stowaway(root, i, out) {
  const t = (c) => (out ? shade(c, 0.52, 0, 0.3) : c);
  const g = group(root, [0, 0, 0], [0, -16, 0]);
  const head = group(g);
  const [suit, fur] = CREW[i](head, t, out);
  fit(head, CREW[i].name);

  // from the collar to the back of the head, wherever `fit` has put it
  const collar = new THREE.Vector3(0, -0.75, -0.15);
  const up = head.position
    .clone()
    .setZ(head.position.z - 0.25)
    .sub(collar);
  const neck = cyl(
    g,
    0.27,
    0.4,
    up.length(),
    t(shade(fur, 0.8)),
    collar.addScaledVector(up, 0.5).toArray(),
    [0, 0, 0],
    8,
  );
  neck.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up.normalize());
  lathe(
    g,
    [
      [1.06, -1.46],
      [1.0, -1.04],
      [0.82, -0.76],
    ],
    t(suit),
    [0, 0, 0],
    10,
  );
  cyl(g, 0.84, 0.88, 0.16, t(METAL), [0, -0.7, 0], [0, 0, 0], 12);
  box(g, [0.36, 0.2, 0.06], t(CREAM), [0.3, -1.14, 0.99], [-14, 18, 0]);

  // the glass: dusky behind the head, clear before it, with one broad shine
  const open = Math.PI - Math.acos((MIDDLE + 0.64) / GLASS);
  const inside = glow(t("#5e4854"));
  inside.side = THREE.BackSide;
  add(g, new THREE.SphereGeometry(GLASS, 14, 9, 0, Math.PI * 2, 0, open), inside, [0, MIDDLE, 0]);
  const shine = glow("#ffffff", out ? 0.15 : 0.3);
  shine.side = THREE.FrontSide;
  const strip = new THREE.SphereGeometry(GLASS * 1.005, 14, 9, Math.PI * 0.3, Math.PI / 7, Math.PI / 3, Math.PI / 3);
  add(g, strip, shine, [0, MIDDLE, 0]);
}
