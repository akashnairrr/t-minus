"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import RocketScene from "./RocketScene";
import Modal from "./Modal";
import Countdown from "./Countdown";
import { PARTS, STAGES, STAGE_EMOJI, STAGE_LABEL, computeOutcome, type PartId, type Stage } from "@/lib/parts";
import type { PublicPuzzle, RunState, Stats, ValidateResponse, ValidateMode } from "@/lib/types";
import { loadRun, loadSettings, loadStats, recordResult, saveRun, saveSettings, type Settings } from "@/lib/storage";
import { shareText } from "@/lib/share";
import * as audio from "@/lib/audio";
import { PUZZLE_COUNT, PUZZLE_NAMES, puzzleByIndex, puzzleFor, todayPuzzle } from "@/lib/puzzles";
import { getValidator } from "@/lib/validation";

const LEAD_IN = 3000;
const ANSWER_TIME = 25000;

type Feedback = { kind: "bad" | "info"; text: string } | null;
type ModalKind = "help" | "stats" | "results" | null;

function newRun(n: number): RunState {
  return { puzzleNumber: n, phase: "intro", index: 0, results: [], used: [] };
}

export default function Game() {
  const [puzzle, setPuzzle] = useState<PublicPuzzle | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [run, setRun] = useState<RunState | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [settings, setSettings] = useState<Settings>({ sfx: true, music: true, seenHelp: true });
  const [modal, setModal] = useState<ModalKind>(null);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [caption, setCaption] = useState<{ text: string; tone: string; key: number } | null>(null);
  const [launchKey, setLaunchKey] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  // Endless mode: hidden test mode, opened by clicking the logo 5 times.
  const [endless, setEndless] = useState(false);
  const [endlessPuzzle, setEndlessPuzzle] = useState(0);
  const [runId, setRunId] = useState(0);
  const endlessRef = useRef(false);
  const logoClicks = useRef<number[]>([]);
  const daily = useRef<{ puzzle: PublicPuzzle; run: RunState } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inflight = useRef(false);
  const timeoutPending = useRef(false);
  const runRef = useRef<RunState | null>(null);
  const inputValRef = useRef("");
  runRef.current = run;
  inputValRef.current = input;

  // ---------- load ----------
  useEffect(() => {
    const s = loadSettings();
    setSettings(s);
    audio.setSfx(s.sfx);
    audio.setMusic(s.music);
    if (!s.seenHelp) setModal("help");
    try {
      const p = todayPuzzle().pub;
      setPuzzle(p);
      setStats(loadStats(p.number));
      let r = loadRun(p.number) ?? newRun(p.number);
      if (r.phase === "launch") {
        // reloaded mid-launch: skip to the result
        r = { ...r, phase: "done" };
      }
      setRun(r);
      if (r.phase === "done") {
        setStats(recordResult(p.number, r.stage!));
      }
    } catch {
      setLoadError(true);
    }
  }, []);

  const update = useCallback((fn: (r: RunState) => RunState) => {
    setRun((prev) => {
      if (!prev) return prev;
      const next = fn(prev);
      if (!endlessRef.current) saveRun(next);
      return next;
    });
  }, []);

  // ---------- clock ----------
  const ticking = run?.phase === "countdown" || run?.phase === "answering";
  useEffect(() => {
    if (!ticking) return;
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [ticking]);

  // countdown -> answering
  const lastTick = useRef<number>(-1);
  useEffect(() => {
    if (!run) return;
    if (run.phase === "countdown" && run.countdownEndsAt) {
      const left = Math.ceil((run.countdownEndsAt - now) / 1000);
      if (left !== lastTick.current && left > 0) {
        lastTick.current = left;
        audio.sfx("tick");
      }
      if (now >= run.countdownEndsAt) {
        lastTick.current = -1;
        audio.sfx("go");
        update((r) => ({ ...r, phase: "answering", deadline: r.countdownEndsAt! + ANSWER_TIME }));
        setTimeout(() => inputRef.current?.focus(), 30);
      }
    }
    if (run.phase === "answering" && run.deadline) {
      const left = Math.ceil((run.deadline - now) / 1000);
      if (left <= 5 && left > 0 && left !== lastTick.current) {
        lastTick.current = left;
        audio.sfx("tick");
      }
      if (now >= run.deadline && !timeoutPending.current) {
        timeoutPending.current = true;
        if (!inflight.current) void handleTimeout();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, run?.phase]);

  // ---------- answering ----------
  async function check(answer: string, mode: ValidateMode): Promise<ValidateResponse | null> {
    const r = runRef.current;
    if (!r) return null;
    try {
      return await getValidator().validate({
        puzzle: puzzleFor(r.puzzleNumber),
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
      const part = PARTS[r.index].id;
      return {
        ...r,
        phase: "resolved",
        results: [...r.results, { part, attached, answer: display }],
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
    if (!run || run.phase !== "answering" || inflight.current) return;
    if (!text.trim()) return;
    audio.unlockAudio();
    inflight.current = true;
    setBusy(true);
    const res = await check(text, "submit");
    inflight.current = false;
    setBusy(false);
    if (!res) {
      setFeedback({ kind: "bad", text: "Connection problem. Try again." });
    } else if (res.status === "accepted") {
      timeoutPending.current = false;
      resolve(true, res.id, res.display);
      return;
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
    else inputRef.current?.focus();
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
  const attachedMap = useMemo(() => {
    const m: Partial<Record<PartId, boolean>> = {};
    for (const r of run?.results ?? []) if (r.attached) m[r.part] = true;
    return m;
  }, [run?.results]);

  function startLaunch() {
    if (!run) return;
    audio.unlockAudio();
    audio.stopMusic();
    const full = Object.fromEntries(PARTS.map((p) => [p.id, !!attachedMap[p.id]])) as Record<PartId, boolean>;
    const { stage } = computeOutcome(full);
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
        if (!r || !r.stage) return;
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

  function newEndlessRun(i: number) {
    const { pub } = puzzleByIndex(i);
    resetUi();
    setEndlessPuzzle(i);
    setPuzzle(pub);
    setRun(newRun(pub.number));
  }

  function onLogoClick() {
    const t = Date.now();
    logoClicks.current = [...logoClicks.current.filter((x) => t - x < 3000), t];
    if (logoClicks.current.length < 5) return;
    // Don't leave the daily run in the middle of a timed prompt or a launch.
    if (!endlessRef.current && run && ["countdown", "answering", "launch"].includes(run.phase)) return;
    logoClicks.current = [];
    audio.unlockAudio();
    audio.sfx("success");
    if (!endlessRef.current) {
      if (puzzle && run) daily.current = { puzzle, run };
      endlessRef.current = true;
      setEndless(true);
      newEndlessRun(0);
    } else {
      endlessRef.current = false;
      setEndless(false);
      resetUi();
      if (daily.current) {
        // reload the daily run from storage, in case it changed before switching
        const p = todayPuzzle().pub;
        setPuzzle(p);
        setRun(loadRun(p.number) ?? newRun(p.number));
      }
    }
  }

  /** Test helper: attach the current part with a valid unused answer. */
  function passPrompt() {
    const r = runRef.current;
    if (!r) return;
    const full = puzzleFor(r.puzzleNumber);
    const used = new Set(r.used);
    const options = full.prompts[r.index].accept.filter((id) => !used.has(id));
    const id = options[Math.floor(Math.random() * options.length)];
    if (!id) return resolve(false);
    resolve(true, id, full.entities[id].aliases[0]);
  }

  /** Test helper: jump straight to the launch for a chosen ending. */
  function testEnding(stage: Stage) {
    const missing = PARTS.find((p) => p.failStage === stage)?.id;
    const results = PARTS.map((p) => ({ part: p.id, attached: p.id !== missing, answer: p.id !== missing ? "(test)" : undefined }));
    resetUi();
    setRun((r) => (r ? { ...r, phase: "launch", index: 6, results, stage, countdownEndsAt: undefined, deadline: undefined } : r));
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
      if (s.music && run && run.phase !== "intro" && run.phase !== "launch" && run.phase !== "done") audio.startMusic();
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
    if (!run || !puzzle || !run.stage) return;
    const text = shareText({
      number: puzzle.number,
      category: puzzle.category,
      results: run.results,
      stage: run.stage,
      url: location.origin,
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
  if (loadError) {
    return (
      <div className="center-msg">
        <p>Mission control is unreachable. Check your connection and reload.</p>
      </div>
    );
  }
  if (!puzzle || !run) {
    return (
      <div className="center-msg">
        <p className="blink">LOADING…</p>
      </div>
    );
  }

  const idx = run.index;
  const part = PARTS[idx];
  const prompt = puzzle.prompts[idx];
  const highlight =
    run.phase === "countdown" || run.phase === "answering" ? part.id : run.phase === "intro" ? PARTS[0].id : null;
  const danger = run.phase === "launch" || run.phase === "done" ? 0.6 : Math.min(1, run.results.length / 7);
  const countdownLeft = run.countdownEndsAt ? Math.max(0, Math.ceil((run.countdownEndsAt - now) / 1000)) : 0;
  const timeLeftMs = run.deadline ? Math.max(0, run.deadline - now) : ANSWER_TIME;
  const timeLeft = Math.ceil(timeLeftMs / 1000);
  const lastResult = run.results[run.results.length - 1];
  const outcome = run.stage ? computeOutcome(Object.fromEntries(PARTS.map((p) => [p.id, !!attachedMap[p.id]])) as Record<PartId, boolean>) : null;

  return (
    <div className={`shell phase-${run.phase}`}>
      <header className="topbar">
        <div className="brand">
          <button className="logo" onClick={onLogoClick} aria-label="T-Minus">
            T-MINUS
          </button>
          <span className="sub">
            {endless ? "ENDLESS MODE" : `#${puzzle.number}`} · {puzzle.category}
          </span>
        </div>
        <nav className="tools">
          <button className="icon-btn" onClick={() => setModal("help")} aria-label="How to play" title="How to play">
            ?
          </button>
          <button className="icon-btn" onClick={() => setModal("stats")} aria-label="Statistics" title="Statistics">
            ▤
          </button>
          <button
            className={`icon-btn ${settings.sfx ? "" : "off"}`}
            onClick={() => toggle("sfx")}
            aria-label={settings.sfx ? "Mute sound effects" : "Unmute sound effects"}
            title="Sound effects"
          >
            {settings.sfx ? "🔊" : "🔈"}
          </button>
          <button
            className={`icon-btn ${settings.music ? "" : "off"}`}
            onClick={() => toggle("music")}
            aria-label={settings.music ? "Turn music off" : "Turn music on"}
            title="Music"
          >
            ♪
          </button>
        </nav>
      </header>

      <main className="layout">
        <section className="stage px-box">
          <RocketScene
            key={runId}
            attached={attachedMap}
            highlight={highlight}
            danger={danger}
            launch={run.phase === "launch" && launchKey && run.stage ? { stage: run.stage, key: launchKey } : null}
            callbacks={callbacks}
          />
          {caption && (
            <div key={caption.key} className={`caption tone-${caption.tone}`}>
              {caption.text}
            </div>
          )}
          {run.phase === "countdown" && <div className="lead-in">{countdownLeft || "GO"}</div>}
        </section>

        <section className="panel">
          {endless && (
            <div className="endless-bar px-box">
              <span className="kicker">ENDLESS · TEST TOOLS</span>
              <div className="endless-row">
                <label>
                  Puzzle{" "}
                  <select value={endlessPuzzle} onChange={(e) => newEndlessRun(Number(e.target.value))}>
                    {Array.from({ length: PUZZLE_COUNT }, (_, i) => (
                      <option key={i} value={i}>
                        {PUZZLE_NAMES[i]}
                      </option>
                    ))}
                  </select>
                </label>
                <button className="btn btn-small" onClick={() => newEndlessRun(endlessPuzzle)}>
                  NEW RUN
                </button>
              </div>
              {(run.phase === "countdown" || run.phase === "answering") && (
                <div className="endless-row">
                  <button className="btn btn-small" onClick={passPrompt}>
                    PASS PART
                  </button>
                  <button className="btn btn-small btn-bad" onClick={() => resolve(false)}>
                    MISS PART
                  </button>
                </div>
              )}
              <div className="endless-row">
                <label>
                  Play ending{" "}
                  <select
                    value=""
                    onChange={(e) => e.target.value && testEnding(e.target.value as Stage)}
                    disabled={run.phase === "launch"}
                  >
                    <option value="">choose…</option>
                    {STAGES.map((st) => (
                      <option key={st} value={st}>
                        {STAGE_LABEL[st]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="muted small">Runs here don&apos;t count toward stats or streaks. Click the logo 5 times to leave.</p>
            </div>
          )}
          <ol className="parts">
            {PARTS.map((p, i) => {
              const r = run.results[i];
              const state = r ? (r.attached ? "ok" : "miss") : i === idx && run.phase !== "intro" && run.phase !== "done" && run.phase !== "launch" ? "now" : "todo";
              return (
                <li key={p.id} className={`part part-${state}`} title={p.name}>
                  <span className="part-icon">{p.icon}</span>
                  <span className="part-name">{p.short}</span>
                  {p.blocking && <span className="part-crit" title="Critical part">!</span>}
                </li>
              );
            })}
          </ol>

          <div className="card px-box">
            {run.phase === "intro" && (
              <div className="intro">
                <p className="kicker">EARTH HAS HOURS LEFT</p>
                <h1>Build the rocket. Get off the planet.</h1>
                <p>
                  Today&apos;s category is <strong>{puzzle.category}</strong>. Seven prompts, seven parts, 25 seconds each.
                  Every answer must be new: <strong>no repeats</strong>.
                </p>
                <button className="btn btn-go" onClick={startPrompt}>
                  START BUILD
                </button>
              </div>
            )}

            {run.phase === "countdown" && (
              <div className="prompt-wait">
                <p className="kicker">
                  PART {idx + 1}/7 · {part.name.toUpperCase()}
                  {part.blocking && <span className="crit-tag">CRITICAL</span>}
                </p>
                <p className="big-count">{countdownLeft || "GO"}</p>
                <p className="muted">Prompt incoming…</p>
              </div>
            )}

            {run.phase === "answering" && prompt && (
              <div className="prompt">
                <p className="kicker">
                  PART {idx + 1}/7 · {part.name.toUpperCase()}
                  {part.blocking && <span className="crit-tag">CRITICAL</span>}
                </p>
                <p className="prompt-text">{prompt.text}</p>
                <div className={`timer ${timeLeft <= 8 ? "timer-low" : ""}`} aria-label={`${timeLeft} seconds left`}>
                  <div className="timer-bar">
                    {Array.from({ length: 25 }, (_, i) => (
                      <span key={i} className={i < timeLeftMs / 1000 ? "on" : ""} />
                    ))}
                  </div>
                  <span className="timer-num">{String(timeLeft).padStart(2, "0")}</span>
                </div>
                <form
                  className="answer"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void submit(input);
                  }}
                >
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      setSuggestion(null);
                    }}
                    placeholder="Type your answer"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    maxLength={60}
                    enterKeyHint="send"
                    aria-label="Your answer"
                  />
                  <button className="btn" type="submit" disabled={busy || !input.trim()}>
                    SEND
                  </button>
                </form>
                <div className="feedback" aria-live="polite">
                  {feedback && <span className={`fb-${feedback.kind}`}>{feedback.text}</span>}
                  {suggestion && (
                    <button
                      className="chip"
                      onClick={() => {
                        setInput(suggestion);
                        void submit(suggestion);
                      }}
                    >
                      Did you mean <strong>{suggestion}</strong>?
                    </button>
                  )}
                </div>
                {run.used.length > 0 && (
                  <p className="used">
                    Used: {run.results.filter((r) => r.answer).map((r) => r.answer).join(", ")}
                  </p>
                )}
              </div>
            )}

            {run.phase === "resolved" && lastResult && (
              <div className="resolved">
                {lastResult.attached ? (
                  <>
                    <p className="kicker ok">PART ATTACHED ✓</p>
                    <p className="res-title">
                      {part.icon} {part.name}
                    </p>
                    <p>
                      Accepted: <strong>{lastResult.answer}</strong>
                    </p>
                  </>
                ) : (
                  <>
                    <p className="kicker bad">PART MISSING ✕</p>
                    <p className="res-title">
                      {part.icon} {part.name}
                    </p>
                    <p className="muted">
                      {part.blocking
                        ? "That's a critical part. This rocket won't get far without it."
                        : "The rocket can still launch, but something will go wrong up there."}
                    </p>
                  </>
                )}
                {idx < 6 ? (
                  <button className="btn btn-go" onClick={startPrompt}>
                    NEXT PART ▸
                  </button>
                ) : (
                  <button className="btn btn-launch" onClick={startLaunch}>
                    🚀 LAUNCH
                  </button>
                )}
              </div>
            )}

            {run.phase === "launch" && (
              <div className="prompt-wait">
                <p className="kicker">LAUNCH SEQUENCE</p>
                <p className="muted">All eyes on the sky…</p>
              </div>
            )}

            {run.phase === "done" && outcome && (
              <div className="resolved">
                <p className={`kicker ${outcome.stage === "escaped" ? "ok" : "bad"}`}>
                  {outcome.stage === "escaped" ? "YOU ESCAPED EARTH" : "FAILED TO ESCAPE"}
                </p>
                <p className="res-title">
                  {STAGE_EMOJI[outcome.stage]} {outcome.stage === "escaped" ? "Escaped" : `Reached: ${STAGE_LABEL[outcome.stage]}`}
                </p>
                <button className="btn btn-go" onClick={() => setModal("results")}>
                  SEE RESULTS
                </button>
                {endless ? (
                  <button className="btn btn-go" onClick={() => newEndlessRun((endlessPuzzle + 1) % PUZZLE_COUNT)}>
                    PLAY AGAIN ▸
                  </button>
                ) : (
                  <p className="muted next">
                    Next puzzle in <Countdown to={puzzle.nextResetAt} />
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {modal === "help" && (
        <Modal title="HOW TO PLAY" onClose={closeHelp}>
          <p>Earth is about to explode. Build a rocket from 7 parts and escape.</p>
          <ul className="rules">
            <li>Each part comes with a prompt. All of today&apos;s prompts share one category, and each gets more specific than the last.</li>
            <li>Press <strong>Next</strong>, then after 3 seconds you have <strong>25 seconds</strong> to answer.</li>
            <li>Try as many answers as you like. A rejected answer costs nothing but time.</li>
            <li>
              <strong>No repeats.</strong> An answer you already used is rejected, so save the specific ones for later.
            </li>
            <li>If time runs out, whatever is in the box is checked one last time.</li>
            <li>Every part matters. Miss one and the rocket won&apos;t escape, but how far it gets depends on which part is missing.</li>
            <li>
              The <strong>Fuel Tank</strong> and <strong>Booster Engine</strong> are critical: without them you never leave the pad.
            </li>
          </ul>
          <table className="parts-table">
            <tbody>
              {PARTS.map((p) => (
                <tr key={p.id}>
                  <td>{p.icon}</td>
                  <td>{p.name}</td>
                  <td className="muted">without it: {STAGE_LABEL[p.failStage]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted">One launch a day. A new puzzle arrives at 00:00 UTC.</p>
          <button className="btn btn-go" onClick={closeHelp}>
            GOT IT
          </button>
        </Modal>
      )}

      {modal === "stats" && stats && (
        <Modal title="FLIGHT LOG" onClose={() => setModal(null)}>
          <StatsView stats={stats} highlight={run.phase === "done" ? run.stage : undefined} />
          <p className="muted next">
            Next puzzle in <Countdown to={puzzle.nextResetAt} />
          </p>
        </Modal>
      )}

      {modal === "results" && outcome && stats && (
        <Modal title={outcome.stage === "escaped" ? "ESCAPED!" : "MISSION FAILED"} onClose={() => setModal(null)}>
          <p className="res-title">
            {STAGE_EMOJI[outcome.stage]} {outcome.failedPart ? outcome.failedPart.failTitle : "You made it off Earth"}
          </p>
          <p>
            {outcome.failedPart
              ? outcome.failedPart.failText
              : "Every part held. The planet broke apart behind you as the engines carried you out into the stars."}
          </p>
          <ul className="result-list">
            {PARTS.map((p, i) => {
              const r = run.results[i];
              return (
                <li key={p.id} className={r?.attached ? "ok" : "bad"}>
                  <span>{r?.attached ? "🟩" : "🟥"}</span>
                  <span className="rl-part">{p.name}</span>
                  <span className="rl-ans">{r?.answer ?? "—"}</span>
                  <span className="rl-prompt muted">{puzzle.prompts[i]?.text}</span>
                </li>
              );
            })}
          </ul>
          <button className="btn btn-go" onClick={share}>
            {copied ? "COPIED!" : "SHARE RESULT"}
          </button>
          <StatsView stats={stats} highlight={run.stage} />
          <p className="muted next">
            Next puzzle in <Countdown to={puzzle.nextResetAt} />
          </p>
        </Modal>
      )}
    </div>
  );
}

function StatsView({ stats, highlight }: { stats: Stats; highlight?: Stage }) {
  const max = Math.max(1, ...STAGES.map((s) => stats.stages[s] ?? 0));
  const rate = stats.played ? Math.round((stats.escapes / stats.played) * 100) : 0;
  return (
    <div className="stats">
      <div className="stat-row">
        <div>
          <b>{stats.played}</b>
          <span>Played</span>
        </div>
        <div>
          <b>{rate}%</b>
          <span>Escaped</span>
        </div>
        <div>
          <b>{stats.currentStreak}</b>
          <span>Streak</span>
        </div>
        <div>
          <b>{stats.maxStreak}</b>
          <span>Best</span>
        </div>
      </div>
      <p className="kicker">HOW FAR YOU GOT</p>
      <div className="hist">
        {[...STAGES].reverse().map((s) => (
          <div key={s} className={`hist-row ${s === highlight ? "hl" : ""}`}>
            <span className="hist-label">
              {STAGE_EMOJI[s]} {STAGE_LABEL[s]}
            </span>
            <span className="hist-bar" style={{ width: `${Math.max(6, ((stats.stages[s] ?? 0) / max) * 100)}%` }}>
              {stats.stages[s] ?? 0}
            </span>
          </div>
        ))}
      </div>
      <p className="muted small">Streak counts days in a row you launched.</p>
    </div>
  );
}
