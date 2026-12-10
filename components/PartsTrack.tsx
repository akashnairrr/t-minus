"use client";
import { Box, Stack, Tooltip, Typography } from "@mui/material";
import { PARTS } from "@/lib/parts";
import type { PartResult } from "@/lib/types";

const STYLE = {
  todo: {
    bg: "rgba(148,163,255,0.05)",
    name: "text.secondary",
    icon: "grayscale(1) brightness(0.7)",
    ring: "rgba(255,255,255,0.08)",
  },
  now: { bg: "rgba(251,191,36,0.12)", name: "primary.main", icon: "none", ring: "#fbbf24" },
  ok: { bg: "rgba(94,234,212,0.10)", name: "success.main", icon: "none", ring: "rgba(94,234,212,0.5)" },
  miss: {
    bg: "rgba(248,113,113,0.10)",
    name: "error.main",
    icon: "grayscale(1) opacity(0.5)",
    ring: "rgba(248,113,113,0.5)",
  },
} as const;

/** The seven part slots: built, missing, in progress or still to come. */
export default function PartsTrack({ results, active }: { results: PartResult[]; active: number | null }) {
  return (
    <Stack component="ol" direction="row" sx={{ gap: { xs: 0.75, md: 1 }, m: 0, p: 0, listStyle: "none" }}>
      {PARTS.map((p, i) => {
        const r = results[i];
        const state = r ? (r.attached ? "ok" : "miss") : i === active ? "now" : "todo";
        const st = STYLE[state];
        return (
          <Tooltip key={p.id} title={p.name}>
            <Box
              component="li"
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.5,
                py: 1,
                px: 0.25,
                bgcolor: st.bg,
                border: `1px solid ${st.ring}`,
                borderRadius: 3,
                animation: state === "now" ? "pixelPulse 0.8s steps(2) infinite" : undefined,
              }}
            >
              <Box component="span" sx={{ fontSize: { xs: 18, md: 22 }, filter: st.icon }}>
                {p.icon}
              </Box>
              <Typography variant="pixel" sx={{ fontSize: { xs: 8, md: 9 }, color: st.name, letterSpacing: 0.8 }}>
                {p.short}
              </Typography>
            </Box>
          </Tooltip>
        );
      })}
    </Stack>
  );
}
