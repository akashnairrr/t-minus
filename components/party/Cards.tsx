"use client";
import { useEffect, useRef, useState } from "react";
import { Box, Button, ButtonBase, Chip, InputBase, Stack, Typography } from "@mui/material";
import { C, RADIUS, TIER_COLOR } from "@/app/colors";
import { TIER_LABEL, type Tier } from "@/lib/scoring";
import {
  ANSWER_LENGTH,
  AVATARS,
  cleanName,
  MIN_PLAYERS,
  NAME_LENGTH,
  type JoinError,
  type RoomEvent,
  type RoomView,
} from "@/lib/party/protocol";
import { HEAD, Kicker } from "../PhaseCards";
import TimerBar from "../TimerBar";
import Avatar, { crewName } from "./Avatar";
import { load, ME_KEY, save, type Feedback } from "./useRoom";

/** Read out, not seen. */
const heardOnly = {
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
} as const;

/** A grade's name in its colour, which is how answers show their grade here. */
const Grade = ({ tier }: { tier: Tier }) => (
  <Box component="strong" sx={{ color: TIER_COLOR[tier] }}>
    {TIER_LABEL[tier]}
  </Box>
);

const quiet = { bgcolor: "transparent", color: C.ink, borderColor: C.fieldLine, "&:hover": { bgcolor: C.inset } };

const JOIN_ERRORS: Record<JoinError, string> = {
  full: "This room is full.",
  "name-taken": "Someone here already has that name.",
  "avatar-taken": "That crew member is taken. Pick another.",
  "bad-name": "Type a nickname.",
};

export function JoinCard({
  state,
  error,
  onJoin,
}: {
  state: RoomView;
  error: JoinError | null;
  onJoin: (name: string, avatar: number) => void;
}) {
  const [me] = useState(() => load<{ name: string; avatar: number }>(ME_KEY));
  const [name, setName] = useState(me?.name ?? "");
  const [picked, setPicked] = useState(me?.avatar ?? 0);
  const taken = new Set(state.seats.map((s) => s.avatar));
  const free = Array.from({ length: AVATARS }, (_, i) => i).filter((i) => !taken.has(i));
  const avatar = taken.has(picked) ? free[0] : picked;

  return (
    <Box
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!cleanName(name)) return;
        save(ME_KEY, { name: cleanName(name), avatar });
        onJoin(cleanName(name), avatar);
      }}
    >
      <Kicker>ROOM {state.code}</Kicker>
      <Typography variant="h1" sx={HEAD}>
        Join the crew
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1 }}>
        {state.seats.length ? `Here now: ${state.seats.map((s) => s.name).join(", ")}.` : "You're the first one here."}
        {state.phase === "playing" && " A match is on: you'll watch it and play in the next one."}
      </Typography>
      <InputBase
        fullWidth
        autoFocus
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your nickname"
        sx={{ mt: 1.75 }}
        slotProps={{ input: { maxLength: NAME_LENGTH, "aria-label": "Nickname", autoComplete: "off" } }}
      />
      <Typography variant="label" component="p" sx={{ color: C.inkSoft, mt: 1.75, mb: 0.75 }}>
        PICK YOUR CREW MEMBER
      </Typography>
      <Box
        role="group"
        aria-label="Crew member"
        sx={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 0.5 }}
      >
        {Array.from({ length: AVATARS }, (_, i) => (
          <ButtonBase
            key={i}
            disabled={taken.has(i)}
            aria-pressed={avatar === i}
            aria-label={`${crewName(i)}${taken.has(i) ? " (taken)" : ""}`}
            onClick={() => setPicked(i)}
            sx={{
              p: 0.5,
              borderRadius: `${RADIUS}px`,
              border: `2px solid ${avatar === i ? C.gold : "transparent"}`,
              bgcolor: avatar === i ? C.inset : "transparent",
              opacity: taken.has(i) ? 0.25 : 1,
              "&.Mui-focusVisible": { outline: "3px solid var(--focus)" },
            }}
          >
            <Avatar crew={i} />
          </ButtonBase>
        ))}
      </Box>
      {error && (
        <Typography color="error" role="alert" sx={{ mt: 1, fontWeight: 500 }}>
          {JOIN_ERRORS[error]}
        </Typography>
      )}
      <Button fullWidth type="submit" sx={{ mt: 1.75 }} disabled={!cleanName(name) || avatar === undefined}>
        Join
      </Button>
    </Box>
  );
}

