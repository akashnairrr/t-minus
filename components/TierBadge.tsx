import { Box } from "@mui/material";
import { C, TIER_COLOR } from "@/app/colors";
import { TIER_LABEL, type Tier } from "@/lib/scoring";

/** A part's grade as a pill in its own colour. `stamp` slams it onto the card as the part lands. */
export default function TierBadge({ tier, stamp = false }: { tier: Tier; stamp?: boolean }) {
  // on the gold card of a starship-grade part the pill turns dark
  const inverted = stamp && tier === 3;
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        px: stamp && tier > 1 ? 1.5 : 1.1,
        py: 0.15,
        borderRadius: 999,
        border: `2px solid ${C.ink}`,
        fontSize: stamp && tier > 1 ? 17 : 13,
        lineHeight: 1.4,
        fontWeight: 700,
        whiteSpace: "nowrap",
        color: inverted ? C.gold : C.ink,
        backgroundColor: inverted ? C.ink : TIER_COLOR[tier],
        animation: stamp && tier > 1 ? "stamp 0.32s ease-out var(--land, 0s) both" : undefined,
      }}
    >
      {TIER_LABEL[tier]}
    </Box>
  );
}
