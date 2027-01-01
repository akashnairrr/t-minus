"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Box, Button, ButtonBase, Container, InputBase, Paper, Stack, Typography } from "@mui/material";
import { C, RADIUS } from "@/app/colors";
import * as audio from "@/lib/audio";
import { loadSettings, saveSettings, type Settings } from "@/lib/storage";
import { CODE_LENGTH, isRoomCode, MAX_PLAYERS, MIN_PLAYERS, type RoomView } from "@/lib/party/protocol";
import SoundMenu from "../SoundMenu";
import SiteFooter from "../SiteFooter";
import { HEAD, Kicker } from "../PhaseCards";
import Circle from "./Circle";
import { JoinCard, LobbyCard, OverCard, Rules, TurnCard } from "./Cards";
import { SERVER_URL, useRoom } from "./useRoom";

const codeFromUrl = () => {
  const code = new URLSearchParams(location.search).get("room")?.toUpperCase() ?? "";
  return isRoomCode(code) ? code : null;
};

// Rendered only in the browser (see PartyLoader.tsx), so it can read the address while initialising.
export default function Party() {
  const [code, setCode] = useState(codeFromUrl);
  const [settings, setSettings] = useState<Settings>(() => {
    const s = loadSettings();
    audio.setVolume(s.volume);
    audio.setSfx(s.sfx);
    audio.setMusic(s.music);
    return s;
  });

  const enter = useCallback((next: string | null) => {
    history.replaceState(null, "", next ? `?room=${next}` : location.pathname);
    setCode(next);
  }, []);

  function change(patch: Partial<Settings>) {
    const s = { ...settings, ...patch };
    setSettings(s);
    saveSettings(s);
    audio.unlockAudio();
    audio.setVolume(s.volume);
    audio.setSfx(s.sfx);
    audio.setMusic(s.music);
  }

  return (
    <Container
      maxWidth={false}
      onPointerDown={() => audio.unlockAudio()}
      sx={{
        maxWidth: { xs: 600, md: 1120 },
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        gap: { xs: 1.5, md: 2.5 },
        px: { xs: 2, md: 5 },
        py: { xs: 1.5, md: 2.5 },
      }}
    >
      <Stack component="header" direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
        <Box>
          <Box
            component={Link}
            href="/"
            aria-label="T-Minus: back to the daily puzzle"
            sx={{
              fontFamily: "var(--font-logo)",
              fontSize: { xs: 16, md: 22 },
              color: "#fbbf24",
              letterSpacing: 2,
              textDecoration: "none",
              textShadow: "3px 3px 0 #9c221c, 6px 6px 0 #2a0b14",
            }}
          >
            T-MINUS
          </Box>
          <Typography sx={{ color: C.muted, fontWeight: 500, fontSize: { xs: 13, md: 15 }, mt: 0.75 }}>
            PARTY MODE
          </Typography>
        </Box>
        <SoundMenu
          volume={settings.volume}
          sfx={settings.sfx}
          music={settings.music}
          onVolume={(volume) => change({ volume })}
          onVolumeSet={(volume) => {
            change({ volume });
            audio.sfx("accept");
          }}
          onToggleSfx={() => change({ sfx: !settings.sfx })}
          onToggleMusic={() => change({ music: !settings.music })}
          button={{ width: 42, height: 42 }}
        />
      </Stack>

      <Box
        component="main"
        sx={{ flex: "1 0 auto", display: "flex", flexDirection: "column", justifyContent: "center" }}
      >
        {!SERVER_URL ? (
          <Notice title="Party mode isn't switched on yet" />
        ) : code ? (
          <Room key={code} code={code} onLeave={() => enter(null)} />
        ) : (
          <Start onEnter={enter} />
        )}
      </Box>
      <SiteFooter />
    </Container>
  );
}

const narrow = { width: "100%", maxWidth: 520, mx: "auto", p: { xs: 2, md: 3.25 } };