export function LobbyCard({ state, onStart, onLeave }: { state: RoomView; onStart: () => void; onLeave: () => void }) {
  const [copied, setCopied] = useState(false);
  const here = state.seats.filter((s) => s.connected).length;
  const host = state.seats.find((s) => s.id === state.host);

  async function invite() {
    const url = `${location.origin}${location.pathname}?room=${state.code}`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: "T-Minus party", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* the player cancelled */
    }
  }

  return (
    <>
      <Kicker>
        ROOM CODE · {here} OF {state.size} HERE
      </Kicker>
      <Typography variant="h1" component="p" sx={{ fontSize: 48, letterSpacing: 8, lineHeight: 1.1 }}>
        {state.code}
      </Typography>
      <Button fullWidth color="secondary" sx={{ mt: 1.25 }} onClick={invite}>
        {copied ? "Link copied" : "Invite friends"}
      </Button>
      {state.you === state.host ? (
        <Button fullWidth sx={{ mt: 1.25 }} disabled={here < MIN_PLAYERS} onClick={onStart}>
          {here < MIN_PLAYERS ? "Waiting for one more" : "Start match"}
        </Button>
      ) : (
        <Typography align="center" sx={{ mt: 1.75 }} role="status">
          Waiting for <strong>{host?.name ?? "the host"}</strong> to start.
        </Typography>
      )}
      <Rules />
      <Box sx={{ textAlign: "center", mt: 1.25 }}>
        <Button size="small" sx={quiet} onClick={onLeave}>
          Leave room
        </Button>
      </Box>
    </>
  );
}

export function Rules() {
  return (
    <Box component="ul" sx={{ color: C.inkSoft, fontSize: 15, lineHeight: 1.5, pl: 2.5, mb: 0, mt: 1.75 }}>
      <li>The fuel cell goes clockwise. Whoever holds it answers the prompt, the same one all round.</li>
      <li>You get 10 seconds, one less each round, never under 4.</li>
      <li>
        A <Grade tier={2} /> answer adds 1 second to your next turn, <Grade tier={3} /> adds 2.
      </li>
      <li>Everyone has three lives. Let the clock run out and you lose one. Wrong tries are free.</li>
      <li>No answer can be used twice. Last one standing wins.</li>
    </Box>
  );
}

const FEEDBACK: Record<Feedback["kind"], string> = {
  rejected: "Not accepted. Try another.",
  repeat: "Already used. No repeats!",
  suggest: "Not quite.",
  slow: "Too many tries at once. Wait a moment.",
  "judge-down": "The judge didn't answer, so the turn starts over.",
};

/** What just happened, in a line everyone sees. */
export function lastMove(state: RoomView, event: RoomEvent | null) {
  const who = state.seats.find((s) => s.id === event?.seat);
  if (!event || !who) return null;
  const name = who.id === state.you ? "You" : who.name;
  switch (event.kind) {
    case "accepted":
      return (
        <>
          {name}: {/* the colour is the grade; screen readers are told it in words */}
          <Box component="strong" sx={{ color: event.tier && TIER_COLOR[event.tier] }}>
            {event.answer}
          </Box>
          {event.tier && <Box sx={heardOnly}> ({TIER_LABEL[event.tier]})</Box>}
        </>
      );
    case "timeout": {
      const you = who.id === state.you;
      const cost = who.lives ? "lost a life" : you ? "are out" : "is out";
      return `${name} ran out of time and ${cost}.`;
    }
    case "miss":
      return `${name} tried something that didn't count.`;
    case "restarted":
      return "The judge didn't answer: the turn starts over.";
    case "skipped":
      return "The judge is still away: the fuel cell moves on, no life lost.";
    case "left":
      return `${who.name} left.`;
  }
}

interface TurnProps {
  state: RoomView;
  msLeft: number;
  feedback: Feedback | null;
  onAnswer: (turn: number, text: string) => void;
  onLeave: () => void;
}

