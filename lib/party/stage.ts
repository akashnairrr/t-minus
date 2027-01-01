// Where everything stands on the party's launch deck, for a scene of any size.

export interface Spot {
  x: number;
  y: number;
}

export interface StageLayout {
  /** A face's width and height, in pixels. */
  face: number;
  /** The middle of the ring the players stand on, and its half width and half height. */
  ring: { x: number; y: number; rx: number; ry: number };
  /** The deck under them. */
  deck: { x: number; y: number; rx: number; ry: number };
  /** Where the hills meet the ground. */
  horizon: number;
  seats: Spot[];
  /** Where the winner stands once a match is over: at the front, with everyone else behind. */
  winner: Spot | null;
}

/** The holder's face is drawn this much bigger. */
export const HOLDING = 1.12;
/** The hot potato's height beside a face, where there's room. */
const MIDDLE = 0.95;

/** Room above the deck's far side for the head of whoever stands there, in faces. */
const HEADROOM = 1.4;

/** The room a name and its lives take under a face. */
export const TAG_HEIGHT = 38;

const clamp = (v: number, low: number, high: number) => Math.max(low, Math.min(high, v));

/** `count` points the same distance apart round an ellipse, clockwise seen from above, starting at the front. */
function round(count: number, { x, y, rx, ry }: StageLayout["ring"]): Spot[] {
  const STEPS = 720;
  const at = (i: number): Spot => {
    const a = Math.PI + (i / STEPS) * Math.PI * 2;
    return { x: x + rx * Math.sin(a), y: y - ry * Math.cos(a) };
  };
  const along = [0];
  for (let i = 1; i <= STEPS; i++) {
    const [p, q] = [at(i - 1), at(i)];
    along.push(along[i - 1] + Math.hypot(q.x - p.x, q.y - p.y));
  }
  let i = 0;
  return Array.from({ length: count }, (_, k) => {
    const want = (k / count) * along[STEPS];
    while (along[i] < want) i++;
    return at(i);
  });
}

/**
 * Lays out `count` seats. Seat number `front` (the viewer's own) is nearest, and the others follow
 * clockwise from it. A spot is where a player's feet would be: the face sits just above it and the
 * name just below. A 1v1 is a face-off instead: the viewer on the left, the other on the right. In the `finale` the front is the winner's, and `count` others stand round the back.
 */
export function stageLayout(width: number, height: number, count: number, front: number, finale = false): StageLayout {
  const crowded = count > 6;
  const crowd = crowded ? Math.max(0.74, 1 - (count - 6) * 0.065) : 1;
  const widest = Math.round(clamp(Math.min(width * 0.2, height * 0.2), 44, 108) * crowd);
  const rx = clamp((width - 84) / 2, 60, 285);
  // the front seat needs room for its name, and the deck under it for its edge
  const edge = Math.min(width / 2 - 5, rx + widest * 0.72);
  const bottom = height - Math.max(TAG_HEIGHT + 10, widest * 0.34 + edge * 0.09 + 10);
  // faces are a little smaller where that is what keeps the middle open for the hot potato, which
  // only the players at the front and back of a fuller deck can reach
  const face = count > 2 ? Math.max(Math.min(widest, Math.floor(bottom / 4.9)), Math.min(widest, 32)) : widest;
  const deckRx = Math.min(width / 2 - 5, rx + face * 0.72);
  // the deck keeps to the lower part, so the sky shows, but goes as deep as it takes to clear the middle
  const usual = Math.min(rx * (count > 4 ? 0.72 : 0.55), (bottom - height * (count > 6 ? 0.36 : 0.47)) / 2);
  const clear = Math.min(face * (HOLDING * 1.15 + MIDDLE / 2), (bottom - face * HEADROOM) / 2);
  const ry = clamp(Math.max(usual, clear), 24, 200);
  const ring = { x: width / 2, y: bottom - ry, rx, ry };
  const deck = {
    x: ring.x,
    y: ring.y + 4,
    rx: deckRx,
    ry: ry + face * 0.34,
  };
  const horizon = clamp(ring.y - ry, height * 0.34, height * 0.58);
  if (finale) {
    const seats = Array.from({ length: count }, (_, i) => {
      const a = (((i + 0.5) / count) * 200 - 100) * (Math.PI / 180);
      return { x: ring.x + rx * Math.sin(a), y: ring.y - ry * Math.cos(a) };
    });
    return { face, ring, deck, horizon, seats, winner: { x: ring.x, y: ring.y + ry * 0.85 } };
  }
  // two players face each other across the deck, with room to be bigger
  if (count === 2) {
    const big = Math.round(face * 1.15);
    const across = (side: number): Spot => ({ x: ring.x + side * rx * 0.72, y: ring.y + big * 0.25 });
    const pair = front === 0 ? [across(-1), across(1)] : [across(1), across(-1)];
    return { face: big, ring, deck, horizon, seats: pair, winner: null };
  }
  const seats = round(count, ring);
  const turned = seats.map((_, i) => seats[(i - front + count) % count]);
  return { face, ring, deck, horizon, seats: turned, winner: null };
}

export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** What a seat covers: the face, with the name and lives under it. */
export function seatBox(spot: Spot, face: number): Box {
  const half = Math.max(face * 0.55, 34);
  return { left: spot.x - half, right: spot.x + half, top: spot.y - face * 1.15, bottom: spot.y + TAG_HEIGHT + 6 };
}

/** What the hot potato covers, standing on `spot`. */
export function cellBox(spot: Spot, height: number): Box {
  return { left: spot.x - height * 0.42, right: spot.x + height * 0.42, top: spot.y - height, bottom: spot.y };
}

/** How many square pixels two boxes share. */
const shared = (a: Box, b: Box) =>
  Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) *
  Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));

/**
 * Where the hot potato stands: the middle of the deck, the same whoever holds it, and clear of everyone's
 * face, name and lives. Where the middle is tight it shrinks, and moves up or down a little. A full room
 * on a very short screen may leave no gap at all: then it takes the place that covers least.
 */
export function cellSpot(layout: StageLayout): Spot & { height: number } {
  const { ring, face, seats } = layout;
  // anyone may be holding it, so leave everyone the bigger face
  const taken = seats.map((s) => seatBox(s, Math.round(face * HOLDING)));
  let tight = { x: ring.x, y: ring.y, height: 0 };
  let leastCovered = Infinity;
  for (const k of [MIDDLE, 0.8, 0.68, 0.56, 0.46]) {
    const height = Math.round(face * k);
    // its own middle on the deck's middle
    const want = ring.y + height / 2;
    for (let off = 0; off <= face; off += 2) {
      for (const y of [want + off, want - off]) {
        const box = cellBox({ x: ring.x, y }, height);
        const covered = taken.reduce((n, t) => n + shared(t, box), 0);
        if (!covered) return { x: ring.x, y, height };
        if (covered < leastCovered) {
          tight = { x: ring.x, y, height };
          leastCovered = covered;
        }
      }
    }
  }
  return tight;
}
