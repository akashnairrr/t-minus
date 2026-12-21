"use client";
// Sound effects and looping music, played with Web Audio from the files in public/audio (see art/sound/build.py).
import { ENGINE, LOOP_START, MUSIC, SFX } from "./sounds";

export type Track = keyof typeof MUSIC;
export type Sfx = Exclude<keyof typeof SFX, "explode-low">;

/** What usually plays next, so its file is already here when it's needed. */
const NEXT: Partial<Record<Track, Track>> = { menu: "build", build: "launch" };
const FADE = 0.9;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let sfxOn = true;
let musicOn = true;
let loudness = 0;

const url = (file: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/audio/${file}`;

function ac(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor =
      window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = loudness;
    master.connect(ctx.destination);
    // silent while the player is in another tab or app
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) void ctx?.suspend();
      else void ctx?.resume();
    });
  }
  if (ctx.state !== "running" && !document.hidden) void ctx.resume();
  return ctx;
}

async function load(c: AudioContext, file: string): Promise<AudioBuffer | null> {
  try {
    const res = await fetch(url(file));
    if (!res.ok) return null;
    return await c.decodeAudioData(await res.arrayBuffer());
  } catch {
    // no sound is better than a broken game
    return null;
  }
}

// ---------- effects ----------
// Effects are short, so all of them are kept once loaded.
const effects = new Map<string, Promise<AudioBuffer | null>>();

function effect(c: AudioContext, file: string) {
  let e = effects.get(file);
  if (!e) {
    e = load(c, file);
    effects.set(file, e);
    // a failed download is tried again the next time the sound is needed
    void e.then((b) => b || effects.delete(file));
  }
  return e;
}

/** Sets the volume of everything, 0 to 100. Squared, because that's how loudness feels even along a slider. */
export function setVolume(volume: number) {
  loudness = (volume / 100) ** 2 * 0.8;
  if (ctx && master) master.gain.setTargetAtTime(loudness, ctx.currentTime, 0.03);
}

/** Call from a user gesture so browsers allow sound. */
export function unlockAudio() {
  const c = ac();
  if (!c) return;
  if (sfxOn) for (const s of [...Object.values(SFX), ENGINE]) void effect(c, s.file);
  if (musicOn && wanted && !playing) void play(wanted);
}

export function setSfx(on: boolean) {
  sfxOn = on;
  if (!on) stopRumble();
}

export function sfx(name: Sfx) {
  if (!sfxOn) return;
  const c = ac();
  if (!c) return;
  start(c, name);
  if (name === "explode") {
    start(c, "explode-low");
    duck(c);
  }
}

function start(c: AudioContext, name: keyof typeof SFX) {
  const asked = performance.now();
  const { file, volume } = SFX[name];
  void effect(c, file).then((buffer) => {
    // too late to belong to what's on screen
    if (!buffer || !master || !sfxOn || performance.now() - asked > 400) return;
    const src = c.createBufferSource();
    const gain = c.createGain();
    src.buffer = buffer;
    gain.gain.value = volume;
    src.connect(gain).connect(master);
    src.start();
  });
}

let rumble: { gain: GainNode; src: AudioBufferSourceNode | null } | null = null;

/** Continuous engine rumble during launch. */
export function startRumble(level = 0.5) {
  if (!sfxOn) return;
  const c = ac();
  if (!c || !master) return;
  stopRumble();
  const gain = c.createGain();
  gain.gain.value = 0;
  gain.gain.setTargetAtTime(level * ENGINE.volume, c.currentTime, 0.2);
  gain.connect(master);
  const mine: typeof rumble = { gain, src: null };
  rumble = mine;
  void effect(c, ENGINE.file).then((buffer) => {
    if (buffer && rumble === mine) mine.src = loop(c, buffer, ENGINE.loop, gain);
  });
}

export function stopRumble() {
  if (!rumble || !ctx) return;
  const { gain, src } = rumble;
  rumble = null;
  gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
  src?.stop(ctx.currentTime + 0.8);
}

/** Plays a file round and round without a gap. */
function loop(c: AudioContext, buffer: AudioBuffer, length: number, to: AudioNode) {
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  src.loopStart = LOOP_START;
  src.loopEnd = LOOP_START + length;
  src.connect(to);
  src.start(0, LOOP_START);
  return src;
}

// ---------- music ----------
let wanted: Track | null = null;
let playing: { track: Track; gain: GainNode; src: AudioBufferSourceNode | null } | null = null;

export function setMusic(on: boolean) {
  musicOn = on;
  if (!on) fadeOut();
  else if (wanted && ctx) void play(wanted);
}

/** Fades over to a piece of music. Before the player's first tap it's only remembered, as browsers require. */
export function playMusic(track: Track) {
  wanted = track;
  if (musicOn && ctx) void play(track);
}

async function play(track: Track) {
  if (playing?.track === track) return;
  const c = ac();
  if (!c || !master) return;
  fadeOut();
  const gain = c.createGain();
  gain.gain.value = 0;
  gain.connect(master);
  const mine: NonNullable<typeof playing> = { track, gain, src: null };
  playing = mine;
  const { file, loop: length, volume } = MUSIC[track];
  // a decoded loop is large, so only the one that's playing is kept
  const buffer = await load(c, file);
  if (playing !== mine) return;
  if (!buffer) {
    playing = null;
    return;
  }
  mine.src = loop(c, buffer, length, gain);
  gain.gain.setTargetAtTime(volume, c.currentTime, FADE / 4);
  const next = NEXT[track];
  if (next) void fetch(url(MUSIC[next].file)).catch(() => {});
}

function fadeOut() {
  if (!playing || !ctx) return;
  const { gain, src } = playing;
  playing = null;
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setTargetAtTime(0, ctx.currentTime, FADE / 4);
  src?.stop(ctx.currentTime + FADE * 1.5);
}

/** The music steps back for a moment to make room for an explosion. */
function duck(c: AudioContext) {
  if (!playing?.src) return;
  const { gain, track } = playing;
  gain.gain.setTargetAtTime(MUSIC[track].volume * 0.35, c.currentTime, 0.05);
  gain.gain.setTargetAtTime(MUSIC[track].volume, c.currentTime + 1.4, 0.6);
}
