import sheet from "./cell.webp";

/**
 * The hot potato: the rocket's power cell. It leaks, then is about to blow, as the clock runs down, and
 * shakes harder all the while. `urgency` runs from 0 to 1.
 */
export default function FuelCell({ urgency, height }: { urgency: number; height: number }) {
  const state = urgency > 0.72 ? 2 : urgency > 0.4 ? 1 : 0;
  const shake = [undefined, "leak-shake 0.4s linear infinite", "leak-shake 0.14s linear infinite"][state];
  const size = height * 1.22;
  return (
    <div role="img" aria-label="Leaking power cell" style={{ position: "relative", width: height, height }}>
      <style>{`@keyframes leak-shake { 25% { transform: translateX(-50%) rotate(-8deg) } 75% { transform: translateX(-50%) rotate(8deg) } }`}</style>
      <span
        style={{
          position: "absolute",
          left: "50%",
          bottom: -size * 0.1,
          width: size,
          height: size,
          transform: "translateX(-50%)",
          transformOrigin: "50% 100%",
          animation: shake,
          backgroundImage: `url(${sheet.src})`,
          backgroundSize: "300% 100%",
          backgroundPosition: `${state * 50}% 0`,
          filter: `drop-shadow(0 0 ${6 + 20 * urgency}px #7a6bff)`,
        }}
      />
    </div>
  );
}

/** Seconds the banner's cell takes to go from stable to about to blow and back. */
const CYCLE = 6;
/** The shaking within one cycle: still, then a tremble while it leaks, then hard. */
const SHAKES = Array.from({ length: 41 }, (_, i) => {
  const at = 40 + i * 1.35;
  const turn = i === 0 || i === 40 ? 0 : (i % 2 ? 1 : -1) * (at < 62 ? 3 : 8);
  return `${at.toFixed(2)}% { transform: translateX(-50%) rotate(${turn}deg) }`;
}).join(" ");

/** The power cell on the home page's banner, going from stable to about to blow and back. Decoration only. */
export function CyclingCell({ height }: { height: number }) {
  const size = height * 1.22;
  return (
    <span aria-hidden style={{ position: "relative", flexShrink: 0, width: height, height }}>
      <style>{`
        @keyframes cell-shake { ${SHAKES} }
        @keyframes cell-state { 0% { background-position: 0 0 } 40% { background-position: 50% 0 } 62%, 94% { background-position: 100% 0 } }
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
          animation: `cell-shake ${CYCLE}s linear infinite, cell-state ${CYCLE}s step-end infinite`,
          backgroundImage: `url(${sheet.src})`,
          backgroundSize: "300% 100%",
        }}
      />
    </span>
  );
}
