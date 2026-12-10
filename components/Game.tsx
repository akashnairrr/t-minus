"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import RocketScene from "./RocketScene";
import TopBar from "./TopBar";
import PartsTrack from "./PartsTrack";
import EndlessPanel from "./EndlessPanel";
import { AnswerCard, DoneCard, IntroCard, LaunchCard, LeadInCard, ResolvedCard } from "./PhaseCards";
import { HelpDialog, ResultsDialog, StatsDialog } from "./Dialogs";
import { PARTS, computeOutcome, type PartId, type Stage } from "@/lib/parts";
import type { PartResult, PublicPuzzle, RunState, Stats, ValidateMode, ValidateResponse } from "@/lib/types";
import { loadRun, loadSettings, loadStats, recordResult, saveRun, saveSettings, type Settings } from "@/lib/storage";
import { shareText } from "@/lib/share";
import * as audio from "@/lib/audio";
import { SET_IDS, publicPuzzle, puzzleById, setIdForDay, todayPuzzle } from "@/lib/puzzles";
import { getValidator, usesJudge } from "@/lib/validation";

const LEAD_IN = 3000;
const ANSWER_TIME = 25000;

type Feedback = { kind: "bad" | "info"; text: string } | null;
type ModalKind = "help" | "stats" | "results" | null;

function newRun(p: PublicPuzzle): RunState {
  return { puzzleNumber: p.number, setId: p.setId, phase: "intro", index: 0, results: [], used: [] };
}

/** Today's saved run; runs saved before sets existed get today's set. */
function loadDailyRun(p: PublicPuzzle): RunState {
  const r = loadRun(p.number);
  return r ? { ...r, setId: r.setId ?? setIdForDay(p.number) } : newRun(p);
}

/** Every accepted answer for each prompt, sorted, for the results screen. */
function acceptedAnswers(setId: string, results: PartResult[]): string[][] {
  const p = puzzleById(setId);
  return p.prompts.map((pr, i) => {
    const list = pr.accept.map((id) => p.entities[id].aliases[0]);
    // An answer the AI judge accepted isn't on the list; show it too.
    const mine = results[i]?.attached ? results[i].answer : undefined;
    if (mine && !list.includes(mine)) list.push(mine);
    return list.sort((a, b) => a.localeCompare(b));
  });
}

function attachedMap(run: RunState): Record<PartId, boolean> {
  const m = Object.fromEntries(PARTS.map((p) => [p.id, false])) as Record<PartId, boolean>;
  for (const r of run.results) if (r.attached) m[r.part] = true;
  return m;
}

/** Everything the game restores from localStorage when the page opens. */
function initialState() {
  const settings = loadSettings();
  const puzzle = todayPuzzle();
  let stats = loadStats(puzzle.number);
  let run = loadDailyRun(puzzle);
  // reloaded mid-launch: skip to the result
  if (run.phase === "launch") run = { ...run, phase: "done" };
  if (run.phase === "done" && run.stage) stats = recordResult(puzzle.number, run.stage);
  audio.setSfx(settings.sfx);
  audio.setMusic(settings.music);
  return { settings, puzzle, stats, run };
}

