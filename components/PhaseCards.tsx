"use client";
import { useRef, useEffect } from "react";
import { Box, Button, Chip, InputBase, Stack, Typography } from "@mui/material";
import Link from "next/link";
import type { PartDef } from "@/lib/parts";
import { type Ending } from "@/lib/scoring";
import type { PartResult } from "@/lib/types";
import { C } from "@/app/colors";
import { NextPuzzle } from "./Countdown";
import { PartIcon } from "./icons";
import TierBadge from "./TierBadge";
import TimerBar from "./TimerBar";

/** The big line of a card: a prompt, a part's name, an ending. */
export const HEAD = { fontSize: { xs: 25, md: 33 }, "@media (max-height: 700px)": { fontSize: 22 } } as const;

export function Kicker({ children, color = "info.main" }: { children: React.ReactNode; color?: string }) {
  return (
    <Typography variant="label" component="p" sx={{ color, fontSize: { xs: 12, md: 14 }, mb: 0.75 }}>
      {children}
    </Typography>
  );
}

function PartHeading({ part, index }: { part: PartDef; index: number }) {
  return (
    <Kicker>
      PART {index + 1} OF 7 · {part.name.toUpperCase()}
    </Kicker>
  );
}

/** The way into party mode while it is new: above the card on the screens that aren't mid-run. */
export function PartyBanner() {
  return (
    <Button
      component={Link}
      href="/party/"
      fullWidth
      sx={{
        minHeight: 48,
        gap: 1.25,
        // one line, even on a small phone
        px: 1.5,
        fontSize: { xs: 15, md: 17 },
        color: C.ink,
        bgcolor: C.inset,
        borderColor: C.gold,
        "&:hover": { bgcolor: C.field },
      }}
    >
      <Box
        component="span"
        sx={{ px: 0.75, borderRadius: 1, fontSize: 12, letterSpacing: 1, color: C.onBright, bgcolor: C.gold }}
      >
        BETA
      </Box>
      Party mode: play with friends
    </Button>
  );
}

export function IntroCard({ category, onStart }: { category: string; onStart: () => void }) {
  return (
    <>
      <Kicker>EARTH HAS HOURS LEFT</Kicker>
      <Typography variant="h1" sx={HEAD}>
        Build the rocket. Get off the planet.
      </Typography>
      <Typography sx={{ my: 1.25 }}>
        Today&apos;s category is <strong>{category}</strong>. Seven prompts, seven parts, 25 seconds each. Every answer
        must be new: <strong>no repeats</strong>.
      </Typography>
      {/* The main button of each card takes focus as the card appears, so keyboard players keep pressing Enter. */}
      <Button fullWidth autoFocus sx={{ mt: 0.75 }} onClick={onStart}>
        Start build
      </Button>
    </>
  );
}

export function LeadInCard({ part, index, secondsLeft }: { part: PartDef; index: number; secondsLeft: number }) {
  return (
    <>
      <PartHeading part={part} index={index} />
      <Typography variant="h1" component="p" sx={{ fontSize: 60, lineHeight: 1, my: 1.5 }}>
        {secondsLeft || "Go!"}
      </Typography>
      <Typography color="text.secondary">Prompt incoming…</Typography>
    </>
  );
}

interface AnswerProps {
  part: PartDef;
  index: number;
  prompt: string;
  msLeft: number;
  total: number;
  input: string;
  busy: boolean;
  feedback: { kind: "bad" | "info"; text: string } | null;
  suggestion: string | null;
  usedAnswers: string[];
  onInput: (v: string) => void;
  onSubmit: (v: string) => void;
}

