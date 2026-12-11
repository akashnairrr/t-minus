// Pixel-art rocket, drawn procedurally with dithered cylinder shading.
import type { PartId } from "@/lib/parts";

const SPRITE_W = 100;
const SPRITE_H = 170;
export const CX = 50; // centre line inside the sprite
export const BASE = 165; // y where the nozzles meet the pad
export const SEP_Y = BASE - 84; // where the upper stage separates

type Pal = string[];
const HULL: Pal = ["#2c313b", "#5b6270", "#959cab", "#cdd2da", "#f1f3f6"];
const TANK: Pal = ["#3a160a", "#6f2a10", "#a94b18", "#da7428", "#f5a457"];
const METAL: Pal = ["#121419", "#23272f", "#3d434d", "#626a76", "#959dab"];
const RED: Pal = ["#2f0808", "#601313", "#9c221c", "#d23f33", "#ef7466"];
const GOLD: Pal = ["#3a2805", "#74500f", "#b3821c", "#dfb13b", "#f6da78"];
const SOLAR: Pal = ["#081631", "#112b62", "#1b4a9e", "#3474d8", "#7fb1ff"];

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** A horizontal run of pixels belonging to one part. */
interface Span {
  y: number;
  xl: number;
  xr: number;
  pal: Pal;
  /** Cylinder shading around this centre/half-width; otherwise flat shade. */
  cyl?: { cx: number; w: number };
  flat?: number;
}

function cylRows(y0: number, y1: number, w: (y: number) => number, pal: Pal, cx = CX): Span[] {
  const out: Span[] = [];
  for (let y = y0; y <= y1; y++) {
    const hw = w(y);
    if (hw < 0.5) continue;
    const r = Math.round(hw);
    out.push({ y, xl: cx - r, xr: cx + r - 1, pal, cyl: { cx, w: Math.max(r, 1) } });
  }
  return out;
}

function partSpans(id: PartId): Span[] {
  const b = BASE;
  switch (id) {
    case "booster": {
      const s: Span[] = [];
      // engine skirt
      s.push(...cylRows(b - 24, b - 15, (y) => 13 - Math.max(0, y - (b - 18)) * 0.6, METAL));
      // main bell
      s.push(...cylRows(b - 14, b - 1, (y) => 3 + (y - (b - 14)) * 0.42, METAL));
      // side bells
      for (const dx of [-9, 9]) {
        s.push(...cylRows(b - 13, b - 4, (y) => 1.5 + (y - (b - 13)) * 0.28, METAL, CX + dx));
      }
      return s;
    }
    case "fuel":
      return cylRows(b - 84, b - 25, () => 13, TANK);
    case "fins": {
      const s: Span[] = [];
      for (let y = b - 46; y <= b - 12; y++) {
        const ext = Math.min(10, Math.round(((y - (b - 46)) / 24) * 10));
        if (ext <= 0) continue;
        s.push({ y, xl: CX - 13 - ext, xr: CX - 14, pal: RED, flat: 3 });
        s.push({ y, xl: CX + 13, xr: CX + 12 + ext, pal: RED, flat: 1 });
      }
      return s;
    }
    case "power": {
      const s: Span[] = cylRows(b - 98, b - 85, () => 11, METAL);
      for (let y = b - 97; y <= b - 87; y++) {
        s.push({ y, xl: CX - 33, xr: CX - 14, pal: SOLAR, flat: 3 });
        s.push({ y, xl: CX + 13, xr: CX + 32, pal: SOLAR, flat: 2 });
      }
      // struts
      s.push({ y: b - 92, xl: CX - 13, xr: CX - 12, pal: METAL, flat: 3 });
      s.push({ y: b - 92, xl: CX + 11, xr: CX + 12, pal: METAL, flat: 2 });
      return s;
    }
    case "life":
      return cylRows(b - 124, b - 99, (y) => (y < b - 120 ? 11 : 12), HULL);
    case "nav": {
      const s: Span[] = cylRows(b - 131, b - 125, () => 11, GOLD);
      // antenna mast and dish
      s.push({ y: b - 128, xl: CX + 11, xr: CX + 15, pal: METAL, flat: 3 });
      for (let y = b - 133; y <= b - 123; y++) {
        const d = Math.abs(y - (b - 128));
        s.push({ y, xl: CX + 16 + Math.floor(d / 2), xr: CX + 17 + Math.floor(d / 2), pal: HULL, flat: d < 2 ? 4 : 3 });
      }
      return s;
    }
    case "nose": {
      const top = b - 162;
      return cylRows(top, b - 132, (y) => 11 * Math.pow((y - top + 1) / 31, 0.62), HULL).map((r) =>
        r.y < top + 7 ? { ...r, pal: RED } : r,
      );
    }
  }
}

const ALL_PARTS: PartId[] = ["booster", "fuel", "fins", "power", "life", "nav", "nose"];
export const LOWER: PartId[] = ["booster", "fuel", "fins"];
export const UPPER: PartId[] = ["power", "life", "nav", "nose"];

