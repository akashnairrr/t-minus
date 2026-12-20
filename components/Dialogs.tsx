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
  Stack,
  Typography,
} from "@mui/material";
import { PARTS, STAGES, STAGE_EMOJI, STAGE_LABEL, type PartDef, type Stage } from "@/lib/parts";
import { TIER_LABEL, isScored, type Ending, type Tier } from "@/lib/scoring";
import type { PartResult, Stats } from "@/lib/types";
import Link from "next/link";
import { SHORTCUTS, STANDARD_KEYS } from "@/lib/shortcuts";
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

/** A sunken pixel panel: dark fill, dark top-left edge, light bottom-right edge. */
const inset = {
  bgcolor: "#150e22",
  boxShadow: "inset 3px 3px 0 #0c0814, inset -3px -3px 0 #2e2346",
} as const;

const Em = ({ children }: { children: React.ReactNode }) => (
  <Box component="strong" sx={{ color: "primary.main", fontWeight: 400 }}>
    {children}
  </Box>
);

const RULES: [string, React.ReactNode][] = [
  ["One category", "Each part comes with a prompt. All of today's prompts share one category."],
  [
    "25 seconds",
    <>
      Press <Em>Next</Em>, then after 3 seconds you have <Em>25 seconds</Em> to answer.
    </>,
  ],
  ["Unlimited tries", "Try as many answers as you like. A rejected answer costs nothing but time."],
  ["No repeats", "An answer you already used is rejected, so save the specific ones for later."],
  ["Time's up", "If time runs out, whatever is in the box is checked one last time."],
  [
    "Rarer answers, better parts",
    <>
      On the first 5 parts, your answer decides how good the part is. The answer everyone thinks of first gets you a{" "}
      <Em>{TIER_LABEL[1]}</Em> part. A less common one builds a <Em>{TIER_LABEL[2]}</Em> part, and a rare one a{" "}
      <Em>{TIER_LABEL[3]}</Em> part. Better parts fly you further.
    </>,
  ],
  [
    "Every part matters",
    "Miss a part and the rocket won't escape. The last 2 parts only need a right answer, but you need both to make it all the way.",
  ],
];

/** A small square pixel badge holding a number. */
function StepBadge({ n }: { n: number }) {
  return (
    <Box
      sx={{
        width: 30,
        height: 30,
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        bgcolor: "primary.main",
        color: "primary.contrastText",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 16,
        boxShadow: "inset -3px -3px 0 rgba(0,0,0,0.35), inset 3px 3px 0 rgba(255,255,255,0.35)",
      }}
    >
      {n}
    </Box>
  );
}

