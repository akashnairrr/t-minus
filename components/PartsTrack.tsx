"use client";
import { Box, Stack, Tooltip, Typography } from "@mui/material";
import { PARTS } from "@/lib/parts";
import type { PartResult } from "@/lib/types";
import { TIER_LABEL, TIER_SHORT } from "@/lib/scoring";
import { C, TIER_COLOR } from "@/app/colors";
import { PartIcon } from "./icons";

/** The seven part slots: built (with its grade), missed, in progress or still to come. */
export default function PartsTrack({
  results,
  active,
  landing,
}: {
  results: PartResult[];
  active: number | null;
  /** The last part is just landing, so its grade shows when it hits. */
  landing: boolean;
}) {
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
        const fresh = landing && i === results.length - 1;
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
        const border = now ? C.cream : state === "miss" ? C.red : tier === 3 ? C.gold : C.tileLine;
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
                border: `2px solid ${border}`,
                boxShadow: now ? `0 4px 0 ${C.drop}` : undefined,
                animation: fresh ? "knock 0.3s ease-out var(--land, 0s)" : undefined,
              }}
            >
              <Box sx={{ fontSize: { xs: 30, md: 44 } }}>
                <PartIcon part={p.id} look={state === "miss" ? "missed" : state === "todo" ? "todo" : "lit"} />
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
                  fontSize: { xs: "clamp(7.5px, 2.05vw, 8.5px)", md: 10 },
                  letterSpacing: 0,
                  lineHeight: 1.3,
                  fontWeight: 700,
                  animation: fresh ? "reveal 0.1s linear var(--land, 0s) both" : undefined,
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