export function AnswerCard(p: AnswerProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, [p.feedback]);
  return (
    <>
      <PartHeading part={p.part} index={p.index} />
      <Typography variant="h1" component="h2" sx={HEAD}>
        {p.prompt}
      </Typography>

      <TimerBar msLeft={p.msLeft} total={p.total} lowAt={8} />

      <Stack
        component="form"
        direction="row"

        onSubmit={(e) => {
          e.preventDefault();
          p.onSubmit(p.input);
        }}
        sx={{ gap: 1.25 }}
      >
        <InputBase
          inputRef={ref}
          autoFocus
          value={p.input}
          onChange={(e) => p.onInput(e.target.value)}
          placeholder="Type your answer"
          sx={{ flex: 1, minWidth: 0 }}
          slotProps={{
            input: {
              autoComplete: "off",
              autoCorrect: "off",
              autoCapitalize: "off",
              spellCheck: false,
              maxLength: 60,
              enterKeyHint: "send",
              "aria-label": "Your answer",
            },
          }}
        />
        <Button type="submit" disabled={p.busy || !p.input.trim()}>
          Send
        </Button>
      </Stack>

      <Stack
        direction="row"
        sx={{ flexWrap: "wrap", alignItems: "center", gap: 1.25, minHeight: 34, mt: 1.5 }}
        aria-live="polite"
      >
        {p.feedback && (
          <Typography sx={{ fontWeight: 500 }} color={p.feedback.kind === "bad" ? "error" : "text.secondary"}>
            {p.feedback.text}
          </Typography>
        )}
        {p.suggestion && (
          <Chip
            clickable
            onClick={() => p.onSubmit(p.suggestion!)}
            label={
              <>
                Did you mean <strong>{p.suggestion}</strong>?
              </>
            }
          />
        )}
      </Stack>

      {p.usedAnswers.length > 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontSize: 13 }}>
          Used: {p.usedAnswers.join(", ")}
        </Typography>
      )}
    </>
  );
}

interface ResolvedProps {
  part: PartDef;
  result: PartResult;
  last: boolean;
  onNext: () => void;
  onLaunch: () => void;
}

export function ResolvedCard({ part, result, last, onNext, onLaunch }: ResolvedProps) {
  const tier = result.attached ? result.tier : undefined;
  return (
    <Box>
      {!result.attached ? (
        <Kicker color="error.main">PART MISSED ✕</Kicker>
      ) : (
        <Kicker color="success.main">PART ATTACHED ✓</Kicker>
      )}
      <Stack direction="row" sx={{ alignItems: "center", gap: 1.25, mb: 1 }}>
        <PartIcon part={part.id} size={44} look={result.attached ? "lit" : "missed"} />
        <Typography variant="h1" component="h2" sx={HEAD}>
          {part.name}
        </Typography>
      </Stack>
      {result.attached ? (
        <Stack direction="row" sx={{ flexWrap: "wrap", alignItems: "center", columnGap: 1.25, rowGap: 0.5 }}>
          <Typography>
            Accepted: <strong>{result.answer}</strong>
          </Typography>
          {tier && <TierBadge tier={tier} stamp />}
        </Stack>
      ) : (
        <Typography color="text.secondary">The rocket will have to fly without it.</Typography>
      )}
      {last ? (
        <Button
          fullWidth
          autoFocus
          color="secondary"
          sx={{ mt: 1.75, animation: "nudge 1.2s ease-in-out infinite" }}
          onClick={onLaunch}
        >
          Launch 🚀
        </Button>
      ) : (
        <Button fullWidth autoFocus sx={{ mt: 1.75 }} onClick={onNext}>
          Next part
        </Button>
      )}
    </Box>
  );
}

export function LaunchCard() {
  return (
    <>
      <Kicker>LAUNCH SEQUENCE</Kicker>
      <Typography variant="h1" component="p" sx={HEAD}>
        All eyes on the sky…
      </Typography>
    </>
  );
}

interface DoneProps {
  ending: Ending;
  nextResetAt: number;
  endless: boolean;
  onResults: () => void;
  onWatchAgain: () => void;
  onPlayAgain: () => void;
}

export function DoneCard({ ending, nextResetAt, endless, onResults, onWatchAgain, onPlayAgain }: DoneProps) {
  const escaped = ending.escaped;
  return (
    <>
      <Kicker color={escaped ? "success.main" : "error.main"}>
        {escaped ? "YOU ESCAPED EARTH" : "FAILED TO ESCAPE"}
      </Kicker>
      <Typography variant="h1" component="h2" sx={HEAD}>
        {ending.emoji} {ending.title}
      </Typography>
      <Button fullWidth autoFocus sx={{ mt: 1.75 }} onClick={onResults}>
        See results
      </Button>
      {endless ? (
        <Button fullWidth color="secondary" sx={{ mt: 1.75 }} onClick={onPlayAgain}>
          Play again
        </Button>
      ) : (
        <>
          <Box sx={{ textAlign: "center", mt: 1.5 }}>
            <Button
              size="small"
              sx={{ bgcolor: "transparent", color: C.ink, borderColor: C.fieldLine, "&:hover": { bgcolor: C.inset } }}
              onClick={onWatchAgain}
            >
              Watch again
            </Button>
          </Box>
          <NextPuzzle to={nextResetAt} />
        </>
      )}
    </>
  );
}