export function HelpDialog({ onClose }: { onClose: () => void }) {
  return (
    <PixelDialog title="HOW TO PLAY" onClose={onClose}>
      <Typography sx={{ mb: 2 }}>Earth is about to explode. Build a rocket from 7 parts and escape.</Typography>
      <Stack component="ol" sx={{ gap: 1.75, p: 0, m: 0, listStyle: "none" }}>
        {RULES.map(([head, text], i) => (
          <Stack component="li" key={head} direction="row" sx={{ gap: 1.5, alignItems: "flex-start" }}>
            <StepBadge n={i + 1} />
            <Box>
              <Typography variant="label" component="p" sx={{ color: "text.primary", fontSize: 15 }}>
                {head}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {text}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Stack>
      <Box sx={{ mt: 2.5 }}>
        <Kicker>THE 7 PARTS</Kicker>
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0.75 }}>
          {PARTS.map((p) => (
            <Stack key={p.id} direction="row" sx={{ ...inset, alignItems: "center", gap: 1, px: 1.25, py: 1 }}>
              <Box component="span" sx={{ fontSize: 18, lineHeight: 1 }}>
                {p.icon}
              </Box>
              <Typography variant="body2" sx={{ lineHeight: 1.2 }}>
                {p.name}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Box>
      <Box sx={{ mt: 2.5 }}>
        <Kicker>KEYBOARD</Kicker>
        <Box
          component="dl"
          sx={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 1.5, rowGap: 0.75, m: 0, fontSize: 15 }}
        >
          {[
            ...STANDARD_KEYS,
            ...SHORTCUTS.map((s): [string, string] => [s.keys.map((k) => k.toUpperCase()).join(" or "), s.label]),
          ].map(([keys, what]) => (
            <Box key={keys} sx={{ display: "contents" }}>
              <Box component="dt" sx={{ textAlign: "right" }}>
                <kbd>{keys}</kbd>
              </Box>
              <Box component="dd" sx={{ m: 0, color: "text.secondary" }}>
                {what}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2 }}>
        One launch a day. A new puzzle arrives at 00:00 UTC. <Link href="/faq/">More questions?</Link>
      </Typography>
      <Button fullWidth sx={{ mt: 1.5 }} onClick={onClose}>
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
    <Box>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0.75, mb: 2.25 }}>
        {tiles.map(([v, label]) => (
          <Stack key={label} sx={{ ...inset, alignItems: "center", gap: 0.25, py: 1.25 }}>
            <Typography variant="label" sx={{ fontSize: 24, letterSpacing: 0, color: "primary.main" }}>
              {v}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
          </Stack>
        ))}
      </Box>
      <Kicker>HOW FAR YOU GOT</Kicker>
      <Box
        sx={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 1.25, rowGap: 0.75, alignItems: "center" }}
      >
        {[...STAGES].reverse().map((s) => {
          const n = stats.stages[s] ?? 0;
          const hl = s === highlight;
          return (
            <Box key={s} sx={{ display: "contents" }}>
              <Typography
                sx={{
                  fontSize: { xs: 14, md: 15 },
                  whiteSpace: "nowrap",
                  color: hl ? "primary.main" : "text.primary",
                }}
              >
                {STAGE_EMOJI[s]} {STAGE_LABEL[s]}
              </Typography>
              <Box sx={{ ...inset, height: 22, p: "3px", display: "flex" }}>
                <Box
                  sx={{
                    width: `${(n / max) * 100}%`,
                    minWidth: 24,
                    px: 0.75,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    fontSize: 14,
                    bgcolor: hl ? "primary.main" : "#3b3355",
                    color: hl ? "primary.contrastText" : "text.primary",
                  }}
                >
                  {n}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.25 }}>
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

/** A prompt's accepted answers of one quality; `tier` is missing for the pass-or-fail prompts. */
export interface AnswerGroup {
  tier?: Tier;
  answers: string[];
}

const TIER_TEXT: Record<Tier, string> = { 1: "text.secondary", 2: "info.main", 3: "#ffd84a" };

interface ResultsProps {
  ending: Ending;
  results: PartResult[];
  prompts: string[];
  /** Accepted answers for each prompt, grouped by quality (the list, plus the player's own). */
  answers: AnswerGroup[][];
  stats: Stats;
  nextResetAt: number;
  copied: boolean;
  onShare: () => void;
  onClose: () => void;
}

/** One part on the results screen; opens to show its prompt and some accepted answers. */
function ResultRow({
  part,
  result,
  prompt,
  answers,
}: {
  part: PartDef;
  result?: PartResult;
  prompt: string;
  answers: AnswerGroup[];
}) {
  const [open, setOpen] = useState(false);
  const ok = !!result?.attached;
  return (
    <ListItem
      disablePadding
      sx={{
        ...inset,
        flexDirection: "column",
        alignItems: "stretch",
        borderLeft: "4px solid",
        borderLeftColor: ok ? "success.main" : "error.main",
      }}
    >
      <ListItemButton
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        sx={{ px: 1.25, py: 0.9, gap: 1.25, alignItems: "center" }}
      >
        <Box component="span" sx={{ fontSize: 18, lineHeight: 1, width: 22, textAlign: "center" }}>
          {part.icon}
        </Box>
        <Typography component="span" sx={{ flex: 1, minWidth: 0, fontSize: { xs: 15, md: 16 } }}>
          {part.name}
        </Typography>
        <Typography
          component="span"
          sx={{ color: ok ? "primary.main" : "error.main", textAlign: "right", fontSize: { xs: 15, md: 16 } }}
        >
          {result?.answer ?? "—"}
        </Typography>
        {ok && isScored(part.id) && <TierChip tier={result?.tier ?? 1} />}
        <Box component="span" aria-hidden sx={{ color: "text.secondary", width: 12 }}>
          {open ? "▾" : "▸"}
        </Box>
      </ListItemButton>
      <Collapse in={open} unmountOnExit>
        <Box sx={{ px: 1.5, pb: 1.25 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {prompt}
          </Typography>
          {/* Focusable so the list can be scrolled with the arrow keys. */}
          <Box
            tabIndex={0}
            role="region"
            aria-label={`Accepted answers for ${part.name}`}
            sx={{ maxHeight: 260, overflowY: "auto", pr: 0.5 }}
          >
            {answers.map((g) => (
              <Box key={g.tier ?? 0} sx={{ mb: 1.25, "&:last-child": { mb: 0 } }}>
                {g.tier && (
                  <Typography
                    variant="label"
                    component="p"
                    sx={{ fontSize: 11, color: TIER_TEXT[g.tier], mb: 0.6, letterSpacing: 0.5 }}
                  >
                    {TIER_LABEL[g.tier].toUpperCase()} · {g.answers.length}
                  </Typography>
                )}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {g.answers.map((a) => (
                    <Chip
                      key={a}
                      size="small"
                      label={a}
                      sx={
                        a === result?.answer
                          ? {
                              bgcolor: "primary.main",
                              color: "primary.contrastText",
                              "&:hover": { bgcolor: "primary.main" },
                            }
                          : { bgcolor: "#241a38" }
                      }
                    />
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Collapse>
    </ListItem>
  );
}

/** A part's quality, by its TIER_LABEL name. */
function TierChip({ tier }: { tier: Tier }) {
  return (
    <Chip
      size="small"
      label={TIER_LABEL[tier]}
      sx={{ bgcolor: TIER_BG[tier], color: "text.primary", height: 22, "& .MuiChip-label": { px: 1 } }}
    />
  );
}
const TIER_BG: Record<Tier, string> = { 1: "#3b3355", 2: "#1d3f6e", 3: "#6b5210" };

export function ResultsDialog(p: ResultsProps) {
  const attached = p.results.filter((r) => r?.attached).length;
  const e = p.ending;
  return (
    <PixelDialog title={e.escaped ? "ESCAPED!" : "MISSION FAILED"} onClose={p.onClose}>
      <Stack sx={{ ...inset, alignItems: "center", textAlign: "center", gap: 0.75, px: 2, py: 2.25 }}>
        <Box sx={{ fontSize: 44, lineHeight: 1 }}>{e.emoji}</Box>
        <Typography variant="h2" component="p">
          {e.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {e.text}
        </Typography>
        <Typography variant="label" component="p" sx={{ mt: 0.5, color: "info.main" }}>
          {attached}/7 PARTS · {STAGE_EMOJI[e.stage]} {STAGE_LABEL[e.stage].toUpperCase()}
        </Typography>
      </Stack>
      {/* aria-live: screen readers announce "COPIED!" */}
      <Button fullWidth sx={{ mt: 2 }} onClick={p.onShare} aria-live="polite">
        {p.copied ? "COPIED!" : "SHARE RESULT"}
      </Button>
      <NextPuzzle to={p.nextResetAt} />
      <Box sx={{ mt: 2.5 }}>
        <Kicker>YOUR ROCKET · OPEN A PART FOR ANSWERS</Kicker>
        <List disablePadding sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
          {PARTS.map((part, i) => (
            <ResultRow
              key={part.id}
              part={part}
              result={p.results[i]}
              prompt={p.prompts[i]}
              answers={p.answers[i] ?? []}
            />
          ))}
        </List>
      </Box>
      <Box sx={{ mt: 2.5 }}>
        <Kicker>FLIGHT LOG</Kicker>
        <StatsView stats={p.stats} highlight={e.stage} />
      </Box>
    </PixelDialog>
  );
}
