"use client";
import { useEffect, useRef } from "react";
import { drawFire, preloadBlasts } from "@/lib/scene/blast";

const SIZE = 150;
const SECONDS = 1.1;

/** The daily game's fireball, played once where the clock ran out. */
export default function Boom() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    preloadBlasts();
    let frame = 0;
    let began = 0;
    const draw = (t: number) => {
      began ||= t;
      const age = (t - began) / 1000 / SECONDS;
      g.clearRect(0, 0, SIZE, SIZE);
      if (age >= 1) return;
      drawFire(g, "air", age, SIZE / 2, SIZE / 2, SIZE * 1.2);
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
      style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", pointerEvents: "none" }}
    />
  );
}
