"use client";
import { Box, Stack, Tooltip, Typography } from "@mui/material";
import { PARTS } from "@/lib/parts";
import type { PartResult } from "@/lib/types";
import { TIER_LABEL, TIER_SHORT } from "@/lib/scoring";
import { C, TIER_COLOR } from "@/app/colors";
import { PartIcon } from "./icons";

/** The seven part slots: built (with its grade), missed, in progress or still to come. */
export default function PartsTrack({ results, active }: { results: PartResult[]; active: number | null }) {
  // the slot after the one in progress (or after the last result) is labelled "next"
  const next = active === null ? results.length : active + 1;
  return (
    <Box
      component="ol"
      aria-label="Rocket parts"
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
        gap: 0.75,
        m: 0,
        p: 0,
        listStyle: "none",
      }}
    >
      {PARTS.map((p, i) => {
        const r = results[i];
        const state = r ? (r.attached ? "ok" : "miss") : i === active ? "now" : "todo";
        const now = state === "now";
        const tier = r?.attached ? r.tier : undefined;
        const note =
          state === "miss"
            ? "MISSED"
            : now
              ? "NOW"
              : tier
                ? TIER_SHORT[tier]
                : state === "ok"
                  ? "BUILT"
                  : i === next
                    ? "NEXT"
                    : "";
        const border = now
          ? C.cream
          : state === "miss"
            ? C.red
            : tier === 3
              ? C.gold
              : state === "todo"
                ? C.tileLine
                : C.tileLine;
        return (
          <Tooltip
            key={p.id}
            describeChild
            title={tier ? `${p.name} · ${TIER_LABEL[tier]}` : state === "miss" ? `${p.name} · missed` : p.name}
          >
            <Stack
              component="li"
              aria-current={now ? "step" : undefined}
              sx={{
                alignItems: "center",
                gap: 0.25,
                minWidth: 0,
                p: { xs: "5px 1px 6px", md: "8px 2px 9px" },
                borderRadius: "12px",
                bgcolor: now ? C.orange : state === "todo" ? "transparent" : C.tile,
                border: `2px ${state === "todo" ? "dashed" : "solid"} ${border}`,
                boxShadow: now ? `0 4px 0 ${C.drop}` : undefined,
                animation:
                  tier === 3 ? "tierGlow 1.2s ease-in-out 3" : tier === 2 ? "tierGlow 1s ease-in-out" : undefined,
              }}
            >
              <Box sx={{ fontSize: { xs: 30, md: 44 } }}>
                <PartIcon part={p.id} dim={state === "todo" || state === "miss"} />
              </Box>
              <Typography
                variant="label"
                sx={{
                  fontSize: { xs: "clamp(9px, 2.7vw, 11px)", md: 14 },
                  lineHeight: 1.25,
                  letterSpacing: 0,
                  color: now ? C.ink : state === "todo" ? C.tileText : C.cream,
                }}
              >
                {p.short}
              </Typography>
              <Box
                component="span"
                sx={{
                  minHeight: "1.3em",
                  fontSize: { xs: 8.5, md: 10 },
                  lineHeight: 1.3,
                  fontWeight: 700,
                  color: now ? C.ink : state === "miss" ? "#ff9a9a" : tier ? TIER_COLOR[tier] : C.tileText,
                }}
              >
                {note}
              </Box>
            </Stack>
          </Tooltip>
        );
      })}
    </Box>
  );
}
