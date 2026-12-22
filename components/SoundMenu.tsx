"use client";
import { useState } from "react";
import { Box, FormControlLabel, IconButton, Popover, Slider, Stack, Switch, Tooltip, Typography } from "@mui/material";
import type { SxProps } from "@mui/material";
import { C } from "@/app/colors";
import { LineIcon } from "./icons";

export interface SoundProps {
  /** 0 to 100. */
  volume: number;
  sfx: boolean;
  music: boolean;
  /** While the slider moves. */
  onVolume: (volume: number) => void;
  /** Once the slider is let go. */
  onVolumeSet: (volume: number) => void;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
}

const slider: SxProps = {
  color: C.orange,
  height: 12,
  py: "14px",
  "& .MuiSlider-rail": { opacity: 1, bgcolor: C.sandLine, border: `2px solid ${C.ink}`, borderRadius: 6 },
  "& .MuiSlider-track": { border: `2px solid ${C.ink}`, borderRadius: 6 },
  "& .MuiSlider-thumb": {
    width: 24,
    height: 24,
    borderRadius: "8px",
    bgcolor: C.cream,
    border: `3px solid ${C.ink}`,
    boxShadow: `0 3px 0 ${C.ink}`,
    "&::before": { boxShadow: "none" },
    "&:hover, &.Mui-active": { boxShadow: `0 3px 0 ${C.ink}` },
    "&.Mui-focusVisible": { boxShadow: `0 0 0 3px ${C.cream}, 0 0 0 6px var(--focus)` },
  },
};

const toggle: SxProps = {
  width: 52,
  height: 30,
  p: 0,
  "& .MuiSwitch-switchBase": {
    p: "4px",
    "&.Mui-checked": { transform: "translateX(22px)", color: C.cream },
    "&.Mui-checked + .MuiSwitch-track": { bgcolor: C.orange, opacity: 1 },
    "&.Mui-focusVisible + .MuiSwitch-track": { outline: "3px solid var(--focus)", outlineOffset: 2 },
  },
  "& .MuiSwitch-thumb": {
    width: 22,
    height: 22,
    borderRadius: "7px",
    bgcolor: C.cream,
    border: `3px solid ${C.ink}`,
    boxShadow: "none",
  },
  "& .MuiSwitch-track": { borderRadius: "11px", bgcolor: C.sandLine, border: `3px solid ${C.ink}`, opacity: 1 },
};

/** The speaker button, with a small panel for the volume, sound effects and music. */
export default function SoundMenu({ button, ...p }: SoundProps & { button: SxProps }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const silent = p.volume === 0 || (!p.sfx && !p.music);
  const rows = [
    { label: "Sound effects", key: "S", on: p.sfx, onChange: p.onToggleSfx },
    { label: "Music", key: "M", on: p.music, onChange: p.onToggleMusic },
  ];
  return (
    <>
      <Tooltip title="Volume, sound effects and music">
        <IconButton
          aria-label={silent ? "Sound settings (sound is off)" : "Sound settings"}
          aria-haspopup="dialog"
          aria-expanded={!!anchor}
          onClick={(e) => setAnchor(e.currentTarget)}
          sx={{ ...button, ...(silent ? { bgcolor: C.tileText, "&:hover": { bgcolor: C.muted } } : {}) } as SxProps}
        >
          <LineIcon name={silent ? "soundOff" : "sound"} />
        </IconButton>
      </Tooltip>
      <Popover
        open={!!anchor}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            role: "dialog",
            "aria-label": "Sound settings",
            sx: {
              mt: 1.5,
              width: 264,
              px: 2.5,
              py: 2,
              bgcolor: C.cream,
              color: C.ink,
              backgroundImage: "none",
              border: `3px solid ${C.ink}`,
              borderRadius: "16px",
              boxShadow: `0 6px 0 ${C.drop}`,
            },
          },
        }}
      >
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline" }}>
          <Typography id="volume-label" sx={{ fontWeight: 700 }}>
            Volume
          </Typography>
          <Typography aria-hidden sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
            {p.volume}%
          </Typography>
        </Stack>
        <Box sx={{ px: 1.25 }}>
          <Slider
            aria-labelledby="volume-label"
            getAriaValueText={(v) => `${v}%`}
            value={p.volume}
            step={5}
            onChange={(_, v) => p.onVolume(v as number)}
            onChangeCommitted={(_, v) => p.onVolumeSet(v as number)}
            sx={slider}
          />
        </Box>
        {rows.map((r) => (
          <FormControlLabel
            key={r.key}
            labelPlacement="start"
            label={r.label}
            control={
              <Switch
                checked={r.on}
                onChange={r.onChange}
                disableRipple
                slotProps={{ input: { "aria-keyshortcuts": r.key } }}
                sx={toggle}
              />
            }
            sx={{ display: "flex", justifyContent: "space-between", m: 0, mt: 1, minHeight: 40 }}
          />
        ))}
      </Popover>
    </>
  );
}
