import { LinearProgress, Stack, Typography } from "@mui/material";
import { C } from "@/app/colors";

/** The countdown: a bar cut into one-second cells, and the seconds left. It turns red from `lowAt`. */
export default function TimerBar({ msLeft, total, lowAt }: { msLeft: number; total: number; lowAt: number }) {
  const secs = Math.ceil(msLeft / 1000);
  const low = secs <= lowAt;
  const cell = `${100 / Math.round(total / 1000)}%`;
  return (
    <Stack direction="row" sx={{ alignItems: "center", gap: 1.5, my: 1.75 }} aria-label={`${secs} seconds left`}>
      <LinearProgress
        variant="determinate"
        value={Math.min(100, (msLeft / total) * 100)}
        color={low ? "error" : "primary"}
        sx={{
          flex: 1,
          "& .MuiLinearProgress-bar": { transition: "none" },
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 0,
            background: `repeating-linear-gradient(to right, transparent 0 calc(${cell} - 2px), ${C.card} calc(${cell} - 2px) ${cell})`,
          },
        }}
      />
      <Typography
        variant="label"
        sx={{
          fontSize: 26,
          lineHeight: 1,
          letterSpacing: 0,
          minWidth: "2ch",
          textAlign: "right",
          fontVariantNumeric: "tabular-nums",
          color: low ? "error.main" : "text.primary",
          animation: low ? "fade 1s ease-in-out infinite" : undefined,
        }}
      >
        {String(secs).padStart(2, "0")}
      </Typography>
    </Stack>
  );
}
