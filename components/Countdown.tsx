"use client";
import { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";

/** Time left until `to`; offers a reload once the new puzzle is out. */
function Countdown({ to }: { to: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = Math.max(0, to - now);
  if (left === 0) {
    return (
      <Button size="small" onClick={() => location.reload()}>
        New puzzle ready ↻
      </Button>
    );
  }
  const pad = (n: number) => String(n).padStart(2, "0");
  const h = Math.floor(left / 3_600_000);
  const m = Math.floor((left % 3_600_000) / 60_000);
  const s = Math.floor((left % 60_000) / 1000);
  return (
    <Typography
      component="span"
      variant="label"
      color="text.primary"
      sx={{ fontSize: 16, letterSpacing: 0, fontVariantNumeric: "tabular-nums" }}
    >
      {pad(h)}:{pad(m)}:{pad(s)}
    </Typography>
  );
}

/** "Next puzzle in 04:12:09", centred. */
export function NextPuzzle({ to }: { to: number }) {
  return (
    <Typography color="text.secondary" align="center" sx={{ mt: 2 }}>
      Next puzzle in <Countdown to={to} />
    </Typography>
  );
}