function Notice({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Paper sx={narrow} role="status">
      <Typography variant="h1" sx={HEAD}>
        {title}
      </Typography>
      {children}
    </Paper>
  );
}

/** No room yet: make one, or type the code of a friend's. */
function Start({ onEnter }: { onEnter: (code: string) => void }) {
  const [size, setSize] = useState(4);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  async function create() {
    setBusy(true);
    setFailed(null);
    try {
      const res = await fetch(`${SERVER_URL}/party/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ size }),
        signal: AbortSignal.timeout(10_000),
      });
      const data = (await res.json()) as { code?: string };
      if (res.ok && data.code && isRoomCode(data.code)) return onEnter(data.code);
      setFailed(res.status === 429 ? "Too many rooms at once. Try again in a minute." : "Couldn't make a room.");
    } catch {
      setFailed("Couldn't reach the party server.");
    }
    setBusy(false);
  }

  const code = typed.toUpperCase().trim();
  return (
    <Paper sx={narrow}>
      <Kicker>PASS THE LEAKING FUEL CELL</Kicker>
      <Typography variant="h1" sx={HEAD}>
        Play with friends
      </Typography>
      <Rules />
      <Typography variant="label" component="p" id="size" sx={{ color: C.inkSoft, mt: 2.25, mb: 0.75 }}>
        HOW MANY PLAYERS?
      </Typography>
      <Box
        role="group"
        aria-labelledby="size"
        sx={{ display: "grid", gridTemplateColumns: "repeat(9, 1fr)", gap: 0.5 }}
      >
        {Array.from({ length: MAX_PLAYERS - MIN_PLAYERS + 1 }, (_, i) => i + MIN_PLAYERS).map((n) => (
          <ButtonBase
            key={n}
            aria-pressed={size === n}
            onClick={() => setSize(n)}
            sx={{
              height: 40,
              fontFamily: "inherit",
              fontSize: 17,
              fontWeight: 700,
              borderRadius: `${RADIUS}px`,
              border: `2px solid ${size === n ? C.gold : C.fieldLine}`,
              bgcolor: size === n ? C.gold : C.field,
              color: size === n ? C.onBright : C.ink,
              "&.Mui-focusVisible": { outline: "3px solid var(--focus)", outlineOffset: 2 },
            }}
          >
            {n}
          </ButtonBase>
        ))}
      </Box>
      <Button fullWidth sx={{ mt: 1.75 }} disabled={busy} onClick={create}>
        {busy ? "Making your room…" : "Make a private room"}
      </Button>
      {failed && (
        <Typography color="error" role="alert" sx={{ mt: 1 }}>
          {failed}
        </Typography>
      )}
      <Typography variant="label" component="p" sx={{ color: C.inkSoft, mt: 2.5, mb: 0.75 }}>
        OR JOIN ONE
      </Typography>
      <Stack
        component="form"
        direction="row"
        sx={{ gap: 1.25 }}
        onSubmit={(e) => {
          e.preventDefault();
          if (isRoomCode(code)) onEnter(code);
        }}
      >
        <InputBase
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="Room code"
          sx={{ flex: 1, minWidth: 0 }}
          slotProps={{
            input: {
              maxLength: CODE_LENGTH,
              "aria-label": "Room code",
              autoComplete: "off",
              autoCapitalize: "characters",
              spellCheck: false,
            },
          }}
        />
        <Button type="submit" color="secondary" disabled={!isRoomCode(code)}>
          Join
        </Button>
      </Stack>
    </Paper>
  );
}

/** Ticks the clock between the server's messages. */
function useClock(state: RoomView | null, deadline: number) {
  const [now, setNow] = useState(() => Date.now());
  const running = state?.phase === "playing" && !state.turn?.checking;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [running]);
  if (!state?.turn) return 0;
  return state.turn.checking ? state.turn.msLeft : Math.max(0, Math.min(state.turn.msLeft, deadline - now));
}

/** A sound for each thing that happens, and for your turn coming round. */
function useSounds(state: RoomView | null, msLeft: number) {
  const heard = useRef<number | null>(null);
  const event = state?.event;
  useEffect(() => {
    // what happened before this player arrived is old news
    if (heard.current === null && state) heard.current = event?.n ?? 0;
    if (!event || event.n === heard.current) return;
    heard.current = event.n;
    if (event.kind === "accepted") audio.sfx(event.tier === 3 ? "perfect" : event.tier === 2 ? "good" : "accept");
    else if (event.kind === "timeout") audio.sfx("explode");
    else if (event.kind === "miss") audio.sfx("reject");
  }, [state, event]);

  const turn = state?.turn;
  const mine = Boolean(turn && turn.seat === state?.you);
  useEffect(() => {
    if (mine) audio.sfx("go");
  }, [mine, turn?.n]);

  const secs = Math.ceil(msLeft / 1000);
  useEffect(() => {
    if (turn && secs > 0 && secs <= 3) audio.sfx("tick");
  }, [secs, turn?.n]); // eslint-disable-line react-hooks/exhaustive-deps

  const phase = state?.phase;
  useEffect(() => {
    if (phase === "playing") audio.startMusic();
    else audio.stopMusic();
    if (phase === "over") audio.sfx("success");
    return () => audio.stopMusic();
  }, [phase]);
}

function Room({ code, onLeave }: { code: string; onLeave: () => void }) {
  const { state, deadline, link, error, feedback, send } = useRoom(code);
  const msLeft = useClock(state, deadline);
  useSounds(state, msLeft);

  const answer = useCallback((turn: number, text: string) => send({ type: "answer", turn, text }), [send]);
  const leave = () => {
    send({ type: "leave" });
    onLeave();
  };
  const back = (
    <Button fullWidth sx={{ mt: 2 }} onClick={onLeave}>
      Back to party mode
    </Button>
  );

  if (link === "no-room")
    return (
      <Notice title="That room has closed">
        <Typography sx={{ mt: 1 }}>Check the code, or make a new one.</Typography>
        {back}
      </Notice>
    );
  if (link === "replaced")
    return (
      <Notice title="You're playing in another tab">
        <Typography sx={{ mt: 1 }}>This one has stepped aside.</Typography>
        {back}
      </Notice>
    );
  if (!state)
    return (
      <Notice title={link === "lost" ? "Can't reach the room. Trying again…" : "Connecting…"}>
        {link === "lost" && back}
      </Notice>
    );

  const waiting = state.phase === "lobby" ? [] : state.seats.filter((s) => s.status === "waiting");
  return (
    <>
      {link === "lost" && (
        <Typography role="alert" align="center" color="error" sx={{ mb: 1, fontWeight: 700 }}>
          Connection lost. Getting your seat back…
        </Typography>
      )}
      {!state.you ? (
        <Paper sx={narrow}>
          <JoinCard state={state} error={error} onJoin={(name, avatar) => send({ type: "join", name, avatar })} />
        </Paper>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) 440px" },
            gap: { xs: 1.5, md: 3.5 },
            alignItems: "center",
          }}
        >
          {/* The card comes first, so a phone's keyboard doesn't cover the prompt. */}
          <Paper sx={{ p: { xs: 2, md: 3.25 }, order: { md: 1 }, minWidth: 0 }}>
            {state.phase === "lobby" && (
              <LobbyCard state={state} onStart={() => send({ type: "start" })} onLeave={leave} />
            )}
            {state.phase === "playing" && state.turn && (
              <TurnCard state={state} msLeft={msLeft} feedback={feedback} onAnswer={answer} onLeave={leave} />
            )}
            {state.phase === "over" && (
              <OverCard state={state} onAgain={() => send({ type: "again" })} onLeave={leave} />
            )}
          </Paper>
          <Box sx={{ minWidth: 0 }}>
            <Circle state={state} msLeft={msLeft} />
            {waiting.length > 0 && (
              <Typography align="center" sx={{ color: C.muted, fontSize: 14 }}>
                In the next match: {waiting.map((s) => s.name).join(", ")}
              </Typography>
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
