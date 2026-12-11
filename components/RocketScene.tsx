"use client";
import { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import type { PartId, Stage } from "@/lib/parts";
import type { Tier } from "@/lib/scoring";
import { Scene, type LaunchCallbacks, type Tone } from "@/lib/scene/scene";

interface Props {
  attached: Partial<Record<PartId, boolean>>;
  /** Parts the player failed to get; the stack closes up where they would go. */
  missed: PartId[];
  highlight: PartId | null;
  danger: number;
  /** Quality of each scored part, for its attach animation. */
  tiers: Partial<Record<PartId, Tier>>;
  launch: { stage: Stage; caption: string; captionTone: Tone; key: number } | null;
  callbacks: LaunchCallbacks;
}

export default function RocketScene({ attached, missed, highlight, danger, tiers, launch, callbacks }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const cbRef = useRef(callbacks);
  const launchedKey = useRef<number | null>(null);
  useEffect(() => {
    cbRef.current = callbacks;
  });

  useEffect(() => {
    if (!ref.current) return;
    const s = new Scene(ref.current);
    scene.current = s;
    // a new scene has not launched yet (React dev mode mounts twice)
    launchedKey.current = null;
    let raf = 0;
    const loop = (t: number) => {
      s.frame(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    scene.current?.setBuild({ attached, missed, highlight, danger, tiers });
  }, [attached, missed, highlight, danger, tiers]);

  useEffect(() => {
    if (!launch || !scene.current || launchedKey.current === launch.key) return;
    launchedKey.current = launch.key;
    scene.current.startLaunch(
      launch.stage,
      attached,
      {
        onCaption: (...a) => cbRef.current.onCaption(...a),
        onSound: (...a) => cbRef.current.onSound(...a),
        onFinish: () => cbRef.current.onFinish(),
      },
      launch.caption,
      launch.captionTone,
    );
  }, [launch, attached]);

  return (
    <Box
      component="canvas"
      ref={ref}
      role="img"
      aria-label="Your rocket on the launch pad"
      sx={{ display: "block", width: "100%", height: "100%", imageRendering: "pixelated" }}
    />
  );
}
