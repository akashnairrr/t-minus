"use client";
import { useRef, useEffect } from "react";
import { Box, Button, Chip, InputBase, LinearProgress, Stack, Typography } from "@mui/material";
import type { PartDef } from "@/lib/parts";
import { TIER_LABEL, type Ending, type Tier } from "@/lib/scoring";
import type { PartResult } from "@/lib/types";
import { NextPuzzle } from "./Countdown";

export function Kicker({ children, color = "info.main" }: { children: React.ReactNode; color?: string }) {
  return (
    <Typography variant="label" component="p" sx={{ color, mb: 0.75 }}>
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

export function IntroCard({ category, onStart }: { category: string; onStart: () => void }) {
  return (
    <>
      <Kicker>EARTH HAS HOURS LEFT</Kicker>
      <Typography variant="h1" sx={{ fontSize: { xs: 21, md: 25 }, my: 1 }}>
        Build the rocket. Get off the planet.
      </Typography>
      <Typography sx={{ my: 1 }}>
        Today&apos;s category is{" "}
        <Box component="strong" sx={{ color: "primary.main", fontWeight: 400 }}>
          {category}
        </Box>
        . Seven prompts, seven parts, 25 seconds each. Every answer must be new:{" "}
        <Box component="strong" sx={{ color: "primary.main", fontWeight: 400 }}>
          no repeats
        </Box>
        .
      </Typography>
      {/* The main button of each card takes focus as the card appears, so keyboard players keep pressing Enter. */}
      <Button fullWidth autoFocus sx={{ mt: 1.75 }} onClick={onStart}>
        START BUILD
      </Button>
    </>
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
      <Typography sx={{ fontSize: { xs: 22, md: 26 }, lineHeight: 1.2 }}>{p.prompt}</Typography>

      <Stack direction="row" sx={{ alignItems: "center", gap: 1.5, my: 1.25 }} aria-label={`${secs} seconds left`}>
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
          variant="label"
          sx={{
            fontSize: 20,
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
  const tier = result.attached ? result.tier : undefined;
  return (
    <Box sx={{ position: "relative" }}>
      {tier === 3 && <Sparkles />}
      {!result.attached ? (
        <Kicker color="error.main">PART MISSING ✕</Kicker>
      ) : tier === 3 ? (
        <Kicker color="#ffd84a">★ {TIER_LABEL[3].toUpperCase()} PART ★</Kicker>
      ) : tier === 2 ? (
        <Kicker color="info.main">{TIER_LABEL[2].toUpperCase()} PART ✓</Kicker>
      ) : (
        <Kicker color="success.main">PART ATTACHED ✓</Kicker>
      )}
      <Typography sx={{ fontSize: 24, my: 0.75 }}>
        {part.icon} {part.name}
      </Typography>
      {result.attached ? (
        <Typography>
          Accepted:{" "}
          <Box component="strong" sx={{ color: "primary.main", fontWeight: 400 }}>
            {result.answer}
          </Box>
          {tier && (
            <>
              {" · "}
              <TierTag tier={tier} />
            </>
          )}
        </Typography>
      ) : (
        <Typography color="text.secondary">The rocket will have to fly without it.</Typography>
      )}
      {last ? (
        <Button
          fullWidth
          autoFocus
          color="secondary"
          sx={{ mt: 1.75, animation: "pixelPulse 1s steps(2) infinite" }}
          onClick={onLaunch}
        >
          🚀 LAUNCH
        </Button>
      ) : (
        <Button fullWidth autoFocus sx={{ mt: 1.75 }} onClick={onNext}>
          NEXT PART ▸
        </Button>
      )}
    </Box>
  );
}

/** The part's quality name: plain for the worst, glowing for better ones. */
function TierTag({ tier }: { tier: Tier }) {
  if (tier === 1)
    return (
      <Box component="span" sx={{ color: "text.secondary" }}>
        {TIER_LABEL[1]} part
      </Box>
    );
  const best = tier === 3;
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        px: 0.75,
        color: best ? "#1a0d05" : "#e0f4ff",
        bgcolor: best ? undefined : "#1d3f6e",
        backgroundImage: best ? "linear-gradient(100deg, #ffb347 20%, #fff3b0 50%, #ffb347 80%)" : undefined,
        backgroundSize: "200% 100%",
        animation: best
          ? "tierPop 0.5s steps(6) both, tierGlowBest 1.2s ease-in-out 0.5s 3, tierShine 1.6s linear 0.5s infinite"
          : "tierPop 0.4s steps(5) both, tierGlowGood 1s ease-in-out 0.4s 2",
      }}
    >
      {TIER_LABEL[tier]}
    </Box>
  );
}

/** Pixel stars that twinkle around the card for a best part. */
function Sparkles() {
  const spots = [
    [4, 8, 0],
    [88, 4, 0.3],
    [96, 46, 0.6],
    [70, 30, 0.15],
    [2, 70, 0.45],
    [50, 2, 0.75],
    [94, 82, 0.9],
  ];
  return (
    <Box aria-hidden sx={{ position: "absolute", inset: -6, pointerEvents: "none" }}>
      {spots.map(([x, y, d], i) => (
        <Box
          key={i}
          component="span"
          sx={{
            position: "absolute",
            left: `${x}%`,
            top: `${y}%`,
            color: i % 2 ? "#fff3b0" : "#ffd84a",
            fontSize: i % 3 ? 10 : 14,
            lineHeight: 1,
            animation: `tierTwinkle 1.1s steps(4) ${d}s 4 both`,
          }}
        >
          ✦
        </Box>
      ))}
    </Box>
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
  ending: Ending;
  nextResetAt: number;
  endless: boolean;
  onResults: () => void;
  onPlayAgain: () => void;
}

export function DoneCard({ ending, nextResetAt, endless, onResults, onPlayAgain }: DoneProps) {
  const escaped = ending.escaped;
  return (
    <>
      <Kicker color={escaped ? "success.main" : "error.main"}>
        {escaped ? "YOU ESCAPED EARTH" : "FAILED TO ESCAPE"}
      </Kicker>
      <Typography sx={{ fontSize: 24, my: 0.75 }}>
        {ending.emoji} {ending.title}
      </Typography>
      <Button fullWidth autoFocus sx={{ mt: 1.75 }} onClick={onResults}>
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
