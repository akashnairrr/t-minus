/// <reference types="next/image-types/global" />
// Everything around the rocket: 3D renders of the scenery, smoke and planets (art/rocket/backdrop.py).
import sheet from "./backdrop.webp";
import { PIECES } from "./backdropAtlas";

let image: HTMLImageElement | null = null;
/** The sheet with every piece, once it has loaded. */
function loaded(): HTMLImageElement | null {
  if (!image) {
    image = new Image();
    image.src = sheet.src;
  }
  return image.complete && image.naturalWidth > 0 ? image : null;
}

/** Resolves once the pieces can be drawn, for a still picture that is only drawn when something changes. */
export function backdropReady(): Promise<void> {
  loaded();
  return image!.decode().catch(() => {});
}

/** Draws a piece with its origin at (x, y); `k` is the size of one model unit, `ky` its height if stretched. */
export function drawPiece(g: CanvasRenderingContext2D, name: string, x: number, y: number, k: number, ky = k) {
  const img = loaded();
  const p = PIECES[name];
  if (!img || !p) return;
  const [sx, sy, w, h, px, py, pw, ph] = p;
  g.drawImage(img, sx, sy, w, h, x + px * k, y + py * ky, pw * k, ph * ky);
}