export function TurnCard({ state, msLeft, feedback, onAnswer, onLeave }: TurnProps) {
  const turn = state.turn!;
  const me = state.seats.find((s) => s.id === state.you);
  const holder = state.seats.find((s) => s.id === turn.seat);
  const mine = turn.seat === state.you;
  const [typed, setTyped] = useState({ turn: 0, text: "" });
  // what's in the box belongs to one turn
  const text = typed.turn === turn.n ? typed.text : "";
  const ref = useRef<HTMLInputElement>(null);
  const sentAtZero = useRef(0);
  const told = feedback?.turn === turn.n ? feedback : null;

  useEffect(() => {
    // without scrolling: the deck above would slide out of sight
    if (mine) ref.current?.focus({ preventScroll: true });
  }, [mine, turn.n]);

  // whatever is in the box as the clock hits zero gets one last check
  useEffect(() => {
    if (mine && !turn.checking && msLeft <= 150 && text.trim() && sentAtZero.current !== turn.n) {
      sentAtZero.current = turn.n;
      onAnswer(turn.n, text);
    }
  }, [mine, msLeft, text, turn.n, turn.checking, onAnswer]);

  const send = (answer: string) => {
    if (!mine || turn.checking || !answer.trim()) return;
    onAnswer(turn.n, answer);
    setTyped({ turn: turn.n, text: "" });
  };

  return (
    <>
      <Stack direction="row" sx={{ alignItems: "center", gap: 1, mb: 0.5 }}>
        {holder && <Avatar crew={holder.avatar} size={36} />}
        <Kicker color={mine ? "secondary.main" : "info.main"}>
          {mine ? "YOU HAVE THE FUEL CELL" : `${holder?.name.toUpperCase()} HAS THE FUEL CELL`}
        </Kicker>
      </Stack>
      <Typography variant="h1" component="h2" sx={{ ...HEAD, minHeight: "2.24em" }}>
        {turn.prompt}
      </Typography>
      <TimerBar msLeft={msLeft} total={turn.seconds * 1000} lowAt={3} />
      {me?.status === "in" ? (
        <Stack
          component="form"
          direction="row"
          onSubmit={(e) => {
            e.preventDefault();
            send(text);
          }}
          sx={{ gap: 1.25 }}
        >
          {/* Never disabled, so a phone's keyboard stays up between turns. */}
          <InputBase
            inputRef={ref}
            value={text}
            onChange={(e) => setTyped({ turn: turn.n, text: e.target.value })}
            placeholder={mine ? "Type your answer" : "Get ready…"}
            sx={{ flex: 1, minWidth: 0 }}
            slotProps={{
              input: {
                autoComplete: "off",
                autoCorrect: "off",
                autoCapitalize: "off",
                spellCheck: false,
                maxLength: ANSWER_LENGTH,
                enterKeyHint: "send",
                "aria-label": "Your answer",
              },
            }}
          />
          <Button type="submit" disabled={!mine || turn.checking || !text.trim()}>
            Send
          </Button>
        </Stack>
      ) : (
        <Typography color="text.secondary">
          {me?.status === "waiting" ? "You're in from the next match." : "You're out. Watch who makes it."}
        </Typography>
      )}
      <Stack
        direction="row"
        aria-live="polite"
        sx={{ flexWrap: "wrap", alignItems: "center", gap: 1.25, minHeight: 32, mt: 1 }}
      >
        {turn.checking ? (
          <Typography color="text.secondary">Checking… the clock is stopped.</Typography>
        ) : (
          told && (
            <Typography sx={{ fontWeight: 500 }} color={told.kind === "suggest" ? "text.secondary" : "error"}>
              {FEEDBACK[told.kind]}
            </Typography>
          )
        )}
        {mine && told?.kind === "suggest" && told.text && (
          <Chip
            clickable
            onClick={() => send(told.text!)}
            label={
              <>
                Did you mean <strong>{told.text}</strong>?
              </>
            }
          />
        )}
      </Stack>
      <Typography role="status" sx={{ minHeight: 24, color: C.inkSoft, fontSize: 15 }}>
        {lastMove(state, state.event)}
      </Typography>
      <Box sx={{ textAlign: "center", mt: 0.5 }}>
        <Button size="small" sx={quiet} onClick={onLeave}>
          Leave match
        </Button>
      </Box>
    </>
  );
}

export function OverCard({ state, onAgain, onLeave }: { state: RoomView; onAgain: () => void; onLeave: () => void }) {
  const winner = state.seats.find((s) => s.id === state.winner);
  const host = state.seats.find((s) => s.id === state.host);
  return (
    <>
      <Kicker color="success.main">LAST ONE STANDING</Kicker>
      <Typography variant="h1" component="h2" sx={{ ...HEAD, my: 1 }}>
        {!winner ? "Nobody made it." : winner.id === state.you ? "You win! 🚀" : `${winner.name} wins 🚀`}
      </Typography>
      <Typography color="text.secondary">{lastMove(state, state.event)}</Typography>
      {state.you === state.host ? (
        <Button fullWidth autoFocus sx={{ mt: 1.75 }} onClick={onAgain}>
          Play again
        </Button>
      ) : (
        <Typography align="center" sx={{ mt: 1.75 }} role="status">
          Waiting for <strong>{host?.name ?? "the host"}</strong> to set up another.
        </Typography>
      )}
      <Box sx={{ textAlign: "center", mt: 1.25 }}>
        <Button size="small" sx={quiet} onClick={onLeave}>
          Leave room
        </Button>
      </Box>
    </>
  );
}
