"use client";
import { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import { PARTS, type PartId, type Stage } from "@/lib/parts";
import { TIER_LABEL, type EndingId, type Tier } from "@/lib/scoring";
import { Scene, type LaunchCallbacks, type Tone } from "@/lib/scene/scene";

interface Props {
  attached: Partial<Record<PartId, boolean>>;
  /** Parts the player failed to get; the stack closes up where they would go. */
  missed: PartId[];
  highlight: PartId | null;
  danger: number;
  /** Quality of each scored part, for its attach animation. */
  tiers: Partial<Record<PartId, Tier>>;
  launch: {
    stage: Stage;
    caption: string;
    captionTone: Tone;
    ending: EndingId;
    key: number;
    /** Show only its last moment, for a run that was finished before the page opened. */
    skip: boolean;
  } | null;
  /** How a finished run ended, in words. */
  ended?: string;
  callbacks: LaunchCallbacks;
}

/** The rocket in words, for screen readers. */
function describe(attached: Props["attached"], tiers: Props["tiers"], highlight: PartId | null): string {
  const built = PARTS.filter((p) => attached[p.id]).map((p) => {
    const tier = tiers[p.id];
    return tier ? `${TIER_LABEL[tier]} ${p.name}` : p.name;
  });
  const next = PARTS.find((p) => p.id === highlight && !attached[p.id]);
  return [
    built.length ? `Your rocket on the launch pad: ${built.join(", ")}.` : "An empty launch pad.",
    next ? `A glowing outline shows where the ${next.name} goes.` : "",
  ]
    .join(" ")
    .trim();
}

export default function RocketScene({ attached, missed, highlight, danger, tiers, launch, ended, callbacks }: Props) {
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
    const canvas = ref.current;
    const fit = () => s.resize(canvas.clientWidth, canvas.clientHeight, Math.min(2, window.devicePixelRatio || 1));
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(canvas);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setMotion = () => {
      s.reducedMotion = motion.matches;
    };
    setMotion();
    motion.addEventListener("change", setMotion);
    let raf = 0;
    const loop = (t: number) => {
      s.frame(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      watcher.disconnect();
      motion.removeEventListener("change", setMotion);
    };
  }, []);

  useEffect(() => {
    scene.current?.setBuild({ attached, missed, highlight, danger, tiers });
  }, [attached, missed, highlight, danger, tiers]);

  useEffect(() => {
    if (!launch || !scene.current || launchedKey.current === launch.key) return;
    launchedKey.current = launch.key;
    if (launch.skip) {
      scene.current.showEnding(launch.stage, attached, launch.ending);
      return;
    }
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
      launch.ending,
    );
  }, [launch, attached]);

  return (
    <Box
      component="canvas"
      ref={ref}
      role="img"
      aria-label={ended ?? describe(attached, tiers, highlight)}
      sx={{ position: "absolute", inset: 0, display: "block", width: "100%", height: "100%" }}
    />
  );
}
