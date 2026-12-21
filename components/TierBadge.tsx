import { Box } from "@mui/material";
import { C, TIER_COLOR } from "@/app/colors";
import { TIER_LABEL, type Tier } from "@/lib/scoring";

/** A part's grade as a pill in its own colour. `pop` adds the fanfare for a part that was just built. */
export default function TierBadge({ tier, pop = false }: { tier: Tier; pop?: boolean }) {
  const best = tier === 3;
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        px: 1.1,
        py: 0.15,
        borderRadius: 999,
        border: `2px solid ${C.ink}`,
        fontSize: 13,
        lineHeight: 1.4,
        fontWeight: 700,
        whiteSpace: "nowrap",
        color: C.ink,
        backgroundColor: TIER_COLOR[tier],
        ...(pop && tier > 1
          ? {
              backgroundImage: best ? `linear-gradient(100deg, ${C.gold} 35%, #fff4c8 50%, ${C.gold} 65%)` : undefined,
              backgroundSize: "200% 100%",
              animation: best
                ? "tierPop 0.45s ease-out both, tierGlow 1.2s ease-in-out 0.45s 3, tierShine 1.8s linear 0.45s 3"
                : "tierPop 0.4s ease-out both",
            }
          : {}),
      }}
    >
      {TIER_LABEL[tier]}
    </Box>
  );
}
