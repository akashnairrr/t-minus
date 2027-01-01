import sheet from "./cell.webp";

/**
 * The hot potato: a fuel cell that leaks sparks. It shakes harder the less time is left. `urgency`
 * runs from 0 to 1.
 */
export default function FuelCell({ urgency, height }: { urgency: number; height: number }) {
  const shake = urgency < 0.35 ? undefined : `leak-shake ${urgency > 0.75 ? 0.16 : 0.32}s linear infinite`;
  const width = (height * 200) / 256;
  return (
    <div
      role="img"
      aria-label="Leaking fuel cell"
      style={{ position: "relative", width, height, animation: shake, transformOrigin: "50% 100%" }}
    >
      <style>{`
        @keyframes leak-shake { 25% { transform: rotate(-9deg) } 75% { transform: rotate(9deg) } }
        @keyframes leak-drip { 0% { transform: translate(0, 0); opacity: 1 } 100% { transform: translate(var(--dx), 18px); opacity: 0 } }
      `}</style>
      {/* eslint-disable-next-line @next/next/no-img-element -- a static export serves the file as it is */}
      <img
        src={sheet.src}
        alt=""
        width={width}
        height={height}
        style={{ display: "block", filter: `drop-shadow(0 0 ${8 + 18 * urgency}px #ff4b14)` }}
      />
      {[
        [10, 58, -8, 1.3],
        [86, 66, 9, 0.9],
        [22, 82, -5, 1.1],
        [78, 38, 11, 1.6],
      ].map(([x, y, dx, secs], i) => (
        <span
          key={i}
          style={
            {
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: 4,
              height: 4,
              borderRadius: 2,
              background: "#ffc145",
              "--dx": `${dx}px`,
              animation: `leak-drip ${secs}s ${i * 0.3}s ease-in infinite`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
