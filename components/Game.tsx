"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import RocketScene from "./RocketScene";
import { FREEZE, contactTime } from "@/lib/scene/landing";
import TopBar from "./TopBar";
import PartsTrack from "./PartsTrack";
import EndlessPanel from "./EndlessPanel";
import { AnswerCard, DoneCard, IntroCard, LaunchCard, LeadInCard, PartyBanner, ResolvedCard } from "./PhaseCards";
import { HelpDialog, ResultsDialog, StatsDialog, type AnswerGroup } from "./Dialogs";
import { PARTS, type PartId } from "@/lib/parts";
import { computeEnding, endingById, exampleResults, type Ending, type EndingId, type Tier } from "@/lib/scoring";
import type { PartResult, PublicPuzzle, RunState, Stats, ValidateMode, ValidateResponse } from "@/lib/types";
import { loadRun, loadSettings, loadStats, recordResult, saveRun, saveSettings, type Settings } from "@/lib/storage";
import { countPrompt, type PromptEnd } from "@/lib/counts";
import { shareText } from "@/lib/share";
import * as audio from "@/lib/audio";
import { SET_IDS, publicPuzzle, puzzleById, setIdForDay, todayPuzzle } from "@/lib/puzzles";
import { getValidator, usesJudge } from "@/lib/validation";
import { shortcutFor } from "@/lib/shortcuts";
import SiteFooter from "./SiteFooter";
import { C, RADIUS } from "@/app/colors";
import { SKY } from "@/lib/scene/palette";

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
/** Accepted answers for each prompt, in display form, grouped by quality (best first) for the scored prompts. */
function acceptedAnswers(setId: string, results: PartResult[]): AnswerGroup[][] {
  const p = puzzleById(setId);
  return p.prompts.map((pr, i) => {
    const groups = new Map<Tier | undefined, string[]>();
    const add = (tier: Tier | undefined, name: string) => groups.set(tier, [...(groups.get(tier) ?? []), name]);
    for (const id of pr.accept) add(pr.tiers ? (pr.tiers[id] ?? 1) : undefined, p.entities[id].aliases[0]);
    // An answer the AI judge accepted isn't on the list; show it too.
    const r = results[i];
    const all = [...groups.values()].flat();
    if (r?.attached && r.answer && !all.includes(r.answer)) add(pr.tiers ? (r.tier ?? 1) : undefined, r.answer);
    const order: (Tier | undefined)[] = pr.tiers ? [3, 2, 1] : [undefined];
    return order
      .filter((t) => groups.has(t))
      .map((tier) => ({ tier, answers: groups.get(tier)!.sort((a, b) => a.localeCompare(b)) }));
  });
}

function attachedMap(run: RunState): Record<PartId, boolean> {
  const m = Object.fromEntries(PARTS.map((p) => [p.id, false])) as Record<PartId, boolean>;
  for (const r of run.results) if (r.attached) m[r.part] = true;
  return m;
}

/** The ending of a finished run. Runs saved before endings existed work it out from their results. */
function runEnding(run: RunState): Ending {
  return run.ending ? endingById(run.ending) : computeEnding(run.results);
}

/** What the scene plays: a launch from the start, or only the last moment of one that's already over. */
interface Show {
  key: number;
  skip: boolean;
}
const lastMoment = (run: RunState): Show | null => (run.phase === "done" ? { key: Date.now(), skip: true } : null);

