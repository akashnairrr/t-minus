"use client";
import { Box, ButtonBase, IconButton, Stack, Tooltip, Typography } from "@mui/material";

interface Props {
  subtitle: string;
  sfx: boolean;
  music: boolean;
  onLogo: () => void;
  onHelp: () => void;
  onStats: () => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
}

export default function TopBar(p: Props) {
  const tools = [
    { label: "How to play", key: "H", icon: "?", onClick: p.onHelp, on: true },
    { label: "Flight log (stats)", key: "L", icon: "▤", onClick: p.onStats, on: true },
    {
      label: p.sfx ? "Mute sound effects" : "Unmute sound effects",
      key: "S",
      icon: p.sfx ? "🔊" : "🔈",
      onClick: p.onToggleSfx,
      on: p.sfx,
    },
    { label: p.music ? "Turn music off" : "Turn music on", key: "M", icon: "♪", onClick: p.onToggleMusic, on: p.music },
  ];
  return (
    <Stack component="header" direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
      <Box>
        <ButtonBase
          onClick={p.onLogo}
          disableRipple
          aria-label="T-Minus"
          sx={{
            fontFamily: "var(--font-logo)",
            fontSize: { xs: 16, md: 22 },
            color: "primary.main",
            letterSpacing: 2,
            textShadow: "3px 3px 0 #9c221c, 6px 6px 0 #2a0b14",
            userSelect: "none",
          }}
        >
          T-MINUS
        </ButtonBase>
        <Typography color="text.secondary" sx={{ fontSize: { xs: 14, md: 15 }, mt: 0.75 }}>
          {p.subtitle}
        </Typography>
      </Box>
      <Stack component="nav" direction="row" sx={{ gap: 1.25 }}>
        {tools.map((t) => (
          <Tooltip key={t.key} title={`${t.label} (${t.key})`}>
            <IconButton
              aria-label={t.label}
              aria-keyshortcuts={t.key}
              onClick={t.onClick}
              sx={{ opacity: t.on ? 1 : 0.45, width: { xs: 34, md: 40 }, height: { xs: 34, md: 40 } }}
            >
              {t.icon}
            </IconButton>
          </Tooltip>
        ))}
      </Stack>
    </Stack>
  );
}
