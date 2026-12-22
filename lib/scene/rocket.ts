/// <reference types="next/image-types/global" />
// The rocket: 3D renders of its seven parts (art/rocket), stacked layer by layer on a canvas.
import type { PartId } from "@/lib/parts";
import sheet from "./rocket.webp";
import { TO_BUILD } from "./palette";
import { FRAMES, UNIT } from "./rocketAtlas";

/** A part's grade: 1 duct-taped, 2 flight-ready, 3 starship-grade. */
export type Grade = 1 | 2 | 3;

export const LOWER: PartId[] = ["booster", "fuel", "fins"];
export const UPPER: PartId[] = ["power", "life", "nav", "nose"];
export const ALL_PARTS: PartId[] = [...LOWER, ...UPPER];

/** Height above the pad, in model units, where the upper stage separates. */
export const SEP = 4;

// Back to front. The fins wrap around the hull, so they are split into a back and a front pair.
const LAYERS: [string, PartId][] = [
  ["fins-back", "fins"],
  ["booster", "booster"],
  ["fuel", "fuel"],
  ["fins-front", "fins"],
  ["power", "power"],
  ["life", "life"],
  ["nav", "nav"],
  ["nose", "nose"],
];

// The hull from the pad up, with each part's height in model units.
const STACK: [PartId, number][] = [
  ["booster", 0.85],
  ["fuel", 3.15],
  ["power", 0.45],
  ["life", 1.5],
  ["nav", 0.35],
  ["nose", 2.4],
];

/** How far each part moves down, in model units, when the parts in `collapsed` are taken out of the stack. */
export function stackOffsets(collapsed: ReadonlySet<PartId>): Record<PartId, number> {
  const off = {} as Record<PartId, number>;
  let drop = 0;
  STACK.forEach(([id, h], i) => {
    off[id] = drop;
    // a missing nose leaves no gap; anything else lets the parts above it settle, down to the pad
    if (i < STACK.length - 1 && collapsed.has(id)) drop += h;
  });
  off.fins = Math.min(off.fuel, 0.2); // fins hang on the hull's lower end, clear of the pad
  return off;
}

let image: HTMLImageElement | null = null;
/** The sheet with every part, once it has loaded. */
function loaded(): HTMLImageElement | null {
  if (!image) {
    image = new Image();
    image.src = sheet.src;
  }
  return image.complete && image.naturalWidth > 0 ? image : null;
}

export function rocketReady(): boolean {
  return loaded() !== null;
}

/** Draws one frame of the sheet with the rocket's base at the origin; `k` is pixels per model unit. */
function drawFrame(g: CanvasRenderingContext2D, name: string, k: number, drop: number) {
  const img = loaded();
  const f = FRAMES[name];
  if (!img || !f) return;
  const [sx, sy, w, h, dx, dy] = f;
  const s = k / UNIT;
  g.drawImage(img, sx, sy, w, h, dx * s, dy * s + drop * k, w * s, h * s);
}

export interface Sprite {
  canvas: HTMLCanvasElement;
  /** Where the rocket's base (centre line, pad level) sits in the canvas. */
  x: number;
  y: number;
}

// Room for the whole rocket with its glow, in model units.
const BOX = { half: 3.4, up: 9.4, down: 0.6 };

function newSprite(k: number): [Sprite, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(BOX.half * 2 * k);
  canvas.height = Math.ceil((BOX.up + BOX.down) * k);
  const g = canvas.getContext("2d")!;
  g.imageSmoothingQuality = "high";
  const x = canvas.width / 2;
  const y = BOX.up * k;
  g.translate(x, y);
  return [{ canvas, x, y }, g];
}

/** Stacks the given parts into one image, `k` pixels per model unit. */
export function renderRocket(
  parts: Partial<Record<PartId, boolean>>,
  k: number,
  opts: {
    only?: PartId[];
    offsets: Record<PartId, number>;
    grades: Partial<Record<PartId, Grade>>;
    /** False once the ship has lost power: everything goes dim. */
    lit?: boolean;
    /** Colour laid over the ship instead when it runs on emergency lights. */
    shade?: string;
  },
): Sprite {
  const [sprite, g] = newSprite(k);
  const layers = LAYERS.filter(([, id]) => parts[id] && (!opts.only || opts.only.includes(id)));
  // Outlines first, so the dark line only shows around the whole rocket.
  for (const suffix of ["-under", ""])
    for (const [name, id] of layers) drawFrame(g, `${name}-${opts.grades[id] ?? 2}${suffix}`, k, opts.offsets[id]);
  if (opts.lit === false || opts.shade) {
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = opts.shade ?? "rgba(20, 6, 24, 0.5)";
    g.fillRect(-sprite.x, -sprite.y, sprite.canvas.width, sprite.canvas.height);
  }
  return sprite;
}

/** Cuts an image of one part down to the box around it, with `room` around it, so a tumbling part stays cheap to draw. */
export function trim(s: Sprite, box: { x: number; y: number; w: number; h: number }, k: number, room: number): Sprite {
  const x = Math.max(0, Math.floor(s.x + (box.x - room) * k));
  const y = Math.max(0, Math.floor(s.y + (box.y - room) * k));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.min(s.canvas.width - x, Math.ceil((box.w + room * 2) * k)));
  canvas.height = Math.max(1, Math.min(s.canvas.height - y, Math.ceil((box.h + room * 2) * k)));
  canvas.getContext("2d")!.drawImage(s.canvas, -x, -y);
  return { canvas, x: s.x - x, y: s.y - y };
}

/** The given parts filled with a single colour: the flash when one is attached. */
export function silhouette(
  ids: PartId[],
  grade: Grade,
  k: number,
  offsets: Record<PartId, number>,
  color: string,
): Sprite {
  const [sprite, g] = newSprite(k);
  for (const [name, id] of LAYERS) if (ids.includes(id)) drawFrame(g, `${name}-${grade}`, k, offsets[id]);
  g.globalCompositeOperation = "source-in";
  g.fillStyle = color;
  g.fillRect(-sprite.x, -sprite.y, sprite.canvas.width, sprite.canvas.height);
  return sprite;
}

/** The shape of the parts still to come: dark, with a thin pale edge, so it reads against any sky. */
export function blueprint(ids: PartId[], k: number, offsets: Record<PartId, number>, line: number): Sprite {
  const inside = silhouette(ids, 2, k, offsets, TO_BUILD.fill).canvas;
  const edge = silhouette(ids, 2, k, offsets, TO_BUILD.edge).canvas;
  const [sprite, g] = newSprite(k);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = 0.75;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.drawImage(edge, Math.cos(a) * line, Math.sin(a) * line);
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = "destination-out";
  g.drawImage(inside, 0, 0);
  g.globalCompositeOperation = "destination-over";
  g.globalAlpha = 0.72;
  g.drawImage(inside, 0, 0);
  return sprite;
}

/** The glowing gold outline of the part being built. */
export function drawPartOutline(g: CanvasRenderingContext2D, id: PartId, k: number, drop: number) {
  drawFrame(g, `${id}-ring`, k, drop);
}

/** The box around a part, in model units from the base (y grows downwards). */
export function partBox(id: PartId, drop: number): { x: number; y: number; w: number; h: number } {
  const [, , w, h, dx, dy] = FRAMES[id === "fins" ? "fins-front-2" : `${id}-2`];
  return { x: dx / UNIT, y: dy / UNIT + drop, w: w / UNIT, h: h / UNIT };
}
