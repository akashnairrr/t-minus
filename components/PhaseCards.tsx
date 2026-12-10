"use client";
import { useRef, useEffect } from "react";
import { Box, Button, Chip, InputBase, LinearProgress, Stack, Typography } from "@mui/material";
import { STAGE_EMOJI, STAGE_LABEL, type PartDef, type Stage } from "@/lib/parts";
import type { PartResult } from "@/lib/types";
import { NextPuzzle } from "./Countdown";

export function Kicker({ children, color = "info.main" }: { children: React.ReactNode; color?: string }) {
  return (
    <Typography variant="pixel" component="p" sx={{ color, mb: 0.75 }}>
      {children}
    </Typography>
  );
}

function PartHeading({ part, index }: { part: PartDef; index: number }) {
  return (
    <Kicker>
      PART {index + 1}/7 · {part.name.toUpperCase()}
    </Kicker>
  );
}

export function IntroCard({ category, number, onStart }: { category: string; number: number; onStart: () => void }) {
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return (
    <Stack sx={{ alignItems: "center", textAlign: "center", py: { xs: 1.5, md: 4 } }}>
      <Kicker>Earth has hours left</Kicker>
      <Typography variant="h1" sx={{ fontSize: { xs: 26, md: 34 }, my: 1.5, maxWidth: 420 }}>
        Build the rocket. Get off the planet.
      </Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 400 }}>
        Today&apos;s category is{" "}
        <Box component="strong" sx={{ color: "primary.main", fontWeight: 600 }}>
          {category}
        </Box>
        . Seven prompts, seven parts, 25 seconds each. Every answer must be new:{" "}
        <Box component="strong" sx={{ color: "primary.main", fontWeight: 600 }}>
          no repeats
        </Box>
        .
      </Typography>
      <Button sx={{ mt: 3.5, minWidth: 220 }} onClick={onStart}>
        Start build
      </Button>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2.5 }}>
        {date} · No. {number}
      </Typography>
    </Stack>
  );
}

export function LeadInCard({ part, index, secondsLeft }: { part: PartDef; index: number; secondsLeft: number }) {
  return (
    <>
      <PartHeading part={part} index={index} />
      <Typography variant="h1" component="p" color="primary" sx={{ fontSize: 48, my: 2 }}>
        {secondsLeft || "GO"}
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
  const secs = Math.ceil(p.msLeft / 1000);
  const low = secs <= 8;
  return (
    <>
      <PartHeading part={p.part} index={p.index} />
      <Typography sx={{ fontSize: { xs: 26, md: 30 }, lineHeight: 1.1, minHeight: "2.2em" }}>{p.prompt}</Typography>

      <Stack direction="row" sx={{ alignItems: "center", gap: 1.5, my: 1.5 }} aria-label={`${secs} seconds left`}>
        <LinearProgress
          variant="determinate"
          value={(p.msLeft / p.total) * 100}
          color={low ? "error" : "success"}
          sx={{
            flex: 1,
            "& .MuiLinearProgress-bar": { transition: "none" },
            // segment the bar into 25 one-second cells
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              background: "repeating-linear-gradient(to right, transparent 0 calc(4% - 2px), #000 calc(4% - 2px) 4%)",
            },
          }}
        />
        <Typography
          variant="pixel"
          sx={{
            fontSize: 16,
            minWidth: "2.5ch",
            textAlign: "right",
            color: low ? "error.main" : "text.primary",
            animation: low ? "pixelPulse 0.5s steps(2) infinite" : undefined,
          }}
        >
          {String(secs).padStart(2, "0")}
        </Typography>
      </Stack>

      <Stack
        component="form"
        direction="row"

        onSubmit={(e) => {
          e.preventDefault();
          p.onSubmit(p.input);
        }}
        sx={{ gap: 1.5 }}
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
          SEND
        </Button>
      </Stack>

      <Stack
        direction="row"
        sx={{ flexWrap: "wrap", alignItems: "center", gap: 1.25, minHeight: 34, mt: 1.25 }}
        aria-live="polite"
      >
        {p.feedback && (
          <Typography color={p.feedback.kind === "bad" ? "error" : "text.secondary"}>{p.feedback.text}</Typography>
        )}
        {p.suggestion && (
          <Chip
            clickable
            onClick={() => p.onSubmit(p.suggestion!)}
            label={
              <>
                Did you mean{" "}
                <Box component="strong" sx={{ color: "primary.main", fontWeight: 400 }}>
                  {p.suggestion}
                </Box>
                ?
              </>
            }
          />
        )}
      </Stack>

      {p.usedAnswers.length > 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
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
  return (
    <>
      {result.attached ? (
        <Kicker color="success.main">PART ATTACHED ✓</Kicker>
      ) : (
        <Kicker color="error.main">PART MISSING ✕</Kicker>
      )}
      <Typography sx={{ fontSize: 28, my: 0.75 }}>
        {part.icon} {part.name}
      </Typography>
      {result.attached ? (
        <Typography>
          Accepted:{" "}
          <Box component="strong" sx={{ color: "primary.main", fontWeight: 400 }}>
            {result.answer}
          </Box>
        </Typography>
      ) : (
        <Typography color="text.secondary">The rocket will have to fly without it.</Typography>
      )}
      {last ? (
        <Button
          fullWidth
          color="secondary"
          sx={{ mt: 1.75, animation: "pixelPulse 1s steps(2) infinite" }}
          onClick={onLaunch}
        >
          🚀 LAUNCH
        </Button>
      ) : (
        <Button fullWidth sx={{ mt: 1.75 }} onClick={onNext}>
          NEXT PART ▸
        </Button>
      )}
    </>
  );
}

export function LaunchCard() {
  return (
    <>
      <Kicker>LAUNCH SEQUENCE</Kicker>
      <Typography color="text.secondary">All eyes on the sky…</Typography>
    </>
  );
}

interface DoneProps {
  stage: Stage;
  nextResetAt: number;
  endless: boolean;
  onResults: () => void;
  onPlayAgain: () => void;
}

export function DoneCard({ stage, nextResetAt, endless, onResults, onPlayAgain }: DoneProps) {
  const escaped = stage === "escaped";
  return (
    <>
      <Kicker color={escaped ? "success.main" : "error.main"}>
        {escaped ? "YOU ESCAPED EARTH" : "FAILED TO ESCAPE"}
      </Kicker>
      <Typography sx={{ fontSize: 28, my: 0.75 }}>
        {STAGE_EMOJI[stage]} {escaped ? "Escaped" : `Reached: ${STAGE_LABEL[stage]}`}
      </Typography>
      <Button fullWidth sx={{ mt: 1.75 }} onClick={onResults}>
        SEE RESULTS
      </Button>
      {endless ? (
        <Button fullWidth sx={{ mt: 1.75 }} onClick={onPlayAgain}>
          PLAY AGAIN ▸
        </Button>
      ) : (
        <NextPuzzle to={nextResetAt} />
      )}
    </>
  );
}