// Rendered only in the browser (see app/page.tsx), so it can read localStorage while initialising.
export default function Game() {
  const [init] = useState(initialState);
  const [puzzle, setPuzzle] = useState<PublicPuzzle>(init.puzzle);
  const [run, setRun] = useState<RunState>(init.run);
  const [stats, setStats] = useState<Stats>(init.stats);
  const [settings, setSettings] = useState<Settings>(init.settings);
  const [modal, setModal] = useState<ModalKind>(init.settings.seenHelp ? null : "help");
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  // While an answer is being checked the clock stops; this is when it stopped.
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [caption, setCaption] = useState<{ text: string; tone: string; key: number } | null>(null);
  const [launchKey, setLaunchKey] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  // Endless mode: hidden test mode, opened by clicking the logo 5 times.
  const [endless, setEndless] = useState(false);
  const [endlessPuzzle, setEndlessPuzzle] = useState(SET_IDS[0]);
  const [runId, setRunId] = useState(0);
  const endlessRef = useRef(false);
  const logoClicks = useRef<number[]>([]);
  const inflight = useRef(false);
  const timeoutPending = useRef(false);
  const lastTick = useRef(-1);
  // Latest values for timers and async callbacks.
  const runRef = useRef(run);
  const inputValRef = useRef(input);
  const tickRef = useRef<(t: number) => void>(() => {});
  useEffect(() => {
    runRef.current = run;
    inputValRef.current = input;
  });

  const update = useCallback((fn: (r: RunState) => RunState) => {
    setRun((prev) => {
      const next = fn(prev);
      if (!endlessRef.current) saveRun(next);
      runRef.current = next;
      return next;
    });
  }, []);

  // ---------- clock ----------
  // Runs every 100 ms while a prompt is counting down or being answered.
  function tick(t: number) {
    setNow(t);
    const r = runRef.current;
    if (r.phase === "countdown" && r.countdownEndsAt) {
      const left = Math.ceil((r.countdownEndsAt - t) / 1000);
      if (left !== lastTick.current && left > 0) {
        lastTick.current = left;
        audio.sfx("tick");
      }
      if (t >= r.countdownEndsAt) {
        lastTick.current = -1;
        audio.sfx("go");
        update((x) => ({ ...x, phase: "answering", deadline: x.countdownEndsAt! + ANSWER_TIME }));
      }
    }
    if (r.phase === "answering" && r.deadline) {
      const left = Math.ceil((r.deadline - t) / 1000);
      if (left <= 5 && left > 0 && left !== lastTick.current) {
        lastTick.current = left;
        audio.sfx("tick");
      }
      if (t >= r.deadline && !timeoutPending.current && !inflight.current) {
        timeoutPending.current = true;
        if (!inflight.current) void handleTimeout();
      }
    }
  }
  useEffect(() => {
    tickRef.current = tick;
  });

  const ticking = run.phase === "countdown" || run.phase === "answering";
  useEffect(() => {
    if (!ticking) return;
    const id = setInterval(() => tickRef.current(Date.now()), 100);
    return () => clearInterval(id);
  }, [ticking]);

  // ---------- answering ----------
  async function check(answer: string, mode: ValidateMode): Promise<ValidateResponse | null> {
    const r = runRef.current;
    try {
      return await getValidator().validate({
        puzzle: puzzleById(r.setId),
        promptIndex: r.index,
        answer: answer.slice(0, 80),
        used: r.used,
        mode,
      });
    } catch {
      return null;
    }
  }

  function resolve(attached: boolean, id?: string, display?: string) {
    update((r) => {
      if (r.phase !== "answering" && r.phase !== "countdown") return r;
      return {
        ...r,
        phase: "resolved",
        results: [...r.results, { part: PARTS[r.index].id, attached, answer: display }],
        used: id ? [...r.used, id] : r.used,
        deadline: undefined,
      };
    });
    setSuggestion(null);
    setFeedback(null);
    audio.sfx(attached ? "accept" : "timeout");
    if (attached) setTimeout(() => audio.sfx("attach"), 220);
  }

  async function handleTimeout() {
    const text = inputValRef.current;
    setBusy(true);
    const res = text.trim() ? await check(text, "timeout") : null;
    setBusy(false);
    timeoutPending.current = false;
    if (res?.status === "accepted") resolve(true, res.id, res.display);
    else resolve(false);
  }

  async function submit(text: string) {
    if (run.phase !== "answering" || inflight.current || !text.trim()) return;
    audio.unlockAudio();
    setInput(text);
    inflight.current = true;
    setBusy(true);
    // The clock stops while the answer is checked, so a slow check costs no time.
    const started = Date.now();
    setPausedAt(started);
    const slow = usesJudge ? setTimeout(() => setFeedback({ kind: "info", text: "Checking…" }), 300) : undefined;
    const res = await check(text, "submit");
    clearTimeout(slow);
    const paused = Date.now() - started;
    update((r) => (r.phase === "answering" && r.deadline ? { ...r, deadline: r.deadline + paused } : r));
    setPausedAt(null);
    setFeedback(null);
    inflight.current = false;
    setBusy(false);
    if (res?.status === "accepted") {
      timeoutPending.current = false;
      resolve(true, res.id, res.display);
      return;
    }
    if (!res) {
      setFeedback({ kind: "bad", text: "Something went wrong. Try again." });
    } else if (res.status === "suggest") {
      setSuggestion(res.display);
      setFeedback({ kind: "info", text: "Not quite." });
      audio.sfx("suggest");
    } else {
      setSuggestion(null);
      setFeedback({
        kind: "bad",
        text:
          res.reason === "repeat"
            ? `Already used${res.display ? `: ${res.display}` : ""}. No repeats!`
            : "Not accepted. Try another.",
      });
      audio.sfx("reject");
      setInput("");
    }
    // the clock ran out while we were checking
    if (timeoutPending.current) void handleTimeout();
  }

  function startPrompt() {
    audio.unlockAudio();
    audio.sfx("click");
    audio.startMusic();
    setInput("");
    setFeedback(null);
    setSuggestion(null);
    update((r) => ({
      ...r,
      phase: "countdown",
      index: r.phase === "intro" ? 0 : r.index + 1,
      countdownEndsAt: Date.now() + LEAD_IN,
    }));
    setNow(Date.now());
  }

  // ---------- launch ----------
  const attached = useMemo(() => attachedMap(run), [run]);
  const missed = useMemo(() => run.results.filter((r) => !r.attached).map((r) => r.part), [run.results]);

  function startLaunch() {
    audio.unlockAudio();
    audio.stopMusic();
    const { stage } = computeOutcome(attachedMap(runRef.current));
    update((r) => ({ ...r, phase: "launch", stage }));
    setLaunchKey(Date.now());
  }

  const callbacks = useMemo(
    () => ({
      onCaption: (text: string, tone: string) => setCaption({ text, tone, key: Date.now() }),
      onSound: (name: string, level?: number) => {
        if (name === "rumble") audio.startRumble(level);
        else if (name === "rumbleStop") audio.stopRumble();
        else audio.sfx(name as Parameters<typeof audio.sfx>[0]);
      },
      onFinish: () => {
        const r = runRef.current;
        if (!r.stage) return;
        update((x) => ({ ...x, phase: "done" }));
        if (!endlessRef.current) setStats(recordResult(r.puzzleNumber, r.stage));
        setTimeout(() => {
          setCaption(null);
          setModal("results");
        }, 1400);
      },
    }),
    [update],
  );

  // ---------- endless mode ----------
  function resetUi() {
    audio.stopRumble();
    audio.stopMusic();
    setInput("");
    setFeedback(null);
    setSuggestion(null);
    setCaption(null);
    setModal(null);
    setLaunchKey(null);
    inflight.current = false;
    timeoutPending.current = false;
    setRunId((n) => n + 1);
  }

  function newEndlessRun(setId: string) {
    const p = publicPuzzle(setId, 0);
    resetUi();
    setEndlessPuzzle(setId);
    setPuzzle(p);
    update(() => newRun(p));
  }

  function onLogoClick() {
    const t = Date.now();
    logoClicks.current = [...logoClicks.current.filter((x) => t - x < 3000), t];
    if (logoClicks.current.length < 5) return;
    // Don't leave the daily run in the middle of a timed prompt or a launch.
    if (!endlessRef.current && ["countdown", "answering", "launch"].includes(run.phase)) return;
    logoClicks.current = [];
    audio.unlockAudio();
    audio.sfx("success");
    endlessRef.current = !endlessRef.current;
    setEndless(endlessRef.current);
    if (endlessRef.current) {
      newEndlessRun(SET_IDS[0]);
    } else {
      resetUi();
      const p = todayPuzzle();
      setPuzzle(p);
      setRun(loadDailyRun(p));
    }
  }

  /** Test helper: attach the current part with a valid unused answer. */
  function passPrompt() {
    const r = runRef.current;
    const full = puzzleById(r.setId);
    const options = full.prompts[r.index].accept.filter((id) => !r.used.includes(id));
    const id = options[Math.floor(Math.random() * options.length)];
    if (!id) return resolve(false);
    resolve(true, id, full.entities[id].aliases[0]);
  }

  /** Test helper: jump straight to the launch for a chosen ending. */
  function testEnding(stage: Stage) {
    const missing = PARTS.find((p) => p.failStage === stage)?.id;
    const results = PARTS.map((p) => ({
      part: p.id,
      attached: p.id !== missing,
      answer: p.id !== missing ? "(test)" : undefined,
    }));
    resetUi();
    update((r) => ({
      ...r,
      phase: "launch",
      index: 6,
      results,
      stage,
      countdownEndsAt: undefined,
      deadline: undefined,
    }));
    setLaunchKey(Date.now());
  }

  // ---------- settings ----------
  function toggle(key: "sfx" | "music") {
    const s = { ...settings, [key]: !settings[key] };
    setSettings(s);
    saveSettings(s);
    audio.unlockAudio();
    if (key === "sfx") audio.setSfx(s.sfx);
    else {
      audio.setMusic(s.music);
      if (s.music && ["countdown", "answering", "resolved"].includes(run.phase)) audio.startMusic();
    }
  }

  function closeHelp() {
    setModal(null);
    if (!settings.seenHelp) {
      const s = { ...settings, seenHelp: true };
      setSettings(s);
      saveSettings(s);
    }
  }

  async function share() {
    if (!run.stage) return;
    const text = shareText({
      number: puzzle.number,
      category: puzzle.category,
      results: run.results,
      stage: run.stage,
      url: location.origin + location.pathname,
    });
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user cancelled */
    }
  }

  // ---------- render ----------
  const idx = run.index;
  const part = PARTS[idx];
  const prompt = puzzle.prompts[idx];
  const timed = run.phase === "countdown" || run.phase === "answering";
  const highlight = timed ? part.id : run.phase === "intro" ? PARTS[0].id : null;
  const danger = run.phase === "launch" || run.phase === "done" ? 0.6 : Math.min(1, run.results.length / 7);
  const countdownLeft = run.countdownEndsAt ? Math.max(0, Math.ceil((run.countdownEndsAt - now) / 1000)) : 0;
  const msLeft = run.deadline ? Math.max(0, run.deadline - (pausedAt ?? now)) : ANSWER_TIME;
  const lastResult = run.results[run.results.length - 1];
  const outcome = run.stage ? computeOutcome(attached) : null;
  const toneColor: Record<string, string> = {
    info: "text.primary",
    warn: "primary.main",
    bad: "error.main",
    good: "success.main",
  };
  // On phones the scene shrinks while a prompt is on screen, to leave room for the keyboard.
  const sceneH = { xs: timed ? "30dvh" : "44dvh", md: "calc(100dvh - 110px)" };

  return (
    <Container maxWidth="lg" sx={{ minHeight: "100dvh", display: "flex", flexDirection: "column", gap: 1.75, py: 1.5 }}>
      <TopBar
        subtitle={`${endless ? "ENDLESS MODE" : `#${puzzle.number}`} · ${puzzle.category}`}
        sfx={settings.sfx}
        music={settings.music}
        onLogo={onLogoClick}
        onHelp={() => setModal("help")}
        onStats={() => setModal("stats")}
        onToggleSfx={() => toggle("sfx")}
        onToggleMusic={() => toggle("music")}
      />

      <Box
        component="main"
        sx={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: { xs: 2, md: 2.75 },
          alignItems: "start",
        }}
      >
        <Paper
          component="section"
          sx={{
            position: "relative",
            p: 0,
            aspectRatio: "3 / 4",
            width: "100%",
            maxHeight: sceneH,
            maxWidth: { xs: `calc(${sceneH.xs} * 0.75)`, md: `calc(${sceneH.md} * 0.75)` },
            justifySelf: "center",
            overflow: "hidden",
          }}
        >
          <RocketScene
            key={runId}
            attached={attached}
            missed={missed}
            highlight={highlight}
            danger={danger}
            launch={run.phase === "launch" && launchKey && run.stage ? { stage: run.stage, key: launchKey } : null}
            callbacks={callbacks}
          />
          {caption && (
            <Typography
              key={caption.key}
              variant="pixel"
              sx={{
                position: "absolute",
                left: "50%",
                top: "12%",
                transform: "translateX(-50%)",
                fontSize: "clamp(12px, 2.4vw, 18px)",
                px: 1.75,
                py: 1.25,
                bgcolor: "rgba(5, 8, 22, 0.75)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 2,
                backdropFilter: "blur(8px)",
                whiteSpace: "nowrap",
                color: toneColor[caption.tone],
                animation: "pixelPop 0.25s steps(3)",
              }}
            >
              {caption.text}
            </Typography>
          )}
          {run.phase === "countdown" && (
            <Typography
              variant="pixel"
              color="primary"
              sx={{
                position: "absolute",
                inset: 0,
                display: "grid",
                placeItems: "center",
                fontSize: "clamp(40px, 9vw, 80px)",
                textShadow: "0 0 24px rgba(251,191,36,0.6)",
                fontFamily: "var(--font-display)",
                pointerEvents: "none",
              }}
            >
              {countdownLeft || "GO"}
            </Typography>
          )}
        </Paper>

        <Stack component="section" spacing={2.25}>
          {endless && (
            <EndlessPanel
              setId={endlessPuzzle}
              answering={timed}
              launching={run.phase === "launch"}
              onPuzzle={newEndlessRun}
              onNewRun={() => newEndlessRun(endlessPuzzle)}
              onPass={passPrompt}
              onMiss={() => resolve(false)}
              onEnding={testEnding}
            />
          )}

          <PartsTrack results={run.results} active={timed ? idx : null} />

          <Paper sx={{ p: { xs: 2, md: 2.75 } }}>
            {run.phase === "intro" && (
              <IntroCard category={puzzle.category} number={puzzle.number} onStart={startPrompt} />
            )}
            {run.phase === "countdown" && <LeadInCard part={part} index={idx} secondsLeft={countdownLeft} />}
            {run.phase === "answering" && prompt && (
              <AnswerCard
                part={part}
                index={idx}
                prompt={prompt.text}
                msLeft={msLeft}
                total={ANSWER_TIME}
                input={input}
                busy={busy}
                feedback={feedback}
                suggestion={suggestion}
                usedAnswers={run.results.flatMap((r) => (r.answer ? [r.answer] : []))}
                onInput={(v) => {
                  setInput(v);
                  setSuggestion(null);
                }}
                onSubmit={(v) => void submit(v)}
              />
            )}
            {run.phase === "resolved" && lastResult && (
              <ResolvedCard
                part={part}
                result={lastResult}
                last={idx === 6}
                onNext={startPrompt}
                onLaunch={startLaunch}
              />
            )}
            {run.phase === "launch" && <LaunchCard />}
            {run.phase === "done" && outcome && (
              <DoneCard
                stage={outcome.stage}
                nextResetAt={puzzle.nextResetAt}
                endless={endless}
                onResults={() => setModal("results")}
                onPlayAgain={() => newEndlessRun(SET_IDS[(SET_IDS.indexOf(endlessPuzzle) + 1) % SET_IDS.length])}
              />
            )}
          </Paper>
        </Stack>
      </Box>

      {modal === "help" && <HelpDialog onClose={closeHelp} />}
      {modal === "stats" && stats && (
        <StatsDialog
          stats={stats}
          highlight={run.phase === "done" ? run.stage : undefined}
          nextResetAt={puzzle.nextResetAt}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "results" && outcome && stats && (
        <ResultsDialog
          stage={outcome.stage}
          failedPart={outcome.failedPart}
          results={run.results}
          prompts={puzzle.prompts.map((p) => p.text)}
          answers={acceptedAnswers(run.setId, run.results)}
          stats={stats}
          nextResetAt={puzzle.nextResetAt}
          copied={copied}
          onShare={share}
          onClose={() => setModal(null)}
        />
      )}
    </Container>
  );
}
