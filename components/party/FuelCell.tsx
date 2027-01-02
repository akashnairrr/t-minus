import { useState, type CSSProperties } from "react";
import sheet from "./cell.webp";

/** Seconds the cell takes to cool back to stable in a match. */
const COOL = 0.7;

/**
 * The cell's three drawings (stable, leaking, about to blow) stacked in one box, so that one can fade into the
 * next. Their opacities add up to 1, and adding their light keeps the cell solid half way through a fade.
 */
function Drawings({ layer }: { layer: (state: number) => CSSProperties }) {
  return [0, 1, 2].map((state) => (
    <span
      key={state}
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url(${sheet.src})`,
        backgroundSize: "300% 100%",
        backgroundPosition: `${state * 50}% 0`,
        mixBlendMode: "plus-lighter",
        ...layer(state),
      }}
    />
  ));
}

/**
 * The hot potato: the rocket's power cell. It leaks, then is about to blow, as the clock runs down, and
 * shakes harder all the while. `urgency` runs from 0 to 1. When the clock starts again it cools down:
 * one drawing fades into the other and the shaking dies away.
 */
export default function FuelCell({ urgency, height }: { urgency: number; height: number }) {
  const state = urgency > 0.72 ? 2 : urgency > 0.4 ? 1 : 0;
  // so that a cell which was never hot has nothing to settle from
  const [hasLeaked, setHasLeaked] = useState(false);
  if (state > 0 && !hasLeaked) setHasLeaked(true);
  const shake = [
    hasLeaked ? `leak-settle ${COOL}s ease-out` : undefined,
    "leak-shake 0.4s linear infinite",
    "leak-shake 0.14s linear infinite",
  ][state];
  // heating up is sudden, cooling down is not
  const cooling = (property: string) => (state === 0 ? `${property} ${COOL}s linear` : "none");
  const size = height * 1.22;
  return (
    <div role="img" aria-label="Leaking power cell" style={{ position: "relative", width: height, height }}>
      <style>{`
        @keyframes leak-shake { 25% { transform: translateX(-50%) rotate(-8deg) } 75% { transform: translateX(-50%) rotate(8deg) } }
        @keyframes leak-settle { 20% { transform: translateX(-50%) rotate(-5deg) } 45% { transform: translateX(-50%) rotate(3.5deg) } 68% { transform: translateX(-50%) rotate(-2deg) } 86% { transform: translateX(-50%) rotate(1deg) } }
      `}</style>
      <span
        style={{
          position: "absolute",
          left: "50%",
          bottom: -size * 0.1,
          width: size,
          height: size,
          transform: "translateX(-50%)",
          transformOrigin: "50% 100%",
          isolation: "isolate",
          animation: shake,
          transition: cooling("filter"),
          filter: `drop-shadow(0 0 ${6 + 20 * urgency}px #7a6bff)`,
        }}
      >
        <Drawings layer={(drawing) => ({ opacity: drawing === state ? 1 : 0, transition: cooling("opacity") })} />
      </span>
    </div>
  );
}

/** Seconds the banner's cell takes to go from stable to about to blow and back. */
const CYCLE = 7.2;
/** Where in the cycle a time falls, as a keyframe selector. */
const pc = (seconds: number) => `${((seconds / CYCLE) * 100).toFixed(2)}%`;
/** When it starts to leak, when it is about to blow, when it starts to cool, and when it is half way down. */
const LEAKS = 2.4;
const BLOWS = 3.72;
const COOLS = 5.64;
const HALF = 6.4;
/** The shaking within one cycle: still, a tremble while it leaks, then hard, then dying away. */
const STILL = 6.8;
const SHAKES = Array.from({ length: 55 }, (_, i) => {
  const at = LEAKS + (i * (STILL - LEAKS)) / 54;
  const most = at < BLOWS ? 3 : at < COOLS ? 8 : (8 * (STILL - at)) / (STILL - COOLS);
  const turn = i === 0 || i === 54 ? 0 : (i % 2 ? 1 : -1) * most;
  return `${pc(at)} { transform: translateX(-50%) rotate(${turn.toFixed(2)}deg) }`;
}).join(" ");
/** Each drawing's opacity: sudden on the way up, faded on the way down. */
const STATES = `
  @keyframes cell-stable { 0%, ${pc(LEAKS - 0.001)} { opacity: 1 } ${pc(LEAKS)}, ${pc(HALF)} { opacity: 0 } 100% { opacity: 1 } }
  @keyframes cell-leaking { 0%, ${pc(LEAKS - 0.001)} { opacity: 0 } ${pc(LEAKS)}, ${pc(BLOWS - 0.001)} { opacity: 1 } ${pc(BLOWS)}, ${pc(COOLS)} { opacity: 0 } ${pc(HALF)} { opacity: 1 } 100% { opacity: 0 } }
  @keyframes cell-blowing { 0%, ${pc(BLOWS - 0.001)} { opacity: 0 } ${pc(BLOWS)}, ${pc(COOLS)} { opacity: 1 } ${pc(HALF)}, 100% { opacity: 0 } }
`;

/** The power cell on the home page's banner, going from stable to about to blow and back. Decoration only. */
export function CyclingCell({ height }: { height: number }) {
  const size = height * 1.22;
  const drawings = ["cell-stable", "cell-leaking", "cell-blowing"];
  return (
    <span aria-hidden style={{ position: "relative", flexShrink: 0, width: height, height }}>
      <style>{`@keyframes cell-shake { ${SHAKES} } ${STATES}`}</style>
      <span
        style={{
          position: "absolute",
          left: "50%",
          bottom: -size * 0.1,
          width: size,
          height: size,
          transform: "translateX(-50%)",
          transformOrigin: "50% 100%",
          isolation: "isolate",
          animation: `cell-shake ${CYCLE}s linear infinite`,
        }}
      >
        <Drawings
          layer={(state) => ({
            opacity: state === 0 ? 1 : 0,
            animation: `${drawings[state]} ${CYCLE}s linear infinite`,
          })}
        />
      </span>
    </span>
  );
}
