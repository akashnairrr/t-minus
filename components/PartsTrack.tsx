"use client";
import { Box, Stack, Tooltip, Typography } from "@mui/material";
import { PARTS } from "@/lib/parts";
import type { PartResult } from "@/lib/types";
import { TIER_LABEL, TIER_SHORT } from "@/lib/scoring";

const STYLE = {
  todo: { bg: "#150e22", name: "text.secondary", icon: "grayscale(1) brightness(0.6)", ring: "#000" },
  now: { bg: "#3a2a0a", name: "primary.main", icon: "none", ring: "#fbbf24" },
  ok: { bg: "#0f2e1a", name: "success.main", icon: "none", ring: "#000" },
  miss: { bg: "#3a0d10", name: "error.main", icon: "grayscale(1) opacity(0.5)", ring: "#000" },
} as const;

/** The seven part slots: built (with its quality for the scored parts), missing, in progress or still to come. */
export default function PartsTrack({ results, active }: { results: PartResult[]; active: number | null }) {
  return (
    <Stack component="ol" direction="row" sx={{ gap: { xs: 0.75, md: 1 }, m: 0, p: 0, listStyle: "none" }}>
      {PARTS.map((p, i) => {
        const r = results[i];
        const state = r ? (r.attached ? "ok" : "miss") : i === active ? "now" : "todo";
        const st = STYLE[state];
        return (
          <Tooltip key={p.id} title={r?.tier ? `${p.name} · ${TIER_LABEL[r.tier]}` : p.name}>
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
                boxShadow:
                  r?.tier === 3
                    ? "0 0 0 3px #ffd84a, inset 0 -3px 0 0 #000"
                    : `0 0 0 3px ${st.ring}, inset 0 -3px 0 0 #000`,
                animation:
                  state === "now"
                    ? "pixelPulse 0.8s steps(2) infinite"
                    : r?.tier === 3
                      ? "tierGlowBest 1.2s ease-in-out 3"
                      : r?.tier === 2
                        ? "tierGlowGood 1s ease-in-out 2"
                        : undefined,
              }}
            >
              <Box component="span" sx={{ fontSize: { xs: 18, md: 22 }, filter: st.icon }}>
                {p.icon}
              </Box>
              <Typography variant="label" sx={{ fontSize: { xs: 9, md: 10 }, color: st.name, letterSpacing: 0.5 }}>
                {p.short}
              </Typography>
              {r?.attached && r.tier && (
                <Typography
                  variant="label"
                  sx={{
                    fontSize: { xs: 8, md: 9 },
                    color: r.tier === 3 ? "#ffd84a" : r.tier === 2 ? "info.main" : "text.secondary",
                    letterSpacing: 0.5,
                    lineHeight: 1,
                  }}
                >
                  {TIER_SHORT[r.tier]}
                </Typography>
              )}
            </Box>
          </Tooltip>
        );
      })}
    </Stack>
  );
}