function shade(span: Span, x: number, y: number): string {
  let level: number;
  if (span.cyl) {
    const u = (x + 0.5 - span.cyl.cx) / span.cyl.w; // -1..1
    const light = 1 - Math.pow(u + 0.38, 2) * 0.9; // lit from the left
    level = Math.max(0, Math.min(1, light)) * (span.pal.length - 1);
  } else {
    level = span.flat ?? 2;
  }
  const base = Math.floor(level);
  const frac = level - base;
  const idx = frac * 16 > BAYER[y & 3][x & 3] ? base + 1 : base;
  return span.pal[Math.max(0, Math.min(span.pal.length - 1, idx))];
}

function px(g: CanvasRenderingContext2D, x: number, y: number, c: string) {
  g.fillStyle = c;
  g.fillRect(x, y, 1, 1);
}

function details(g: CanvasRenderingContext2D, id: PartId, windowLit: boolean) {
  const b = BASE;
  switch (id) {
    case "fuel":
      // black roll-pattern bands, like early test rockets
      for (const y0 of [b - 80, b - 50]) {
        for (let y = y0; y < y0 + 3; y++)
          for (let x = CX - 13; x < CX + 13; x++) if (x < CX) px(g, x, y, y % 2 ? "#1a1a1f" : "#26262d");
      }
      for (let x = CX - 13; x < CX + 13; x++) px(g, x, b - 25, "#2a1208");
      break;
    case "power":
      // panel cell grid
      for (let y = b - 97; y <= b - 87; y++)
        for (const [xl, xr] of [
          [CX - 33, CX - 14],
          [CX + 13, CX + 32],
        ])
          for (let x = xl; x <= xr; x++) if ((x - xl) % 5 === 4 || (y - (b - 97)) % 5 === 4) px(g, x, y, "#0a1530");
      break;
    case "life": {
      // porthole
      const wx = CX - 3,
        wy = b - 112;
      for (let y = -4; y <= 4; y++)
        for (let x = -4; x <= 4; x++) {
          const d = Math.hypot(x, y);
          if (d <= 4.2)
            px(
              g,
              wx + x,
              wy + y,
              d > 3.2
                ? "#3d434d"
                : windowLit
                  ? x + y < -1
                    ? "#fff3b0"
                    : "#f5c542"
                  : x + y < -2
                    ? "#4b6a9b"
                    : "#1c2a44",
            );
        }
      // hatch seam and stripe
      for (let y = b - 120; y <= b - 103; y++) px(g, CX + 6, y, "#5b6270");
      for (let x = CX - 12; x < CX + 12; x++) px(g, x, b - 101, "#9c221c");
      break;
    }
    case "nav":
      px(g, CX + 18, b - 135, "#ff3b3b");
      for (let x = CX - 11; x < CX + 11; x += 3) px(g, x, b - 128, "#74500f");
      break;
  }
}

// Stacked parts from the bottom up, with their heights. When a middle part is
// missing, everything above it drops down so the rocket has no gap.
const STACK: [PartId, number][] = [
  ["booster", 24],
  ["fuel", 60],
  ["power", 14],
  ["life", 26],
  ["nav", 7],
  ["nose", 31],
];

/** How far each part moves down when the parts in `collapsed` are taken out of the stack. */
export function stackOffsets(collapsed: ReadonlySet<PartId>): Record<PartId, number> {
  const off = {} as Record<PartId, number>;
  let drop = 0;
  STACK.forEach(([id, h], i) => {
    off[id] = drop;
    // the bottom (booster) and the top (nose) never leave a gap between parts
    const middle = i > 0 && i < STACK.length - 1;
    if (middle && collapsed.has(id)) drop += h;
  });
  off.fins = off.fuel; // fins hang on the fuel tank's lower end
  return off;
}

// ---------- part quality looks ----------
// 1 duct-taped: grimy, rusty, patched with tape. 2 flight-ready: the standard look.
// 3 starship-grade: polished, gold trim, glowing running lights.
export type Quality = 1 | 2 | 3;

