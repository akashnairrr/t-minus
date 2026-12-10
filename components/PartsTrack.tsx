"use client";
import { Badge, Box, Stack, Tooltip, Typography } from "@mui/material";
import { PARTS } from "@/lib/parts";
import type { PartResult } from "@/lib/types";

const STYLE = {
  todo: { bg: "#150e22", name: "text.secondary", icon: "grayscale(1) brightness(0.6)", ring: "#000" },
  now: { bg: "#3a2a0a", name: "primary.main", icon: "none", ring: "#fbbf24" },
  ok: { bg: "#0f2e1a", name: "success.main", icon: "none", ring: "#000" },
  miss: { bg: "#3a0d10", name: "error.main", icon: "grayscale(1) opacity(0.5)", ring: "#000" },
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
          <Tooltip key={p.id} title={`${p.name}${p.blocking ? " (critical)" : ""}`}>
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
                boxShadow: `0 0 0 3px ${st.ring}, inset 0 -3px 0 0 #000`,
                animation: state === "now" ? "pixelPulse 0.8s steps(2) infinite" : undefined,
              }}
            >
              <Badge
                invisible={!p.blocking}
                badgeContent="!"
                color="error"
                sx={{ "& .MuiBadge-badge": { fontFamily: "var(--font-pixel)", fontSize: 8, borderRadius: 0, boxShadow: "0 0 0 2px #000" } }}
              >
                <Box component="span" sx={{ fontSize: { xs: 18, md: 22 }, filter: st.icon }}>
                  {p.icon}
                </Box>
              </Badge>
              <Typography variant="pixel" sx={{ fontSize: { xs: 6, md: 7 }, color: st.name, letterSpacing: 0 }}>
                {p.short}
              </Typography>
            </Box>
          </Tooltip>
        );
      })}
    </Stack>
  );
}
