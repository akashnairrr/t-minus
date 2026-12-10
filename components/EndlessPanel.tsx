"use client";
import { Button, ListSubheader, MenuItem, Paper, Select, Stack, Typography } from "@mui/material";
import { STAGES, STAGE_LABEL, type Stage } from "@/lib/parts";
import { SET_GROUPS } from "@/lib/puzzles";
import { Kicker } from "./PhaseCards";

interface Props {
  setId: string;
  answering: boolean;
  launching: boolean;
  onPuzzle: (setId: string) => void;
  onNewRun: () => void;
  onPass: () => void;
  onMiss: () => void;
  onEnding: (s: Stage) => void;
}

/** Test tools shown in endless mode. */
export default function EndlessPanel(p: Props) {
  return (
    <Paper
      sx={{
        p: "14px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 1.25,
        outline: "3px solid",
        outlineColor: "info.main",
      }}
    >
      <Kicker>ENDLESS · TEST TOOLS</Kicker>
      <Stack direction="row" sx={{ flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
        <Typography>Puzzle</Typography>
        <Select
          size="small"
          value={p.setId}
          onChange={(e) => p.onPuzzle(e.target.value)}
          MenuProps={{ slotProps: { paper: { sx: { maxHeight: 360 } } } }}
        >
          {SET_GROUPS.flatMap((g) => [
            <ListSubheader key={g.name}>{g.name}</ListSubheader>,
            ...g.ids.map((id, i) => (
              <MenuItem key={id} value={id}>
                {g.name} · Set {i + 1}
              </MenuItem>
            )),
          ])}
        </Select>
        <Button size="small" onClick={p.onNewRun}>
          NEW RUN
        </Button>
      </Stack>
      {p.answering && (
        <Stack direction="row" sx={{ gap: 1.5 }}>
          <Button size="small" onClick={p.onPass}>
            PASS PART
          </Button>
          <Button size="small" color="error" onClick={p.onMiss}>
            MISS PART
          </Button>
        </Stack>
      )}
      <Stack direction="row" sx={{ alignItems: "center", gap: 1.5 }}>
        <Typography>Play ending</Typography>
        <Select
          size="small"
          value=""
          displayEmpty
          disabled={p.launching}
          onChange={(e) => e.target.value && p.onEnding(e.target.value as Stage)}
          inputProps={{ "aria-label": "Play ending" }}
        >
          <MenuItem value="" disabled>
            choose…
          </MenuItem>
          {STAGES.map((s) => (
            <MenuItem key={s} value={s}>
              {STAGE_LABEL[s]}
            </MenuItem>
          ))}
        </Select>
      </Stack>
      <Typography variant="body2" color="text.secondary">
        Runs here don&apos;t count toward stats or streaks. Click the logo 5 times to leave.
      </Typography>
    </Paper>
  );
}