function hex(c: string): [number, number, number] {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mixHex(a: string, b: string, t: number): string {
  const [r1, g1, b1] = hex(a);
  const [r2, g2, b2] = hex(b);
  const f = (x: number, y: number) => Math.round(x + (y - x) * t);
  return `#${((1 << 24) | (f(r1, r2) << 16) | (f(g1, g2) << 8) | f(b1, b2)).toString(16).slice(1)}`;
}
const palCache = new Map<string, Pal>();
function palFor(pal: Pal, q: Quality): Pal {
  if (q === 2) return pal;
  const key = `${q}:${pal.join()}`;
  let out = palCache.get(key);
  if (!out) {
    out =
      q === 1
        ? pal.map((c, i) => mixHex(mixHex(c, "#6b5a48", 0.45), "#000000", 0.15 + (pal.length - i) * 0.02))
        : pal.map((c, i) =>
            i === pal.length - 1 ? mixHex(c, "#ffffff", 0.3) : i === 0 ? mixHex(c, "#000000", 0.2) : c,
          );
    palCache.set(key, out);
  }
  return out;
}

/** A cheap fixed hash for scattering grime. */
const hash = (x: number, y: number) => ((x * 73856093) ^ (y * 19349663)) >>> 0;

/** Pixels of a part, before any stacking offset. */
function partMask(id: PartId): Set<string> {
  const m = new Set<string>();
  for (const s of partSpans(id)) for (let x = s.xl; x <= s.xr; x++) m.add(`${x},${s.y}`);
  return m;
}

function qualityOverlay(g: CanvasRenderingContext2D, id: PartId, q: Quality) {
  if (q === 2) return;
  const mask = partMask(id);
  const pts = [...mask].map((k) => k.split(",").map(Number) as [number, number]);
  const ys = pts.map((p) => p[1]);
  const top = Math.min(...ys);
  const bot = Math.max(...ys);
  const body = (x: number) => Math.abs(x + 0.5 - CX) <= 13; // the round hull, not panels or fins
  const on = (x: number, y: number) => mask.has(`${x},${y}`);

  if (q === 1) {
    // rust and grime specks
    for (const [x, y] of pts) {
      const h = hash(x, y) % 29;
      if (h === 0) px(g, x, y, "#4a2a14");
      else if (h === 1) px(g, x, y, "#7a4a22");
    }
    // tape: a diagonal strip on tall parts, a short band on thin ones
    const tape = (x: number, y: number, edge: boolean) => on(x, y) && px(g, x, y, edge ? "#c9ced3" : "#8e959c");
    if (bot - top >= 10) {
      const y0 = top + Math.round((bot - top) * 0.3);
      for (let i = -9; i <= 9; i++) for (let w = 0; w < 3; w++) tape(CX - 4 + i, y0 + i + w, w === 0);
      const y1 = top + Math.round((bot - top) * 0.7);
      for (let i = -5; i <= 5; i++) for (let w = 0; w < 3; w++) tape(CX + 3 + i, y1 - i + w, w === 0);
    } else {
      for (let x = CX - 6; x <= CX + 4; x++)
        for (let y = top + 1; y <= Math.min(bot, top + 3); y++) tape(x, y, y === top + 1);
    }
    // off-body parts (fins, solar panels) get a strip of tape across their middle
    for (const [x, y] of pts) if (!body(x) && (y - top) % 9 === 4) tape(x, y, false);
    return;
  }

  // starship-grade: gold trim on the hull's top and bottom rows
  for (const [x, y] of pts) {
    if (!body(x)) continue;
    if (y === top + 1 || y === bot - 1) px(g, x, y, x < CX ? "#f6da78" : "#dfb13b");
    if (y === top + 2 || y === bot - 2) px(g, x, y, "#b3821c");
  }
  // polished highlight down the lit side
  for (let y = top + 3; y <= bot - 3; y++) if (on(CX - 7, y) && y % 2 === 0) px(g, CX - 7, y, "#ffffff");
  // glowing running lights
  for (let y = top + 5; y <= bot - 4; y += 7) if (on(CX + 8, y)) px(g, CX + 8, y, "#7df9ff");
  // gold leading edges on fins and panels
  for (const [x, y] of pts) if (!body(x) && (!on(x, y - 1) || !on(x - 1, y) || !on(x + 1, y))) px(g, x, y, "#f6da78");
}

/** Renders the solid rocket (only the given parts) into a sprite canvas. */
export function renderRocket(
  parts: Partial<Record<PartId, boolean>>,
  opts: {
    windowLit?: boolean;
    only?: PartId[];
    offsets?: Record<PartId, number>;
    quality?: Partial<Record<PartId, Quality>>;
  } = {},
): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = SPRITE_W;
  c.height = SPRITE_H;
  const g = c.getContext("2d")!;
  const ids = ALL_PARTS.filter((id) => parts[id] && (!opts.only || opts.only.includes(id)));
  // fins behind body, so draw them first
  const order: PartId[] = ["fins", "booster", "fuel", "power", "life", "nav", "nose"];
  for (const id of order) {
    if (!ids.includes(id)) continue;
    g.setTransform(1, 0, 0, 1, 0, opts.offsets?.[id] ?? 0);
    const q = opts.quality?.[id] ?? 2;
    for (const s of partSpans(id)) {
      const sp = { ...s, pal: palFor(s.pal, q) };
      for (let x = s.xl; x <= s.xr; x++) px(g, x, s.y, shade(sp, x, s.y));
    }
    details(g, id, opts.windowLit ?? true);
    qualityOverlay(g, id, q);
  }
  return c;
}

/** Pixel outline of a part, for the blueprint ghost of parts not yet built. */
export function partOutline(id: PartId, dy = 0): [number, number][] {
  const set = new Set<string>();
  for (const s of partSpans(id)) for (let x = s.xl; x <= s.xr; x++) set.add(`${x},${s.y + dy}`);
  const out: [number, number][] = [];
  for (const k of set) {
    const [x, y] = k.split(",").map(Number);
    if (
      !set.has(`${x - 1},${y}`) ||
      !set.has(`${x + 1},${y}`) ||
      !set.has(`${x},${y - 1}`) ||
      !set.has(`${x},${y + 1}`)
    )
      out.push([x, y]);
  }
  return out;
}
