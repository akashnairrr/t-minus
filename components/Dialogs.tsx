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
import { C, RADIUS, TIER_COLOR } from "@/app/colors";
import { SKY } from "@/lib/scene/palette";
import { NextPuzzle } from "./Countdown";
import { LineIcon, PartIcon } from "./icons";
import { Kicker } from "./PhaseCards";
import TierBadge from "./TierBadge";

function GameDialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <Dialog open onClose={onClose} scroll="paper" aria-label={title}>
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", pr: 2, pt: 0.5 }}>
        <DialogTitle>{title}</DialogTitle>
        <IconButton aria-label="Close" onClick={onClose}>
          <LineIcon name="close" />
        </IconButton>
      </Stack>
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}

/** A panel sunk into the card. */
const inset = { bgcolor: C.inset, border: `2px solid ${C.insetLine}`, borderRadius: `${RADIUS}px` } as const;

const Em = ({ children }: { children: React.ReactNode }) => (
  <Box component="strong" sx={{ color: "text.primary" }}>
    {children}
  </Box>
);

const RULES: [string, React.ReactNode][] = [
  ["One theme", "Each part comes with a prompt. All of today's prompts share one theme."],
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
      On every part, your answer decides how good the part is. The answer everyone thinks of first gets you a{" "}
      <Em>{TIER_LABEL[1]}</Em> part. A less common one builds a <Em>{TIER_LABEL[2]}</Em> part, and a rare one a{" "}
      <Em>{TIER_LABEL[3]}</Em> part. Better parts fly you further.
    </>,
  ],
  [
    "Every part matters",
    "Miss a part and the rocket won't escape. Some prompts rule something out, so read each one to the end.",
  ],
];

/** A small round badge holding a number. */
function StepBadge({ n }: { n: number }) {
  return (
    <Box
      sx={{
        width: 30,
        height: 30,
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        bgcolor: C.gold,
        color: C.onBright,
        fontWeight: 700,
        fontSize: 15,
        borderRadius: "50%",
        border: `2px solid ${C.ink}`,
      }}
    >
      {n}
    </Box>
  );
}

