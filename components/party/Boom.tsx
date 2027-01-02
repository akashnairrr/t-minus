"use client";
import { useEffect, useRef } from "react";
import sheet from "./boom.webp";

const SIZE = 240;
const SECONDS = 1.25;
/** The sheet is 20 frames of 256 pixels, five a row. */
const FRAMES = 20;
const FRAME = 256;

let frames: HTMLImageElement | undefined;

/** Fetches the blast ahead of time, so the first clock to run out still gets it. */
export function preloadBoom() {
  if (frames) return frames;
  frames = new Image();
  frames.src = sheet.src;
  return frames;
}

/** The power cell popping, played once where the clock ran out. */
export default function Boom() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = preloadBoom();
    let frame = 0;
    let began = 0;
    const draw = (t: number) => {
      began ||= t;
      const age = (t - began) / 1000 / SECONDS;
      g.clearRect(0, 0, SIZE, SIZE);
      if (age >= 1) return;
      if (img.complete && img.naturalWidth) {
        const f = Math.min(FRAMES - 1, Math.floor(age * FRAMES));
        g.drawImage(img, (f % 5) * FRAME, Math.floor(f / 5) * FRAME, FRAME, FRAME, 0, 0, SIZE, SIZE);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <canvas
      ref={ref}
      width={SIZE}
      height={SIZE}
      aria-hidden
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        translate: "-50% -50%",
        pointerEvents: "none",
        zIndex: 5,
      }}
    />
  );
}
