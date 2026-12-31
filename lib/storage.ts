"use client";
import type { RunState, Stats } from "./types";
import type { Stage } from "./parts";
import type { Ending } from "./scoring";
import { STAGES } from "./parts";

// v3 since the 1 Jan 2027 launch: numbering starts again at #1, so earlier runs and stats are left behind.
const PREFIX = "tminus:v3:";
const RUN_KEY = (n: number) => `${PREFIX}run:${n}`;
const STATS_KEY = `${PREFIX}stats`;
const SETTINGS_KEY = `${PREFIX}settings`;

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the game still works for this session */
  }
}

export function loadRun(n: number): RunState | null {
  return read<RunState>(RUN_KEY(n));
}
export function saveRun(run: RunState) {
  write(RUN_KEY(run.puzzleNumber), run);
  // Keep storage tidy: drop runs older than a week.
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (!k?.startsWith(`${PREFIX}run:`)) continue;
      const num = Number(k.slice(`${PREFIX}run:`.length));
      if (num < run.puzzleNumber - 7) localStorage.removeItem(k);
    }
  } catch {
    /* ignore */
  }
}

function emptyStats(): Stats {
  return {
    played: 0,
    escapes: 0,
    currentStreak: 0,
    maxStreak: 0,
    lastPlayed: null,
    stages: Object.fromEntries(STAGES.map((s) => [s, 0])) as Record<Stage, number>,
  };
}

export function loadStats(today: number): Stats {
  const s = { ...emptyStats(), ...(read<Stats>(STATS_KEY) ?? {}) };
  // A missed day breaks the streak.
  if (s.lastPlayed !== null && s.lastPlayed < today - 1) s.currentStreak = 0;
  return s;
}

/** Records a finished run once. Streak = consecutive days played. */
export function recordResult(puzzleNumber: number, ending: Ending): Stats {
  const s = loadStats(puzzleNumber);
  if (s.lastPlayed === puzzleNumber) return s;
  s.played += 1;
  if (ending.escaped) s.escapes += 1;
  s.stages[ending.stage] = (s.stages[ending.stage] ?? 0) + 1;
  s.endings = { ...s.endings, [ending.id]: (s.endings?.[ending.id] ?? 0) + 1 };
  s.currentStreak = s.lastPlayed === puzzleNumber - 1 ? s.currentStreak + 1 : 1;
  s.maxStreak = Math.max(s.maxStreak, s.currentStreak);
  s.lastPlayed = puzzleNumber;
  write(STATS_KEY, s);
  return s;
}

export interface Settings {
  sfx: boolean;
  music: boolean;
  /** 0 to 100. */
  volume: number;
  seenHelp: boolean;
}
export function loadSettings(): Settings {
  return { sfx: true, music: true, volume: 60, seenHelp: false, ...(read<Settings>(SETTINGS_KEY) ?? {}) };
}
export function saveSettings(s: Settings) {
  write(SETTINGS_KEY, s);
}
