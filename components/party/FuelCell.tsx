/**
 * The hot potato: a fuel cell with a cracked window, dripping. It shakes harder the less time is
 * left. `urgency` runs from 0 to 1.
 */
export default function FuelCell({ urgency, size = 44 }: { urgency: number; size?: number }) {
  const shake = urgency < 0.35 ? undefined : `leak-shake ${urgency > 0.75 ? 0.16 : 0.32}s linear infinite`;
  return (
    <svg
      viewBox="0 0 48 64"
      width={size}
      height={(size * 4) / 3}
      role="img"
      aria-label="Leaking fuel cell"
      style={{ display: "block", animation: shake, filter: `drop-shadow(0 0 ${6 + 14 * urgency}px #ff4b14)` }}
    >
      <style>{`
        @keyframes leak-shake { 25% { transform: rotate(-9deg) } 75% { transform: rotate(9deg) } }
        @keyframes leak-drip { 0% { transform: translateY(0); opacity: 1 } 100% { transform: translateY(14px); opacity: 0 } }
      `}</style>
      <polygon points="16,2 32,2 32,8 16,8" fill="#8d837d" />
      <polygon points="10,8 38,8 42,14 6,14" fill="#c9beb5" />
      <polygon points="8,14 40,14 40,48 8,48" fill="#5f5450" />
      <polygon points="8,14 20,14 20,48 8,48" fill="#7d706a" />
      <polygon points="14,19 34,19 34,43 14,43" fill="#170703" />
      <polygon points="14,27 22,24 28,29 34,25 34,43 14,43" fill="#ff4b14" />
      <polygon points="14,34 24,31 34,36 34,43 14,43" fill="#ffc145" />
      <polyline points="34,30 27,34 30,38 22,43" fill="none" stroke="#fffbe6" strokeWidth="1.5" />
      <polygon points="6,48 42,48 38,54 10,54" fill="#c9beb5" />
      {[0, 1].map((i) => (
        <polygon
          key={i}
          points={i ? "30,54 33,60 27,60" : "18,54 20,58 16,58"}
          fill="#ff8d55"
          style={{ animation: `leak-drip ${i ? 0.9 : 1.3}s ${i * 0.4}s ease-in infinite` }}
        />
      ))}
    </svg>
  );
}
