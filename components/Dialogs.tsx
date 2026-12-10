"use client";
import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Collapse,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";
import { PARTS, STAGES, STAGE_EMOJI, STAGE_LABEL, type PartDef, type Stage } from "@/lib/parts";
import type { PartResult, Stats } from "@/lib/types";
import { NextPuzzle } from "./Countdown";
import { Kicker } from "./PhaseCards";

function PixelDialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <Dialog open onClose={onClose} scroll="paper" aria-label={title}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", pr: 2 }}>
        <DialogTitle>{title}</DialogTitle>
        <IconButton aria-label="Close" onClick={onClose}>
          ✕
        </IconButton>
      </Stack>
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}

const Em = ({ children }: { children: React.ReactNode }) => (
  <Box component="strong" sx={{ color: "primary.main", fontWeight: 400 }}>
    {children}
  </Box>
);

const RULES: React.ReactNode[] = [
  "Each part comes with a prompt. All of today's prompts share one category, and each gets more specific than the last.",
  <>
    Press <Em>Next</Em>, then after 3 seconds you have <Em>25 seconds</Em> to answer.
  </>,
  "Try as many answers as you like. A rejected answer costs nothing but time.",
  <>
    <Em>No repeats.</Em> An answer you already used is rejected, so save the specific ones for later.
  </>,
  "If time runs out, whatever is in the box is checked one last time.",
  "Every part matters. Miss one and the rocket won't escape, but how far it gets depends on which part is missing.",
];

