"use client";
import { Box, ButtonBase, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import { C } from "@/app/colors";
import { LineIcon } from "./icons";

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
    { label: "How to play", key: "H", icon: "help", onClick: p.onHelp, on: true },
    { label: "Flight log (stats)", key: "L", icon: "stats", onClick: p.onStats, on: true },
    {
      label: p.sfx ? "Mute sound effects" : "Unmute sound effects",
      key: "S",
      icon: p.sfx ? "sound" : "soundOff",
      onClick: p.onToggleSfx,
      on: p.sfx,
    },
    {
      label: p.music ? "Turn music off" : "Turn music on",
      key: "M",
      icon: p.music ? "music" : "musicOff",
      onClick: p.onToggleMusic,
      on: p.music,
    },
  ] as const;
  return (
    <Stack component="header" direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
      <Box sx={{ minWidth: 0 }}>
        <ButtonBase
          onClick={p.onLogo}
          disableRipple
          aria-label="T-Minus"
          sx={{
            fontFamily: "var(--font-logo)",
            fontSize: { xs: "clamp(13px, 4.1vw, 16px)", md: 22 },
            color: "#fbbf24",
            letterSpacing: 2,
            whiteSpace: "nowrap",
            textShadow: "3px 3px 0 #9c221c, 6px 6px 0 #2a0b14",
            userSelect: "none",
          }}
        >
          T-MINUS
        </ButtonBase>
        <Typography sx={{ color: C.muted, fontWeight: 500, fontSize: { xs: 13, md: 15 }, mt: 0.75 }}>
          {p.subtitle}
        </Typography>
      </Box>
      <Stack component="nav" aria-label="Game tools" direction="row" sx={{ gap: { xs: 0.75, md: 1 } }}>
        {tools.map((t) => (
          <Tooltip key={t.key} title={`${t.label} (${t.key})`}>
            <IconButton
              aria-label={t.label}
              aria-keyshortcuts={t.key}
              onClick={t.onClick}
              sx={{
                width: { xs: "clamp(34px, 10.3vw, 40px)", md: 42 },
                height: { xs: "clamp(34px, 10.3vw, 40px)", md: 42 },
                ...(t.on ? {} : { bgcolor: C.tileText, "&:hover": { bgcolor: C.muted } }),
              }}
            >
              <LineIcon name={t.icon} />
            </IconButton>
          </Tooltip>
        ))}
      </Stack>
    </Stack>
  );
}
