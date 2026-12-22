"use client";
import { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";
import { timeLeft } from "@/lib/daily";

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
  return (
    <Typography
      component="span"
      variant="label"
      color="text.primary"
      sx={{ fontSize: 16, letterSpacing: 0, fontVariantNumeric: "tabular-nums" }}
    >
      {timeLeft(left)}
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