export function HelpDialog({ onClose }: { onClose: () => void }) {
  return (
    <PixelDialog title="HOW TO PLAY" onClose={onClose}>
      <Typography sx={{ mb: 1 }}>Earth is about to explode. Build a rocket from 7 parts and escape.</Typography>
      <List dense disablePadding>
        {RULES.map((r, i) => (
          <ListItem key={i} disableGutters sx={{ alignItems: "flex-start", py: 0.5 }}>
            <ListItemIcon sx={{ minWidth: 22, color: "primary.main", mt: 0.25 }}>▸</ListItemIcon>
            <ListItemText primary={r} slotProps={{ primary: { variant: "body1" } }} sx={{ m: 0 }} />
          </ListItem>
        ))}
      </List>
      <Table size="small" sx={{ my: 1.25 }}>
        <TableBody>
          {PARTS.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.icon}</TableCell>
              <TableCell>{p.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Typography color="text.secondary">One launch a day. A new puzzle arrives at 00:00 UTC.</Typography>
      <Button fullWidth sx={{ mt: 1.75 }} onClick={onClose}>
        GOT IT
      </Button>
    </PixelDialog>
  );
}

export function StatsView({ stats, highlight }: { stats: Stats; highlight?: Stage }) {
  const max = Math.max(1, ...STAGES.map((s) => stats.stages[s] ?? 0));
  const rate = stats.played ? Math.round((stats.escapes / stats.played) * 100) : 0;
  const tiles = [
    [stats.played, "Played"],
    [`${rate}%`, "Escaped"],
    [stats.currentStreak, "Streak"],
    [stats.maxStreak, "Best"],
  ] as const;
  return (
    <Box sx={{ mt: 2.25 }}>
      <Stack direction="row" sx={{ mb: 2, textAlign: "center" }}>
        {tiles.map(([v, label]) => (
          <Stack key={label} sx={{ flex: 1, gap: 0.75 }}>
            <Typography variant="label" sx={{ fontSize: 24, letterSpacing: 0 }}>
              {v}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
          </Stack>
        ))}
      </Stack>
      <Kicker>HOW FAR YOU GOT</Kicker>
      <Stack sx={{ gap: 0.5 }}>
        {[...STAGES].reverse().map((s) => {
          const n = stats.stages[s] ?? 0;
          const hl = s === highlight;
          return (
            <Stack key={s} direction="row" sx={{ alignItems: "center", gap: 1 }}>
              <Typography sx={{ width: { xs: "9.5em", md: "11em" }, flexShrink: 0, fontSize: { xs: 15, md: 16 } }}>
                {STAGE_EMOJI[s]} {STAGE_LABEL[s]}
              </Typography>
              <Box
                sx={{
                  width: `${Math.max(6, (n / max) * 100)}%`,
                  minWidth: 22,
                  px: 0.75,
                  textAlign: "right",
                  bgcolor: hl ? "primary.main" : "#3b3355",
                  color: hl ? "primary.contrastText" : "text.primary",
                }}
              >
                {n}
              </Box>
            </Stack>
          );
        })}
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Streak counts days in a row you launched.
      </Typography>
    </Box>
  );
}

export function StatsDialog({
  stats,
  highlight,
  nextResetAt,
  onClose,
}: {
  stats: Stats;
  highlight?: Stage;
  nextResetAt: number;
  onClose: () => void;
}) {
  return (
    <PixelDialog title="FLIGHT LOG" onClose={onClose}>
      <StatsView stats={stats} highlight={highlight} />
      <NextPuzzle to={nextResetAt} />
    </PixelDialog>
  );
}

interface ResultsProps {
  stage: Stage;
  failedPart: PartDef | null;
  results: PartResult[];
  prompts: string[];
  /** Accepted answers for each prompt, in display form (the list, plus the player's own). */
  answers: string[][];
  stats: Stats;
  nextResetAt: number;
  copied: boolean;
  onShare: () => void;
  onClose: () => void;
}

/** One part on the results screen; opens to list some accepted answers. */
function ResultRow({
  name,
  result,
  prompt,
  answers,
}: {
  name: string;
  result?: PartResult;
  prompt: string;
  answers: string[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <ListItem disablePadding sx={{ bgcolor: "#150e22", flexDirection: "column", alignItems: "stretch" }}>
      <ListItemButton
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        sx={{ px: 1, py: 0.75, alignItems: "flex-start" }}
      >
        <ListItemIcon sx={{ minWidth: 30 }}>{result?.attached ? "🟩" : "🟥"}</ListItemIcon>
        <ListItemText
          sx={{ m: 0 }}
          primary={
            <Stack direction="row" sx={{ justifyContent: "space-between", gap: 1 }}>
              <Typography component="span">{name}</Typography>
              <Typography
                component="span"
                sx={{ color: result?.attached ? "primary.main" : "error.main", textAlign: "right" }}
              >
                {result?.answer ?? "—"}
              </Typography>
            </Stack>
          }
          secondary={`${prompt} ${open ? "▾" : "▸"} some accepted answers`}
          slotProps={{ primary: { variant: "body1", component: "div" }, secondary: { variant: "body2" } }}
        />
      </ListItemButton>
      <Collapse in={open} unmountOnExit>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, px: 1, pb: 1.25, maxHeight: 220, overflowY: "auto" }}>
          {answers.map((a) => (
            <Chip
              key={a}
              size="small"
              label={a}
              sx={
                a === result?.answer
                  ? { bgcolor: "primary.main", color: "primary.contrastText", "&:hover": { bgcolor: "primary.main" } }
                  : { bgcolor: "#241a38" }
              }
            />
          ))}
        </Box>
      </Collapse>
    </ListItem>
  );
}

export function ResultsDialog(p: ResultsProps) {
  return (
    <PixelDialog title={p.failedPart ? "MISSION FAILED" : "ESCAPED!"} onClose={p.onClose}>
      <Typography sx={{ fontSize: 24, mb: 0.75 }}>
        {STAGE_EMOJI[p.stage]} {p.failedPart ? p.failedPart.failTitle : "You made it off Earth"}
      </Typography>
      <Typography>
        {p.failedPart
          ? p.failedPart.failText
          : "Every part held. The planet broke apart behind you as the engines carried you out into the stars."}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
        Tap a part to see some accepted answers.
      </Typography>
      <List disablePadding sx={{ my: 1, display: "flex", flexDirection: "column", gap: 1 }}>
        {PARTS.map((part, i) => (
          <ResultRow
            key={part.id}
            name={part.name}
            result={p.results[i]}
            prompt={p.prompts[i]}
            answers={p.answers[i] ?? []}
          />
        ))}
      </List>
      <Button fullWidth onClick={p.onShare}>
        {p.copied ? "COPIED!" : "SHARE RESULT"}
      </Button>
      <StatsView stats={p.stats} highlight={p.stage} />
      <NextPuzzle to={p.nextResetAt} />
    </PixelDialog>
  );
}