export function HelpDialog({ onClose }: { onClose: () => void }) {
  return (
    <GameDialog title="How to play" onClose={onClose}>
      <Typography sx={{ mb: 2 }}>Earth is about to explode. Build a rocket from 7 parts and escape.</Typography>
      <Stack component="ol" sx={{ gap: 1.75, p: 0, m: 0, listStyle: "none" }}>
        {RULES.map(([head, text], i) => (
          <Stack component="li" key={head} direction="row" sx={{ gap: 1.5, alignItems: "flex-start" }}>
            <StepBadge n={i + 1} />
            <Box>
              <Typography variant="label" component="p" sx={{ fontSize: 16, letterSpacing: 0 }}>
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
              <PartIcon part={p.id} size={28} />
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
        One launch a day. A new puzzle arrives at midnight IST. <Link href="/faq/">More questions?</Link>
      </Typography>
      <Button fullWidth sx={{ mt: 1.5 }} onClick={onClose}>
        Got it
      </Button>
    </GameDialog>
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
            <Typography variant="label" sx={{ fontSize: 28, lineHeight: 1.1, letterSpacing: 0 }}>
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
                  fontWeight: hl ? 700 : 400,
                }}
              >
                {STAGE_EMOJI[s]} {STAGE_LABEL[s]}
              </Typography>
              <Box sx={{ ...inset, height: 26, p: "2px", borderRadius: 999, display: "flex" }}>
                <Box
                  sx={{
                    width: `${(n / max) * 100}%`,
                    minWidth: 24,
                    px: 0.75,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    fontSize: 14,
                    fontWeight: 700,
                    borderRadius: 999,
                    bgcolor: hl ? C.gold : TIER_COLOR[1],
                    color: C.onBright,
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
    <GameDialog title="Flight log" onClose={onClose}>
      <StatsView stats={stats} highlight={highlight} />
      <NextPuzzle to={nextResetAt} />
    </GameDialog>
  );
}

/** A prompt's accepted answers of one quality; `tier` is missing for prompts without tiers. */
export interface AnswerGroup {
  tier?: Tier;
  answers: string[];
}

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
        overflow: "hidden",
        borderColor: ok ? C.insetLine : C.red,
      }}
    >
      <ListItemButton
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        sx={{
          px: { xs: 1, sm: 1.25 },
          py: 0.9,
          gap: { xs: 0.9, sm: 1.25 },
          alignItems: "center",
          // the row clips its corners, so keep the focus outline inside
          "&:focus-visible": { outlineOffset: "-3px !important", borderRadius: "10px" },
        }}
      >
        <PartIcon part={part.id} size={32} look={ok ? "lit" : "missed"} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            component="span"
            sx={{ display: "block", fontSize: 13, lineHeight: 1.35, color: "text.secondary" }}
          >
            {part.name}
          </Typography>
          <Typography
            component="span"
            sx={{
              display: "block",
              fontSize: 16,
              lineHeight: 1.3,
              fontWeight: 700,
              color: ok ? "text.primary" : "error.main",
              overflowWrap: "anywhere",
            }}
          >
            {result?.answer ?? (ok ? "Built" : "Missed")}
          </Typography>
        </Box>
        {ok && isScored(part.id) && <TierBadge tier={result?.tier ?? 1} />}
        <Box
          component="span"
          sx={{
            color: "text.secondary",
            transition: "transform 0.15s",
            transform: open ? "rotate(180deg)" : undefined,
          }}
        >
          <LineIcon name="chevron" size={16} />
        </Box>
      </ListItemButton>
      <Collapse in={open} unmountOnExit>
        <Box sx={{ px: 1.5, pb: 1.25 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {prompt}
          </Typography>
          <Typography sx={{ fontSize: 14, lineHeight: 1.4, fontWeight: 700, mb: 1 }}>
            These are just some examples, not the full list. Other answers can count too.
          </Typography>
          {/* Focusable so the list can be scrolled with the arrow keys. */}
          <Box
            tabIndex={0}
            role="region"
            aria-label={`Example answers for ${part.name}`}
            sx={{ maxHeight: 260, overflowY: "auto", pr: 0.5 }}
          >
            {answers.map((g) => (
              <Box key={g.tier ?? 0} sx={{ mb: 1.25, "&:last-child": { mb: 0 } }}>
                {g.tier && (
                  <Typography component="p" sx={{ fontSize: 13, color: "text.secondary", mb: 0.75 }}>
                    <TierBadge tier={g.tier} /> {g.answers.length} {g.answers.length === 1 ? "example" : "examples"}
                  </Typography>
                )}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {g.answers.map((a) => (
                    <Chip
                      key={a}
                      size="small"
                      label={a}
                      sx={{
                        borderColor: a === result?.answer ? C.gold : C.insetLine,
                        bgcolor: a === result?.answer ? C.gold : undefined,
                        color: a === result?.answer ? C.onBright : undefined,
                        fontWeight: a === result?.answer ? 700 : undefined,
                        "&:hover": { bgcolor: a === result?.answer ? C.gold : C.field },
                      }}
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

export function ResultsDialog(p: ResultsProps) {
  const attached = p.results.filter((r) => r?.attached).length;
  const e = p.ending;
  return (
    <GameDialog title={e.escaped ? "Escaped!" : "Mission failed"} onClose={p.onClose}>
      <Stack
        sx={{
          alignItems: "center",
          textAlign: "center",
          gap: 0.75,
          px: 2,
          py: 2.25,
          color: C.text,
          borderRadius: `${RADIUS}px`,
          border: `2px solid ${C.line}`,
          // a strip of the sky: on fire behind an escape, dark over a failure
          background: e.escaped
            ? `linear-gradient(180deg, ${SKY[1][2]}, ${SKY[2][2]} 34%, ${SKY[3][2]} 74%, ${SKY[4][2]})`
            : `linear-gradient(180deg, ${SKY[0][1]}, ${SKY[2][1]} 45%, ${SKY[4][1]})`,
        }}
      >
        <Box sx={{ fontSize: 44, lineHeight: 1 }}>{e.emoji}</Box>
        <Typography variant="h2" component="p">
          {e.title}
        </Typography>
        <Typography variant="body2">{e.text}</Typography>
        <Typography variant="label" component="p" sx={{ mt: 0.5, color: C.gold }}>
          {attached}/7 PARTS · {STAGE_EMOJI[e.stage]} {STAGE_LABEL[e.stage].toUpperCase()}
        </Typography>
      </Stack>
      {/* aria-live: screen readers announce "Copied!" */}
      <Button fullWidth sx={{ mt: 2 }} onClick={p.onShare} aria-live="polite">
        {p.copied ? "Copied!" : "Share result"}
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
    </GameDialog>
  );
}
