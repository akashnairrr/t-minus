// The party's launch deck and the dying sky behind it, drawn with the daily game's own scenery.
import { drawPiece } from "@/lib/scene/backdrop";
import { blend, LAND, SKY, SUN_FACE, SUN_HALO } from "@/lib/scene/palette";
import type { Spot, StageLayout } from "@/lib/party/stage";

// It is a still picture, redrawn only when something changes, so a phone isn't kept busy all match.

/** Pixels per model unit of the scenery, before the scene's own scale. */
const K = 21;

export interface Scenery {
  layout: StageLayout;
  /** 0 calm to 1: how far the sky has caught fire. */
  heat: number;
  /** Which seat holds the fuel cell, or -1. */
  holder: number;
  /** Where the fuel cell stands, for the light that runs from it to its holder. */
  cell: Spot;
}

const STARS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => {
    const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  return { x: r(1), y: r(2), size: r(3) };
});

export function drawScenery(
  g: CanvasRenderingContext2D,
  width: number,
  height: number,
  { layout, heat, holder, cell }: Scenery,
) {
  const { horizon } = layout;
  const span = horizon / SKY[SKY.length - 1][0];
  const [first, last] = [SKY[0][0], SKY[SKY.length - 1][0]];
  const sky = g.createLinearGradient(0, first * span, 0, last * span);
  for (const [at, calm, doom] of SKY) sky.addColorStop((at - first) / (last - first), blend(calm, doom, heat));
  g.fillStyle = sky;
  g.fillRect(0, 0, width, height);

  g.fillStyle = "#fff4e0";
  for (const s of STARS) {
    g.globalAlpha = 0.2 + 0.6 * s.size;
    g.beginPath();
    g.arc(s.x * width, s.y * horizon * 0.55, 0.4 + s.size, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;

  // the scenery, in the daily scene's units with the horizon at zero
  const scale = Math.max(width / 230, height / 330);
  const half = width / 2 / scale;
  const up = horizon / scale;
  g.save();
  g.translate(width / 2, horizon);
  g.scale(scale, scale);
  drawPiece(g, "moon", -half * 0.66, -up * 0.8, K * 0.85);
  const halo = g.createRadialGradient(0, -26, 4, 0, -26, 120);
  halo.addColorStop(0, `rgba(${heat > 0.6 ? SUN_HALO.doom : SUN_HALO.calm}, 0.85)`);
  halo.addColorStop(1, `rgba(${SUN_HALO.calm}, 0)`);
  g.fillStyle = halo;
  g.fillRect(-half, -150, half * 2, 180);
  const sun = g.createLinearGradient(0, -58, 0, 10);
  SUN_FACE.forEach((colour, i) => sun.addColorStop(i / (SUN_FACE.length - 1), colour));
  g.fillStyle = sun;
  g.beginPath();
  g.arc(half * 0.18, -24, 34, 0, Math.PI * 2);
  g.fill();
  drawPiece(g, "cloud-1", -half * 0.45, -up * 0.5, K * 0.6);
  drawPiece(g, "cloud-2", half * 0.62, -up * 0.66, K * 0.5);
  drawPiece(g, "cloud-3", half * 0.1, -up * 0.9, K * 0.45);
  const wide = Math.max(K, half / 11 + 0.5);
  drawPiece(g, "far", 0, 14, wide, K);
  g.fillStyle = LAND.far;
  g.fillRect(-half, -20, half * 2, height);
  drawPiece(g, "near", 0, 20, wide, K);
  g.fillStyle = LAND.near;
  g.fillRect(-half, 0, half * 2, height);
  drawPiece(g, "tower", -half * 0.98 - 52, 2, K * 0.62);
  drawPiece(g, "depot", half * 0.86, -3, K * 0.6);
  g.restore();

  // the ground runs off into shadow, lit by the sky where they meet
  const ground = g.createLinearGradient(0, horizon, 0, height);
  ground.addColorStop(0, "rgba(120, 45, 25, 0.55)");
  ground.addColorStop(0.35, "rgba(30, 16, 14, 0.2)");
  ground.addColorStop(1, "rgba(8, 6, 6, 0.85)");
  g.fillStyle = ground;
  g.fillRect(0, horizon, width, height - horizon);

  drawDeck(g, layout);

  const to = layout.seats[holder];
  if (to) drawLight(g, cell, to, layout.face);

  const pads = layout.winner ? [...layout.seats, layout.winner] : layout.seats;
  pads.forEach((seat, i) => {
    const on = i === holder || seat === layout.winner;
    shape(g, ellipse(seat.x, seat.y, layout.face * 0.46, layout.face * 0.17, 8, 0.5));
    g.fillStyle = on ? "#ffc145" : "#2a2020";
    g.fill();
    g.strokeStyle = on ? "#fff0c0" : "#6a5550";
    g.lineWidth = 1.5;
    g.stroke();
  });
}

/** A light on the deck from the fuel cell to whoever holds it, as wide as their pad where it lands. */
function drawLight(g: CanvasRenderingContext2D, from: Spot, to: Spot, face: number) {
  const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  // square across the beam, so it keeps its width whichever way it runs
  const [ax, ay] = [-(to.y - from.y) / length, (to.x - from.x) / length];
  const [near, far] = [face * 0.16, face * 0.46];
  const light = g.createLinearGradient(from.x, from.y, to.x, to.y);
  light.addColorStop(0, "rgba(255, 193, 69, 0.45)");
  light.addColorStop(1, "rgba(255, 193, 69, 0.9)");
  shape(g, [
    [from.x + ax * near, from.y + ay * near],
    [to.x + ax * far, to.y + ay * far],
    [to.x - ax * far, to.y - ay * far],
    [from.x - ax * near, from.y - ay * near],
  ]);
  g.fillStyle = light;
  g.fill();
}

type Point = [number, number];

const ellipse = (x: number, y: number, rx: number, ry: number, points: number, turn = 0): Point[] =>
  Array.from({ length: points }, (_, i) => {
    const a = ((i + turn) / points) * Math.PI * 2;
    return [x + rx * Math.sin(a), y + ry * Math.cos(a)];
  });

function shape(g: CanvasRenderingContext2D, points: Point[]) {
  g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
}

function fill(g: CanvasRenderingContext2D, points: Point[], colour: string) {
  shape(g, points);
  g.fillStyle = colour;
  g.fill();
}

/** A low-poly round deck with a striped edge, like the launch pad's. */
function drawDeck(g: CanvasRenderingContext2D, { deck: { x, y, rx, ry } }: StageLayout) {
  const SIDES = 18;
  const thick = rx * 0.09;
  g.fillStyle = "rgba(0, 0, 0, 0.45)";
  g.beginPath();
  g.ellipse(x, y + thick + 8, rx * 1.05, ry * 1.07, 0, 0, Math.PI * 2);
  g.fill();
  const top = ellipse(x, y, rx, ry, SIDES);
  const base = ellipse(x, y + thick, rx, ry, SIDES);
  for (let i = 0; i < SIDES; i++) {
    const j = (i + 1) % SIDES;
    const lit = 0.5 - 0.5 * Math.sin(((i + 0.5) / SIDES) * Math.PI * 2);
    fill(g, [top[i], top[j], base[j], base[i]], `rgb(${40 + lit * 55}, ${30 + lit * 40}, ${30 + lit * 36})`);
  }
  for (let i = 0; i < SIDES; i++) fill(g, [top[i], top[(i + 1) % SIDES], [x, y]], i % 2 ? "#4a3b3a" : "#514240");
  const outer = ellipse(x, y, rx, ry, SIDES * 2);
  const inner = ellipse(x, y, rx * 0.93, ry * 0.93, SIDES * 2);
  for (let i = 0; i < SIDES * 2; i++) {
    const j = (i + 1) % (SIDES * 2);
    fill(g, [outer[i], outer[j], inner[j], inner[i]], i % 2 ? "#ffc145" : "#1c1413");
  }
  shape(g, ellipse(x, y, rx * 0.5, ry * 0.5, SIDES));
  g.strokeStyle = "rgba(255, 140, 80, 0.3)";
  g.lineWidth = 2;
  g.stroke();
}
