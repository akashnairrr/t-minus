"use client";
// All sound is synthesised with Web Audio, so there are no audio files to ship.

type Sfx =
  | "good"
  | "perfect"
  | "click"
  | "tick"
  | "go"
  | "accept"
  | "reject"
  | "suggest"
  | "timeout"
  | "attach"
  | "ignite"
  | "explode"
  | "success"
  | "fail";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let musicGain: GainNode | null = null;
let sfxOn = true;
let musicOn = true;
let loudness = 0.5;
let musicTimer: number | null = null;
let rumble: { src: AudioBufferSourceNode; gain: GainNode } | null = null;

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
    musicGain = ctx.createGain();
    musicGain.gain.value = 0.16;
    musicGain.connect(master);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

/** Sets the volume of everything, 0 to 100. Squared, because that's how loudness feels even along a slider. */
export function setVolume(volume: number) {
  loudness = (volume / 100) ** 2;
  if (ctx && master) master.gain.setTargetAtTime(loudness, ctx.currentTime, 0.03);
}

/** Call from a user gesture so browsers allow sound. */
export function unlockAudio() {
  ac();
}

export function setSfx(on: boolean) {
  sfxOn = on;
  if (!on) stopRumble();
}

export function setMusic(on: boolean) {
  musicOn = on;
  if (!on) stopMusic();
}

function tone(
  freq: number,
  start: number,
  dur: number,
  type: OscillatorType = "square",
  vol = 0.25,
  endFreq?: number,
  dest?: AudioNode,
) {
  const c = ac();
  if (!c || !master) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, start);
  if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, start + dur);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(vol, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(dest ?? master);
  o.start(start);
  o.stop(start + dur + 0.05);
}

/** The music drops away for a moment, then comes back all at once. */
export function hush(seconds: number) {
  if (!ctx || !musicGain) return;
  const g = musicGain.gain;
  g.cancelScheduledValues(ctx.currentTime);
  g.setTargetAtTime(0.02, ctx.currentTime, 0.1);
  g.setTargetAtTime(0.16, ctx.currentTime + seconds, 0.02);
}

let noiseBuf: AudioBuffer | null = null;
function noise(c: AudioContext): AudioBuffer {
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}

function burst(start: number, dur: number, vol: number, cutoff: number, endCutoff = 80) {
  const c = ac();
  if (!c || !master) return;
  const src = c.createBufferSource();
  src.buffer = noise(c);
  const f = c.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.setValueAtTime(cutoff, start);
  f.frequency.exponentialRampToValueAtTime(endCutoff, start + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(vol, start);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  src.connect(f).connect(g).connect(master);
  src.start(start);
  src.stop(start + dur + 0.05);
}

export function sfx(name: Sfx) {
  if (!sfxOn) return;
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  switch (name) {
    case "click":
      tone(660, t, 0.05, "square", 0.12);
      break;
    case "tick":
      tone(880, t, 0.08, "square", 0.18);
      break;
    case "go":
      tone(1320, t, 0.25, "square", 0.2);
      break;
    case "accept":
      [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.06, 0.12, "square", 0.18));
      break;
    case "reject":
      tone(160, t, 0.22, "sawtooth", 0.22, 110);
      break;
    case "suggest":
      tone(740, t, 0.08, "triangle", 0.25);
      tone(988, t + 0.08, 0.12, "triangle", 0.25);
      break;
    case "timeout":
      tone(440, t, 0.15, "square", 0.2);
      tone(330, t + 0.15, 0.15, "square", 0.2);
      tone(220, t + 0.3, 0.3, "square", 0.2);
      break;
    case "good":
      tone(988, t, 0.1, "triangle", 0.2);
      tone(1319, t + 0.09, 0.18, "triangle", 0.2);
      break;
    case "perfect":
      [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * 0.07, 0.14, "square", 0.14));
      [1568, 2093].forEach((f, i) => tone(f, t + 0.32 + i * 0.1, 0.35, "triangle", 0.18));
      break;
    case "attach":
      burst(t, 0.12, 0.5, 3000, 400);
      tone(220, t, 0.1, "square", 0.15);
      tone(440, t + 0.08, 0.08, "square", 0.12);
      break;
    case "ignite":
      burst(t, 0.8, 0.6, 1500, 200);
      break;
    case "explode":
      burst(t, 2.2, 1.0, 2500, 40);
      tone(90, t, 1.2, "sawtooth", 0.3, 30);
      break;
    case "success":
      [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, t + i * 0.12, 0.2, "square", 0.16));
      break;
    case "fail":
      [392, 370, 349, 262].forEach((f, i) => tone(f, t + i * 0.25, 0.3, "triangle", 0.25));
      break;
  }
}

/** Continuous engine rumble during launch. */
export function startRumble(level = 0.5) {
  if (!sfxOn) return;
  const c = ac();
  if (!c || !master) return;
  stopRumble();
  const src = c.createBufferSource();
  src.buffer = noise(c);
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = 420;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, c.currentTime);
  g.gain.exponentialRampToValueAtTime(level, c.currentTime + 0.6);
  src.connect(f).connect(g).connect(master);
  src.start();
  rumble = { src, gain: g };
}

export function setRumble(level: number) {
  if (!rumble || !ctx) return;
  rumble.gain.gain.setTargetAtTime(Math.max(level, 0.0001), ctx.currentTime, 0.2);
}

export function stopRumble() {
  if (!rumble || !ctx) return;
  const r = rumble;
  rumble = null;
  r.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
  r.src.stop(ctx.currentTime + 0.8);
}

// A tense little loop in A minor.
const BPM = 116;
const BASS = [45, 45, 57, 45, 43, 43, 55, 43, 41, 41, 53, 41, 40, 40, 52, 44];
const LEAD = [
  69, 0, 72, 0, 76, 0, 72, 74, 67, 0, 71, 0, 74, 0, 71, 72, 65, 0, 69, 0, 72, 0, 69, 71, 64, 0, 68, 0, 71, 0, 76, 0,
];
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

export function startMusic() {
  if (!musicOn || musicTimer !== null) return;
  const c = ac();
  if (!c || !musicGain) return;
  const step = 60 / BPM / 2;
  let next = c.currentTime + 0.1;
  let i = 0;
  const g = musicGain;
  musicTimer = window.setInterval(() => {
    while (next < c.currentTime + 0.3) {
      const b = BASS[Math.floor(i / 2) % BASS.length];
      if (i % 2 === 0) tone(midi(b), next, step * 1.8, "triangle", 0.5, undefined, g);
      const l = LEAD[i % LEAD.length];
      if (l) tone(midi(l), next, step * 0.9, "square", 0.18, undefined, g);
      if (i % 4 === 2) {
        // hi-hat tick
        const src = c.createBufferSource();
        src.buffer = noise(c);
        const f = c.createBiquadFilter();
        f.type = "highpass";
        f.frequency.value = 7000;
        const hg = c.createGain();
        hg.gain.setValueAtTime(0.25, next);
        hg.gain.exponentialRampToValueAtTime(0.0001, next + 0.04);
        src.connect(f).connect(hg).connect(g);
        src.start(next);
        src.stop(next + 0.05);
      }
      next += step;
      i++;
    }
  }, 60);
}

export function stopMusic() {
  if (musicTimer !== null) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}
