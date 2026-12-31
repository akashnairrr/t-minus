"use client";
import { Box, ButtonBase, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import { C } from "@/app/colors";
import { LineIcon } from "./icons";
import SoundMenu, { type SoundProps } from "./SoundMenu";

const tool = { width: { xs: 40, md: 42 }, height: { xs: 40, md: 42 } };
const logo = {
  display: "inline-flex",
  fontFamily: "var(--font-logo)",
  fontSize: { xs: "clamp(13px, 4.1vw, 16px)", md: 22 },
  color: "#fbbf24",
  letterSpacing: 2,
  whiteSpace: "nowrap",
  textShadow: "3px 3px 0 #9c221c, 6px 6px 0 #2a0b14",
  userSelect: "none",
};

interface Props {
  subtitle: string;
  sound: SoundProps;
  /** Makes the logo a button. Left out, it's plain text. */
  onLogo?: () => void;
  onHelp: () => void;
  onStats: () => void;
}

export default function TopBar(p: Props) {
  const tools = [
    { label: "How to play", key: "H", icon: "help", onClick: p.onHelp },
    { label: "Flight log (stats)", key: "L", icon: "stats", onClick: p.onStats },
  ] as const;
  return (
    <Stack component="header" direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
      <Box sx={{ minWidth: 0 }}>
        {p.onLogo ? (
          <ButtonBase onClick={p.onLogo} disableRipple aria-label="T-Minus" sx={logo}>
            T-MINUS
          </ButtonBase>
        ) : (
          <Box sx={logo}>T-MINUS</Box>
        )}
        <Typography sx={{ color: C.muted, fontWeight: 500, fontSize: { xs: 13, md: 15 }, mt: 0.75 }}>
          {p.subtitle}
        </Typography>
      </Box>
      <Stack component="nav" aria-label="Game tools" direction="row" sx={{ gap: { xs: 0.75, md: 1 } }}>
        {tools.map((t) => (
          <Tooltip key={t.key} title={`${t.label} (${t.key})`}>
            <IconButton aria-label={t.label} aria-keyshortcuts={t.key} onClick={t.onClick} sx={tool}>
              <LineIcon name={t.icon} />
            </IconButton>
          </Tooltip>
        ))}
        <SoundMenu {...p.sound} button={tool} />
      </Stack>
    </Stack>
  );
}
