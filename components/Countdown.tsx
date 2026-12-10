"use client";
import { useEffect, useState } from "react";

export default function Countdown({ to }: { to: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = Math.max(0, to - now);
  if (left === 0) {
    return (
      <button className="btn btn-small" onClick={() => location.reload()}>
        New puzzle ready ↻
      </button>
    );
  }
  const h = Math.floor(left / 3_600_000);
  const m = Math.floor((left % 3_600_000) / 60_000);
  const s = Math.floor((left % 60_000) / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <span className="countdown">
      {pad(h)}:{pad(m)}:{pad(s)}
    </span>
  );
}