/** Everything the game restores from localStorage when the page opens. */
function initialState() {
  const settings = loadSettings();
  const puzzle = todayPuzzle();
  let stats = loadStats(puzzle.number);
  let run = loadDailyRun(puzzle);
  // reloaded mid-launch: skip to the result
  if (run.phase === "launch") run = { ...run, phase: "done" };
  if (run.phase === "done") stats = recordResult(puzzle.number, runEnding(run));
  audio.setVolume(settings.volume);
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
  const [show, setShow] = useState<Show | null>(() => lastMoment(init.run));
  /** A finished launch is being watched again. The run itself stays "done", so nothing is saved or counted twice. */
  const [replaying, setReplaying] = useState(false);
  const replayRef = useRef(false);
  const finishTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [copied, setCopied] = useState(false);
  // Endless mode: a test mode, opened by clicking the logo 5 times. Only under `pnpm dev`, never on the live site.
  const [endless, setEndless] = useState(false);
  const [endlessPuzzle, setEndlessPuzzle] = useState(SET_IDS[0]);
  const [runId, setRunId] = useState(0);
  const endlessRef = useRef(false);
  const logoClicks = useRef<number[]>([]);
  /** Grade of the part that was just built, while its landing plays. */
  const [landing, setLanding] = useState<Tier | null>(null);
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

  function resolve(attached: boolean, id?: string, display?: string, tier?: Tier) {
    update((r) => {
      if (r.phase !== "answering" && r.phase !== "countdown") return r;
      return {
        ...r,
        phase: "resolved",
        results: [
          ...r.results,
          { part: PARTS[r.index].id, attached, answer: display, ...(attached && tier ? { tier } : {}) },
        ],
        used: id ? [...r.used, id] : r.used,
        deadline: undefined,
      };
    });
    setSuggestion(null);
    setFeedback(null);
    audio.sfx(attached ? "accept" : "timeout");
    if (!attached) return;
    // sound, a buzz on phones that can, and the card all hit together with the part
    const grade = tier ?? 1;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const contact = contactTime(grade, calm) * 1000;
    setLanding(grade);
    if (grade === 3 && !calm) audio.hush(contact / 1000);
    setTimeout(
      () => {
        audio.sfx("attach");
        if (grade > 1 && settings.sfx) navigator.vibrate?.(grade === 3 ? [70, 40, 25] : 25);
      },
      Math.max(contact, 150),
    );
    if (grade > 1) setTimeout(() => audio.sfx(grade === 3 ? "perfect" : "good"), Math.max(contact, 150) + 160);
  }

  /** Counts how a prompt of the daily run ended (lib/counts.ts). Endless mode is for testing, so it isn't counted. */
  function countEnd(end: PromptEnd) {
    if (!endlessRef.current) countPrompt(runRef.current.setId, runRef.current.index, end);
  }

  async function handleTimeout() {
    const text = inputValRef.current;
    setBusy(true);
    const res = text.trim() ? await check(text, "timeout") : null;
    setBusy(false);
    timeoutPending.current = false;
    if (res?.status === "accepted") {
      countEnd(res.judged ? "judged" : "listed");
      resolve(true, res.id, res.display, res.tier);
    } else {
      countEnd("timeout");
      resolve(false);
    }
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
      countEnd(res.judged ? "judged" : "listed");
      resolve(true, res.id, res.display, res.tier);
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
    setLanding(null);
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
  const tiers = useMemo(
    () => Object.fromEntries(run.results.flatMap((r) => (r.tier ? [[r.part, r.tier]] : []))),
    [run.results],
  );

  function startLaunch() {
    audio.unlockAudio();
    audio.stopMusic();
    const ending = computeEnding(runRef.current.results);
    update((r) => ({ ...r, phase: "launch", stage: ending.stage, ending: ending.id }));
    setShow({ key: Date.now(), skip: false });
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
        if (replayRef.current) {
          replayRef.current = false;
          setReplaying(false);
          finishTimer.current = setTimeout(() => setCaption(null), 1400);
          return;
        }
        update((x) => ({ ...x, phase: "done" }));
        if (!endlessRef.current) setStats(recordResult(r.puzzleNumber, runEnding(r)));
        finishTimer.current = setTimeout(() => {
          setCaption(null);
          setModal("results");
        }, 1400);
      },
    }),
    [update],
  );

  /** Plays the finished launch again from the countdown, on a fresh scene. */
  function watchAgain() {
    resetUi();
    audio.unlockAudio();
    replayRef.current = true;
    setReplaying(true);
    setShow({ key: Date.now(), skip: false });
  }

  // ---------- endless mode ----------
  function resetUi() {
    audio.stopRumble();
    audio.stopMusic();
    setLanding(null);
    setInput("");
    setFeedback(null);
    setSuggestion(null);
    setCaption(null);
    setModal(null);
    setShow(null);
    replayRef.current = false;
    setReplaying(false);
    clearTimeout(finishTimer.current);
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
    if (!endlessRef.current && (replaying || ["countdown", "answering", "launch"].includes(run.phase))) return;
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
      const daily = loadDailyRun(p);
      setRun(daily);
      setShow(lastMoment(daily));
    }
  }

  /** Test helper: attach the current part with a valid unused answer. */
  function passPrompt() {
    const r = runRef.current;
    const full = puzzleById(r.setId);
    const options = full.prompts[r.index].accept.filter((id) => !r.used.includes(id));
    const id = options[Math.floor(Math.random() * options.length)];
    if (!id) return resolve(false);
    resolve(true, id, full.entities[id].aliases[0], full.prompts[r.index].tiers?.[id]);
  }

  /** Test helper: jump straight to the launch for a chosen ending. */
  function testEnding(id: EndingId) {
    const ending = endingById(id);
    resetUi();
    update((r) => ({
      ...r,
      phase: "launch",
      index: 6,
      results: exampleResults(id),
      stage: ending.stage,
      ending: id,
      countdownEndsAt: undefined,
      deadline: undefined,
    }));
    setShow({ key: Date.now(), skip: false });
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

  function changeVolume(volume: number) {
    setSettings({ ...settings, volume });
    audio.unlockAudio();
    audio.setVolume(volume);
  }

  function closeHelp() {
    setModal(null);
    if (!settings.seenHelp) {
      const s = { ...settings, seenHelp: true };
      setSettings(s);
      saveSettings(s);
    }
  }

  // ---------- keyboard shortcuts (lib/shortcuts.ts) ----------
  function onShortcut(e: KeyboardEvent) {
    // An open dialog has the keyboard; Esc closes it.
    if (modal || e.repeat || e.defaultPrevented) return;
    const phase = runRef.current.phase;
    const action = shortcutFor(e, phase === "countdown" || phase === "answering");
    if (!action) return;
    e.preventDefault();
    if (action === "help" || action === "stats") setModal(action);
    else toggle(action);
  }
  const shortcutRef = useRef(onShortcut);
  useEffect(() => {
    shortcutRef.current = onShortcut;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => shortcutRef.current(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // A closing dialog hands focus back to whatever had it, which is nothing when the dialog opened by itself
  // (first visit, results after the launch) or from a shortcut. Then focus the card's main control instead.
  const cardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!modal && document.activeElement === document.body) {
      cardRef.current?.querySelector<HTMLElement>("button, input")?.focus();
    }
  }, [modal]);

  async function share() {
    if (!run.ending) return;
    const text = shareText({
      number: puzzle.number,
      category: puzzle.category,
      results: run.results,
      ending: endingById(run.ending),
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
  // the whole page goes quiet while a starship-grade part comes in
  const land = contactTime(landing ?? 1, false);
  const hush = landing === 3 ? `hush ${land + FREEZE[3]}s ease-out` : undefined;
  const highlight = timed ? part.id : run.phase === "intro" ? PARTS[0].id : null;
  const danger = run.phase === "launch" || run.phase === "done" ? 0.6 : Math.min(1, run.results.length / 7);
  const countdownLeft = run.countdownEndsAt ? Math.max(0, Math.ceil((run.countdownEndsAt - now) / 1000)) : 0;
  const msLeft = run.deadline ? Math.max(0, run.deadline - (pausedAt ?? now)) : ANSWER_TIME;
  const lastResult = run.results[run.results.length - 1];
  const ending = run.ending ? endingById(run.ending) : null;
  const toneColor: Record<string, string> = {
    info: C.ink,
    warn: C.warn,
    bad: C.bad,
    good: C.good,
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        "--land": `${land}s`,
        maxWidth: { xs: 600, md: 1280 },
        // a phone page fills the screen and scrolls if a card needs more room
        height: { xs: "auto", md: "100dvh" },
        minHeight: { xs: "100dvh", md: 560 },
        display: "flex",
        flexDirection: "column",
        gap: { xs: 1.5, md: 2 },
        px: { xs: 2, md: 5 },
        py: { xs: 1.5, md: 2.5 },
      }}
    >
      <Box sx={{ animation: hush }}>
        <TopBar
          subtitle={`${endless ? "ENDLESS MODE" : `#${puzzle.number}`} · ${puzzle.category}`}
          sound={{
            volume: settings.volume,
            sfx: settings.sfx,
            music: settings.music,
            onVolume: changeVolume,
            onVolumeSet: (volume) => {
              saveSettings({ ...settings, volume });
              audio.sfx("accept");
            },
            onToggleSfx: () => toggle("sfx"),
            onToggleMusic: () => toggle("music"),
          }}
          onLogo={process.env.NODE_ENV === "development" ? onLogoClick : undefined}
          onHelp={() => setModal("help")}
          onStats={() => setModal("stats")}
        />
      </Box>

      {/* Phone: one column, parts on top, the rocket in the middle, the prompt card at the bottom.
          Wide screens: the rocket on the left, the parts and prompt card in a panel on the right. */}
      <Stack
        component="main"
        sx={{
          flex: { xs: "1 0 auto", md: 1 },
          minHeight: 0,
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 1.5, md: 3.5 },
        }}
      >
        {/* On phones this panel dissolves (display: contents) so its children slot around the rocket via order. */}
        <Stack
          sx={{
            display: { xs: "contents", md: "flex" },
            order: 1,
            // the 6px padding below sits outside the mock's 460px column
            width: { md: 440, lg: 472 },
            flexShrink: 0,
            minHeight: 0,
            overflowY: { md: "auto" },
            // room for the glow and the drop under the cards, which the scroll box would otherwise clip
            p: { md: "6px 6px 12px" },
            justifyContent: "safe center",
            gap: 1.75,
            "& > *": { flexShrink: 0 },
          }}
        >
          {endless && (
            <Box sx={{ order: { xs: -2, md: 0 }, animation: hush }}>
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
            </Box>
          )}

          <Box sx={{ order: { xs: -1, md: 0 }, animation: hush }}>
            <PartsTrack results={run.results} active={timed ? idx : null} landing={landing !== null} />
          </Box>

          {!endless && (run.phase === "intro" || (run.phase === "done" && !replaying)) && (
            <Box sx={{ order: { xs: -1, md: 0 }, animation: hush }}>
              <PartyBanner />
            </Box>
          )}

          <Paper
            ref={cardRef}
            sx={{
              p: { xs: 2, md: 3.25 },
              order: { xs: 1, md: 0 },
              ...cardHeat(run.results.length, run.phase === "resolved" && lastResult?.tier === 3),
              animation: [
                hush,
                landing === 3 && "gild 0.12s linear var(--land) both",
                landing && landing > 1 && "knock 0.3s ease-out var(--land)",
              ]
                .filter(Boolean)
                .join(", "),
            }}
          >
            {run.phase === "intro" && <IntroCard category={puzzle.category} onStart={startPrompt} />}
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
            {(run.phase === "launch" || replaying) && <LaunchCard />}
            {run.phase === "done" && !replaying && ending && (
              <DoneCard
                ending={ending}
                nextResetAt={puzzle.nextResetAt}
                endless={endless}
                onResults={() => setModal("results")}
                onWatchAgain={watchAgain}
                onPlayAgain={() => newEndlessRun(SET_IDS[(SET_IDS.indexOf(endlessPuzzle) + 1) % SET_IDS.length])}
              />
            )}
          </Paper>
        </Stack>

        <Box
          component="section"
          aria-label="Your rocket"
          sx={{
            order: 0,
            position: "relative",
            flex: 1,
            minHeight: endless ? { xs: 320, md: 180 } : 180,
            minWidth: 0,
            overflow: "hidden",
            containerType: "size",
            borderRadius: `${RADIUS + 2}px`,
            border: `2px solid ${C.line}`,
            bgcolor: SKY[2][1],
          }}
        >
          <RocketScene
            key={runId}
            attached={attached}
            missed={missed}
            tiers={tiers}
            highlight={highlight}
            danger={danger}
            launch={
              (run.phase === "launch" || run.phase === "done") && show && ending
                ? {
                    stage: ending.stage,
                    caption: ending.caption,
                    captionTone: ending.captionTone,
                    ending: ending.id,
                    ...show,
                  }
                : null
            }
            ended={
              run.phase === "done" && !replaying && ending ? `How it ended: ${ending.title}. ${ending.text}` : undefined
            }
            callbacks={callbacks}
          />
          {run.phase !== "launch" && run.phase !== "done" && (
            <SceneTags
              built={run.results.filter((r) => r.attached).length}
              answered={run.results.length}
              animation={hush}
            />
          )}
          {caption && (
            <Typography
              key={caption.key}
              variant="label"
              sx={{
                position: "absolute",
                left: "50%",
                top: 12,
                transform: "translateX(-50%)",
                fontSize: "clamp(14px, 2.4vw, 20px)",
                px: 2,
                py: 0.75,
                bgcolor: C.card,
                border: "2px solid currentColor",
                borderRadius: `${RADIUS}px`,
                whiteSpace: "nowrap",
                color: toneColor[caption.tone],
                animation: "captionPop 0.2s ease-out",
              }}
            >
              {caption.text}
            </Typography>
          )}
        </Box>
      </Stack>

      <Box sx={{ animation: hush }}>
        <SiteFooter />
      </Box>

      {modal === "help" && <HelpDialog onClose={closeHelp} />}
      {modal === "stats" && stats && (
        <StatsDialog
          stats={stats}
          highlight={run.phase === "done" ? ending?.stage : undefined}
          nextResetAt={puzzle.nextResetAt}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "results" && ending && stats && (
        <ResultsDialog
          ending={ending}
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

/** The card heats up with the planet: its edge glows more with every answer, and turns gold for a starship-grade part. */
function cardHeat(answered: number, gold: boolean) {
  const heat = Math.min(1, answered / 6);
  return {
    borderColor: gold ? C.gold : answered >= 5 ? C.ember : answered >= 3 ? "#b0401c" : "#5a3a2e",
    boxShadow: gold
      ? `0 0 0 2px ${C.gold}, 0 0 44px rgba(255, 180, 50, 0.4)`
      : `0 0 ${10 + 46 * heat}px rgba(255, 75, 20, ${0.05 + 0.33 * heat})`,
    transition: "border-color 1s, box-shadow 1s",
  };
}

/** The two tags in the corner of the scene: parts built so far, and how Earth is doing. */
function SceneTags({ built, answered, animation }: { built: number; answered: number; animation?: string }) {
  const earth = answered >= 5 ? "EARTH CRITICAL" : answered >= 3 ? "EARTH CRACKING" : "EARTH UNSTABLE";
  const tag = {
    px: 1.25,
    py: 0.4,
    borderRadius: `${RADIUS}px`,
    border: `2px solid ${C.line}`,
    fontSize: 12,
    letterSpacing: 0.6,
  } as const;
  return (
    <Stack
      direction="row"
      sx={{
        position: "absolute",
        left: 12,
        top: 12,
        gap: 1,
        animation,
        pointerEvents: "none",
        // on a short scene they would cover the rocket's nose
        "@container (max-height: 250px)": { display: "none" },
      }}
    >
      <Typography variant="label" sx={{ ...tag, bgcolor: C.card, color: C.ink }}>
        {built}/7 BUILT
      </Typography>
      <Typography
        variant="label"
        sx={{ ...tag, bgcolor: answered >= 5 ? "#c4200c" : C.gold, color: answered >= 5 ? C.text : C.onBright }}
      >
        {earth}
      </Typography>
    </Stack>
  );
}
