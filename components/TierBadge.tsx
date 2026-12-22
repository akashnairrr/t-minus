import { Box } from "@mui/material";
import { C, RADIUS, TIER_COLOR } from "@/app/colors";
import { TIER_LABEL, type Tier } from "@/lib/scoring";

/** A part's grade as a pill in its own colour. `stamp` slams it onto the card as the part lands. */
export default function TierBadge({ tier, stamp = false }: { tier: Tier; stamp?: boolean }) {
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        px: stamp && tier > 1 ? 1.5 : { xs: 0.9, sm: 1.1 },
        py: 0.4,
        borderRadius: `${RADIUS}px`,
        fontSize: stamp && tier > 1 ? 17 : { xs: 12, sm: 13 },
        lineHeight: 1.4,
        fontWeight: 700,
        whiteSpace: "nowrap",
        color: C.onBright,
        backgroundColor: TIER_COLOR[tier],
        animation: stamp && tier > 1 ? "stamp 0.32s ease-out var(--land, 0s) both" : undefined,
      }}
    >
      {TIER_LABEL[tier]}
    </Box>
  );
}
