// Low-poly toon kit with the rocket's own light and colour steps (art/rocket/rocket.py).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export { THREE };
const LDIR = new THREE.Vector3(-0.6, 0.48, 0.62);

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function shade(h, k = 1, white = 0, sat = 1) {
  let [r, g, b] = rgb(h);
  const m = (r + g + b) / 3;
  [r, g, b] = [r, g, b].map((v) => m + (v - m) * sat);
  return (
    "#" +
    [r, g, b]
      .map((v) =>
        Math.round(Math.max(0, Math.min(255, v * k + (255 - v * k) * white)))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
const vec = (h) => new THREE.Vector3(...rgb(h).map((v) => v / 255));

const cache = new Map();
export function toon(col) {
  if (!cache.has(col))
    cache.set(
      col,
      new THREE.ShaderMaterial({
        uniforms: {
          c0: { value: vec(shade(col, 0.45)) },
          c1: { value: vec(shade(col, 0.7)) },
          c2: { value: vec(col) },
          c3: { value: vec(shade(col, 1, 0.28)) },
          L: { value: LDIR },
        },
        side: THREE.DoubleSide,
        vertexShader: `varying vec3 vP; void main(){ vec4 p = modelMatrix * vec4(position,1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,
        fragmentShader: `uniform vec3 c0,c1,c2,c3,L; varying vec3 vP;
          void main(){ vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); float k = (dot(n, L) + 1.0) / 2.0;
          gl_FragColor = vec4(k < 0.14 ? c0 : k < 0.45 ? c1 : k < 0.8 ? c2 : c3, 1.0); }`,
      }),
    );
  return cache.get(col);
}
export function glow(col, opacity = 1) {
  return new THREE.MeshBasicMaterial({
    color: new THREE.Color().setStyle(col, THREE.LinearSRGBColorSpace),
    side: THREE.DoubleSide,
    transparent: opacity < 1,
    opacity,
    depthWrite: opacity >= 1,
  });
}

const mat = (m) => (typeof m === "string" ? toon(m) : m);
export function add(parent, geo, m, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const o = new THREE.Mesh(geo, mat(m));
  o.position.set(...pos);
  o.rotation.set(...rot.map((d) => (d * Math.PI) / 180));
  o.scale.set(...scale);
  parent.add(o);
  return o;
}
export const group = (parent, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1) => {
  const g = new THREE.Group();
  g.position.set(...pos);
  g.rotation.set(...rot.map((d) => (d * Math.PI) / 180));
  g.scale.setScalar(scale);
  parent.add(g);
  return g;
};

export const box = (p, [w, h, d], m, pos, rot, r = 0) =>
  add(p, r ? new RoundedBoxGeometry(w, h, d, 1, r) : new THREE.BoxGeometry(w, h, d), m, pos, rot);
export const cyl = (p, rt, rb, h, m, pos, rot, seg = 10) =>
  add(p, new THREE.CylinderGeometry(rt, rb, h, seg), m, pos, rot);
export const cone = (p, r, h, m, pos, rot, seg = 10) => add(p, new THREE.ConeGeometry(r, h, seg), m, pos, rot);
export const ball = (p, r, m, pos, scale, ws = 12, hs = 8, rot) =>
  add(p, new THREE.SphereGeometry(r, ws, hs), m, pos, rot, scale);
export const ico = (p, r, m, pos, scale, detail = 1, rot) =>
  add(p, new THREE.IcosahedronGeometry(r, detail), m, pos, rot, scale);
export const torus = (p, R, r, m, pos, rot, seg = 14, tube = 6, arc = Math.PI * 2) =>
  add(p, new THREE.TorusGeometry(R, r, tube, seg, arc), m, pos, rot);
// a dome or band of a sphere: phi goes round (0 = +x... use front()), theta from the top
// a dome or band of a sphere: phi goes round (0 = +x... use front()), theta from the top
export const part = (p, r, m, [phi0, phi, th0, th], pos, scale, ws = 10, hs = 6) =>
  add(p, new THREE.SphereGeometry(r, ws, hs, phi0, phi, th0, th), m, pos, [0, 0, 0], scale);
export const lathe = (p, pts, m, pos, seg = 10, rot) =>
  add(
    p,
    new THREE.LatheGeometry(
      pts.map(([r, y]) => new THREE.Vector2(r, y)),
      seg,
    ),
    m,
    pos,
    rot,
  );

export function shape(p, pts, depth, m, pos, rot, s = 1) {
  const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x * s, y * s)));
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false });
  geo.translate(0, 0, -depth / 2);
  return add(p, geo, m, pos, rot);
}
export const SHAPES = {
  heart: [
    [0, -1],
    [0.95, -0.05],
    [1, 0.45],
    [0.72, 0.85],
    [0.3, 0.82],
    [0, 0.48],
    [-0.3, 0.82],
    [-0.72, 0.85],
    [-1, 0.45],
    [-0.95, -0.05],
  ],
  bolt: [
    [0.15, 1],
    [-0.55, -0.1],
    [-0.05, -0.1],
    [-0.2, -1],
    [0.55, 0.2],
    [0.05, 0.2],
  ],
};

// a repeatable random number, so every run draws the same pictures
export const rnd = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
