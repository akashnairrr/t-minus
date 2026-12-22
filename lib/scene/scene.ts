// The game scene: the launch pad under a burning sky on a dying Earth, the rocket, and the launch animations.
// 3D renders (see art/rocket), a low-poly rocket in softly shaded scenery, moved around on a canvas at the screen's own resolution.
import type { PartId, Stage } from "@/lib/parts";
import type { EndingId } from "@/lib/scoring";
import {
  ALL_PARTS,
  LOWER,
  SEP,
  UPPER,
  blueprint,
  drawPartOutline,
  partBox,
  renderRocket,
  rocketReady,
  silhouette,
  trim,
  stackOffsets,
  type Grade,
  type Sprite,
} from "./rocket";
import { drawPiece } from "./backdrop";
import { MOMENT, between, pose } from "./flight";
import { FREEZE, contactTime } from "./landing";
import { drawEarthBreaking, drawFire, drawGlobe, drawRubble, hash, preloadBlasts, type Globe } from "./blast";
import { ASH, LAND, SKY, SUN_FACE, SUN_HALO, blend } from "./palette";

// Everything is measured in scene units with the origin at the centre of the launch pad's top; up is negative y.
// The scene is at least MIN_H units high and MIN_W wide, and shows more to the sides on a wide screen.
const MIN_H = 240;
const MIN_W = 134;
/** Most pixels the canvas may have, so a big, sharp screen doesn't slow the animations down. */
const MAX_PIXELS = 1_500_000;
/** Units below the pad's top: the pad itself, then the ground. */
const PAD_H = 7;
const BELOW = 21;
/** Scene units per unit of the rocket model. */
const K = 21;
/** How far above its pad position the rocket sits once the camera follows it. */
const FOLLOW = 14;
/** The same once it's flying, higher up so the flame shows. */
const FOLLOW_FLYING = 23;
/** The same for the upper stage flying alone, which is shorter. */
const FOLLOW_UPPER = -42;
/** Fastest a stranded ship turns, in radians per second: about 25 seconds a turn, however long the page stays open. */
const DRIFT_SPIN = 0.25;
/** Seconds after a launch's last event at which a reopened one is shown: about when the results open. */
const SETTLE = 1.4;
/** Middle of the upper stage, in scene units above the rocket's base. */
const UPPER_MIDDLE = 6.3 * K;

const SPACE = "#080506";
/** Seconds after the ground goes until fire and smoke hide the whole scene, for good. */
const BURIED = 2.9;
/** The same for the sky and the land behind the rocket. */
const SKY_LOST = 1.3;
/** How much smaller the ship looks from space, once the camera has pulled back to take in the whole Earth. */
const PULLED = 0.74;
const PULLED_UP = 24;
/** Half the width of the mountains and the ground, in model units. */
const LAND_HALF = 11.2;
// Clouds: x as a share of the width, height above the pad, how fast they pass (1 = with the ground), size, shape.
// Those that pass faster than the ground are in front of the rocket.
const CLOUDS: [number, number, number, number, number][] = [
  [-0.36, 128, 0.62, 0.62, 1],
  [0.12, 190, 0.55, 0.42, 2],
  [0.49, 140, 0.6, 0.45, 3],
  [-0.2, 262, 0.7, 0.8, 3],
  [0.3, 330, 0.8, 0.95, 1],
  [-0.42, 420, 0.85, 1.1, 2],
  [0.12, 470, 0.8, 0.9, 3],
  [-0.4, 560, 1.7, 2.1, 3],
  [0.45, 720, 1.8, 2.3, 1],
  [-0.1, 640, 0.9, 1.1, 1],
];
// Low and deep orange, so the gold outline of the next part is always the brightest thing in the scene.
const SUN = { y: -46, r: 42 };

// Where debris goes through the hull in the patched-hull ending: x, y from the rocket's base, and the turn of the tape.
const HOLES: [number, number, number][] = [
  [9, -103, 0.5],
  [-9, -148, -0.4],
  [8, -165, 0.9],
];
/** The porthole, from the rocket's base. */
const PORTHOLE = [-0.31 * K, -5.2 * K] as const;

export type Tone = "info" | "warn" | "bad" | "good";
export interface LaunchCallbacks {
  onCaption: (text: string, tone: Tone) => void;
  onSound: (name: string, level?: number) => void;
  onFinish: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  colors: string[];
  /** Stays put on screen while the camera moves. */
  screen?: boolean;
  /** A round puff of steam or smoke that swells and thins out, instead of a spark. */
  puff?: boolean;
  /** A wisp: barely there. */
  thin?: boolean;
  /** Drawn behind the rocket. */
  behind?: boolean;
  /** One wide glow for a whole explosion: a glow on every lump of fire paints the screen many times over. */
  glow?: boolean;
  /** Drawn as a bright streak along its path. */
  streak?: boolean;
  /** Drawn over the final fire. */
  ember?: boolean;
  /** Which render to draw, for puffs. */
  piece?: string;
  turn?: number;
  spin?: number;
  grav?: number;
}

/** A fireball playing, and when it started. */
interface Fire {
  x: number;
  y: number;
  size: number;
  at: number;
  dur: number;
  turn: number;
  flip: boolean;
}

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const easeInOut = (t: number) => t * t * (3 - 2 * t);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export class Scene {
  private g: CanvasRenderingContext2D;
  // size in scene units, and canvas pixels per unit
  private w = MIN_W;
  private h = MIN_H;
  private scale = 1;
  /** Players who ask their device for less motion get no shaking, flashes, streaking stars or meteors. */
  reducedMotion = false;

  private stars: { x: number; y: number; b: number; p: number }[] = [];
  private particles: Particle[] = [];
  private meteors: { x: number; y: number; vx: number; vy: number }[] = [];
  /** Parts of a broken rocket, tumbling: centre of the part, and where that is on the whole rocket. */
  private wreck: {
    image: Sprite;
    x: number;
    y: number;
    cx: number;
    cy: number;
    vx: number;
    vy: number;
    turn: number;
    spin: number;
    at: number;
  }[] = [];
  /** Fireballs playing: simulated fire, frame by frame. */
  private fires: Fire[] = [];
  /** From 0 (calm) to 1 (the end): the sky, the glow on the horizon and the falling ash follow it slowly. */
  private heat = 0;
  private boomDue = Infinity;
  private rand = rng(42);

  // build state
  private attached: Partial<Record<PartId, boolean>> = {};
  private highlight: PartId | null = null;
  /** The part that's landing on the rocket, or has just landed. */
  private landing: { part: PartId; grade: Grade; at: number; contact: number; hit: boolean } | null = null;
  private grades: Partial<Record<PartId, Grade>> = {};
  private danger = 0;
  private sprites = new Map<string, Sprite>();
  // Parts taken out of the stack (missed), so the parts above them drop down.
  private offsets = stackOffsets(new Set());
  private missed = new Set<PartId>();

  // launch state
  private launch: {
    stage: Stage;
    start: number | null;
    ending: EndingId;
    events: { at: number; fn: () => void; done?: boolean }[];
    cb: LaunchCallbacks;
  } | null = null;
  private alt = 0;
  private vel = 0;
  private acc = 0;
  private angle = 0;
  private angVel = 0;
  private angAcc = 0;
  private driftX = 0;
  private flame = 0; // 0..1.5
  private sputter = false;
  private upperFlame = 0;
  private windowLit = true;
  private rocketGone = false;
  private upperOnly = false;
  private sep: { alt: number; vel: number; angle: number; angVel: number; x: number } | null = null;
  private space = 0; // 0..1 planet rising into view
  private spaceOn = false;
  private boom: { at: number; inSpace: boolean } | null = null;
  /** Speed among the stars, 0 to 1, and the speed it's heading for. */
  private warp = 0;
  private warpTo = 1;
  /** Fastest the ship may turn on its own in space. */
  private spinMax = DRIFT_SPIN;
  /** The ship's lights: asleep (blue), on reserve (amber) or normal. */
  private mood: "sleep" | "reserve" | null = null;
  /** A distress light blinks on the nose from this moment. */
  private beaconAt = Infinity;
  /** How far the stars have streaked past. */
  private flown = 0;
  private follow = FOLLOW;
  private shake = 0;
  private last = 0;
  private now = 0;
  /** Seconds the scene's clock is ahead of the page's, after skipping to the end of a launch. */
  private ahead = 0;
  /** Seconds of launch to skip before the next frame is drawn. */
  private toSkip = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.g = canvas.getContext("2d")!;
    preloadBlasts();
    const r = this.rand;
    // x and y as shares of the scene, so the sky fills any shape of panel
    for (let i = 0; i < 90; i++) this.stars.push({ x: r() - 0.5, y: r(), b: r(), p: r() * 6 });
  }

  /** Fits the scene to a panel of this size in CSS pixels. */
  resize(width: number, height: number, dpr: number) {
    if (!width || !height) return;
    const canvas = this.g.canvas;
    const fit = Math.min(dpr, Math.sqrt(MAX_PIXELS / (width * height)));
    canvas.width = Math.round(width * fit);
    canvas.height = Math.round(height * fit);
    this.scale = Math.min(canvas.height / MIN_H, canvas.width / MIN_W);
    this.w = canvas.width / this.scale;
    this.h = canvas.height / this.scale;
    this.sprites.clear();
  }

  // ---------- build mode ----------
  setBuild(opts: {
    attached: Partial<Record<PartId, boolean>>;
    missed: PartId[];
    highlight: PartId | null;
    danger: number;
    /** Grade of each scored part: 1 gets no fanfare, 3 gets the most. */
    tiers?: Partial<Record<PartId, Grade>>;
  }) {
    if (this.launch) return;
    this.grades = { ...opts.tiers };
    this.missed = new Set(opts.missed);
    this.offsets = stackOffsets(this.missed);
    this.sprites.clear();
    for (const id of ALL_PARTS) {
      // no fanfare for parts that were already there when the page opened
      if (!opts.attached[id] || this.attached[id] || !this.last) continue;
      const grade = opts.tiers?.[id] ?? 1;
      this.landing = { part: id, grade, at: this.now, contact: contactTime(grade, this.reducedMotion), hit: false };
    }
    this.attached = { ...opts.attached };
    this.highlight = opts.highlight;
    this.danger = opts.danger;
    if (!this.last) this.heat = this.danger;
  }

  /** Seconds since the landing part hit the rocket; negative while it's still on its way. */
  private sinceContact(): number {
    const L = this.landing;
    return L ? this.now - L.at - L.contact : Infinity;
  }

  /** The parts that are on the rocket right now, without one that's still on its way. */
  private fitted(): Partial<Record<PartId, boolean>> {
    return this.landing && this.sinceContact() < 0 ? { ...this.attached, [this.landing.part]: false } : this.attached;
  }

  /** How fast the world around the rocket moves: it slows down for a starship-grade part and freezes on impact. */
  private pace(): number {
    const L = this.landing;
    if (!L || this.reducedMotion) return 1;
    const t = this.sinceContact();
    if (t >= 0) return t < FREEZE[L.grade] ? 0 : 1;
    return L.grade === 3 ? 1 - 0.94 * clamp01((t + L.contact) / 0.3) : 1;
  }

  /** The part hits: the pad shakes and the heavier grades kick up dust. */
  private impact(grade: Grade) {
    this.shake = [0, 0.5, 1.4, 3][grade];
    if (grade === 1) return;
    for (let i = 0; i < (grade === 3 ? 26 : 12); i++) {
      const side = i % 2 ? 1 : -1;
      this.particles.push({
        x: side * (18 + this.rand() * 14),
        y: PAD_H - 6,
        vx: side * (30 + this.rand() * (grade === 3 ? 110 : 50)),
        vy: -2 - this.rand() * 10,
        life: 0,
        max: 0.5 + this.rand() * (grade === 3 ? 1.1 : 0.5),
        size: 3 + this.rand() * (grade === 3 ? 6 : 3),
        colors: [],
        puff: true,
        behind: true,
        piece: `puff-${1 + (i % 3)}`,
        turn: this.rand() * 6,
      });
    }
  }

  /** The whole rocket, its upper stage or its lower stage, as one image. */
  private sprite(stage: "all" | "upper" | "lower"): Sprite {
    const parts = this.fitted();
    const key = JSON.stringify([stage, parts, this.windowLit, this.mood, rocketReady()]);
    let s = this.sprites.get(key);
    if (!s) {
      s = renderRocket(parts, K * this.scale, {
        only: stage === "upper" ? UPPER : stage === "lower" ? LOWER : undefined,
        offsets: this.offsets,
        grades: this.grades,
        lit: this.windowLit || stage === "lower",
        shade:
          this.mood === "sleep"
            ? "rgba(16, 34, 84, 0.58)"
            : this.mood === "reserve"
              ? "rgba(36, 10, 20, 0.5)"
              : undefined,
      });
      this.sprites.set(key, s);
    }
    return s;
  }

  // ---------- launch ----------
  /** `caption` replaces the last caption of the orbit, deep-space and escape animations. */
  startLaunch(
    stage: Stage,
    attached: Partial<Record<PartId, boolean>>,
    cb: LaunchCallbacks,
    caption = "",
    captionTone: Tone = "good",
    ending: EndingId = "escaped",
  ) {
    this.attached = { ...attached };
    this.missed = new Set(ALL_PARTS.filter((id) => !attached[id]));
    this.offsets = stackOffsets(this.missed);
    this.sprites.clear();
    this.highlight = null;
    this.landing = null;
    const ev: { at: number; fn: () => void }[] = [];
    const at = (t: number, fn: () => void) => ev.push({ at: t, fn });
    const cap = (t: number, text: string, tone: Tone = "info") => at(t, () => cb.onCaption(text, tone));

    cap(0, "T-3");
    at(0, () => cb.onSound("tick"));
    cap(1, "T-2");
    at(1, () => cb.onSound("tick"));
    cap(2, "T-1");
    at(2, () => cb.onSound("tick"));

    const ignite = (t: number, acc: number) =>
      at(t, () => {
        this.flame = 1;
        this.acc = acc;
        this.shake = 2;
        cb.onSound("ignite");
        cb.onSound("rumble", 0.6);
      });
    const boomEarth = (t: number) => {
      this.boomDue = t;
      at(t, () => {
        this.boom = { at: this.now, inSpace: this.spaceOn };
        this.shake = this.spaceOn ? 6 : 9;
        cb.onSound("explode");
        cb.onSound("rumbleStop");
      });
      // a rocket still on the ground goes with it
      at(t + 0.85, () => {
        if (this.spaceOn || this.rocketGone) return;
        this.breakUp(ALL_PARTS);
        this.explosion(this.driftX, -this.alt - 70, 70);
        this.rocketGone = true;
        this.flame = 0;
      });
    };
    const finish = (t: number, good = false) =>
      at(t, () => {
        cb.onSound(good ? "success" : "fail");
        cb.onFinish();
      });
    const blowUp = (t: number, part: "all" | "upper") =>
      at(t, () => {
        const y = -this.alt - (part === "upper" ? 140 : 80);
        this.breakUp(part === "upper" ? UPPER : ALL_PARTS);
        this.explosion(this.driftX, y, part === "upper" ? 40 : 70);
        this.shake = 5;
        cb.onSound("explode");
        if (part === "upper") {
          this.attached = { ...this.attached, nose: false, nav: false, life: false, power: false };
        } else {
          this.rocketGone = true;
          this.flame = 0;
          this.acc = 0;
          this.vel = 0;
          cb.onSound("rumbleStop");
        }
      });
    const separate = (t: number) =>
      at(t, () => {
        this.sep = { alt: this.alt, vel: this.vel * 0.6, angle: 0, angVel: 0.4, x: 0 };
        this.upperOnly = true;
        this.flame = 0;
        this.upperFlame = 1;
        this.explosion(0, -this.alt - SEP * K, 10, true);
        cb.onSound("attach");
      });

    switch (stage) {
      case "pad":
        cap(3, "IGNITION…");
        at(3, () => {
          for (let i = 0; i < 30; i++) this.spark();
          cb.onSound("reject");
        });
        cap(4.2, "NO THRUST", "bad");
        boomEarth(5.8);
        finish(8.5);
        break;
      case "ignition":
        ignite(3, 7);
        at(4.1, () => {
          this.sputter = true;
        });
        cap(4.3, "FUEL STARVATION", "bad");
        at(4.9, () => {
          this.flame = 0;
          this.sputter = false;
          this.acc = -40;
          cb.onSound("rumbleStop");
        });
        boomEarth(7);
        finish(9.5);
        break;
      case "liftoff":
        ignite(3, 16);
        cap(4, "LIFTOFF");
        at(4.8, () => {
          this.angAcc = 0.35;
        });
        cap(6.2, "LOSS OF CONTROL", "bad");
        blowUp(7.3, "all");
        boomEarth(9.3);
        finish(11.5);
        break;
      case "maxq":
        ignite(3, 24);
        cap(4, "LIFTOFF");
        cap(6.3, "MAX-Q", "warn");
        at(6.3, () => (this.shake = 4));
        cap(7.2, "STRUCTURAL FAILURE", "bad");
        blowUp(7.4, "upper");
        blowUp(7.9, "all");
        boomEarth(10);
        finish(12.3);
        break;
      default:
        // staging, orbit, deepspace and escaped all pass Max-Q and separate; what follows is up to the ending
        ignite(3, ending === "rough-booster" || ending === "close-booster" ? 19 : 26);
        cap(4, "LIFTOFF");
        if (ending === "rough-booster") {
          at(4.6, () => (this.sputter = true));
          cap(6.3, "BARELY CLIMBING", "warn");
        } else if (ending === "missing-fins") cap(6.3, "OFF TRAJECTORY", "bad");
        else if (ending === "close-fins") cap(5.6, "HOLD ON", "warn");
        else {
          cap(6.3, "MAX-Q", "warn");
          at(6.3, () => (this.shake = 3));
          cap(7.2, "THROTTLE UP");
        }
        cap(8, "STAGE SEPARATION");
        separate(8);
        at(9, () => (this.spaceOn = true));
        this.scriptSpace(ending, { at, cap, boomEarth, finish, cb, caption, captionTone });
    }
    ev.sort((a, b) => a.at - b.at);
    // a scene that hasn't drawn yet doesn't know the time, so its clock starts with the first frame
    this.launch = { stage, start: this.last ? this.now : null, ending, events: ev, cb };
  }

  /** Shows the last moment of a launch that was already watched, without playing it or its sounds. */
  showEnding(stage: Stage, attached: Partial<Record<PartId, boolean>>, ending: EndingId) {
    const quiet = { onCaption: () => {}, onSound: () => {}, onFinish: () => {} };
    this.startLaunch(stage, attached, quiet, "", "good", ending);
    this.toSkip = this.launch!.events.at(-1)!.at + SETTLE;
  }

  /** Runs the launch up to its last moment. Nothing is drawn meanwhile, so it takes a few milliseconds. */
  private skip() {
    const step = 1 / 60;
    for (; this.toSkip > 0; this.toSkip -= step) {
      this.update(step);
      this.now += step;
      this.ahead += step;
    }
    this.last = this.now;
  }

  /** What happens once the ship is in space, ending by ending. How it moves meanwhile is in flight.ts. */
  private scriptSpace(
    ending: EndingId,
    s: {
      at: (t: number, fn: () => void) => void;
      cap: (t: number, text: string, tone?: Tone) => void;
      boomEarth: (t: number) => void;
      finish: (t: number, good?: boolean) => void;
      cb: LaunchCallbacks;
      caption: string;
      captionTone: Tone;
    },
  ) {
    const { at, cap, boomEarth, finish, cb, captionTone } = s;
    const last = (t: number, fallback: string) => cap(t, s.caption || fallback, captionTone);
    const cutEngine = (t: number) =>
      at(t, () => {
        this.upperFlame = 0;
        this.sputter = false;
        cb.onSound("rumbleStop");
      });
    const engage = (t: number, flame: number, speed: number, quietAt = t + 1.6) => {
      at(t, () => {
        this.upperFlame = flame;
        this.warp = Math.max(this.warp, 0.01);
        this.warpTo = speed;
        cb.onSound("ignite");
        cb.onSound("rumble", 0.4);
      });
      at(quietAt, () => cb.onSound("rumbleStop"));
    };
    const flicker = (t: number, times: number, on: boolean) => {
      for (let i = 0; i < times; i++) {
        at(t + i * 0.32, () => (this.windowLit = false));
        at(t + i * 0.32 + 0.14, () => (this.windowLit = true));
      }
      if (!on) at(t + times * 0.32, () => (this.windowLit = false));
    };
    const reachOrbit = () => {
      cap(10.5, "ORBIT REACHED", "good");
      at(10.5, () => {
        this.acc = 0;
        this.vel = 30;
      });
      cutEngine(10.5);
    };
    const earthGone = () => {
      boomEarth(11.6);
      cap(11.8, "EARTH IS GONE", "warn");
    };

    switch (ending) {
      case "missing-power":
        flicker(8.6, 2, false);
        cutEngine(9.2);
        at(9.2, () => cb.onSound("timeout"));
        at(10.8, () => {
          this.acc = 0;
          this.vel = 30;
        });
        cap(9.2, "POWER FAILURE", "bad");
        cap(11.2, "FALLING BACK", "bad");
        at(MOMENT.crash, () => {
          this.rocketGone = true;
          this.explosion(22, BELOW - 46 - this.cameraHeight(), 14, true);
          this.shake = 1.5;
          cb.onSound("explode");
        });
        boomEarth(MOMENT.crash + 1.4);
        finish(MOMENT.crash + 3.8);
        return;
      case "missing-life":
        reachOrbit();
        flicker(11.4, 3, false);
        at(12.4, () => {
          this.mood = "sleep";
          cb.onSound("timeout");
        });
        cap(12.4, s.caption || "LIFE SUPPORT OFFLINE", "bad");
        cap(14.6, "NO RESPONSE", "bad");
        boomEarth(16.2);
        finish(18.4);
        return;
      case "missing-nav":
        reachOrbit();
        earthGone();
        at(13, () => {
          this.angAcc = 0.3;
          cb.onSound("timeout");
        });
        cap(13, s.caption || "NO COURSE SET", "bad");
        finish(16);
        return;
      case "missing-fins":
        cap(10.5, "WRONG WAY", "bad");
        cutEngine(10.5);
        earthGone();
        at(13, () => cb.onSound("timeout"));
        cap(13.4, s.caption || "HEADING FOR VENUS", "bad");
        finish(16.6);
        return;
      case "rough-booster":
        cap(10.4, "EDGE OF SPACE", "warn");
        boomEarth(12.2);
        at(12.2, () => (this.shake = 9));
        cap(12.6, "EARTH IS GONE", "warn");
        last(14.6, "BARELY CLEAR");
        at(16, () => cb.onSound("rumbleStop"));
        finish(16.4, true);
        return;
      case "rough-fuel":
        reachOrbit();
        earthGone();
        engage(13, 1.4, 1);
        cap(13, "COURSE LOCKED · ENGAGE", "good");
        at(14.7, () => {
          this.sputter = true;
          this.warpTo = 0;
        });
        cutEngine(15.6);
        at(15.6, () => {
          this.angAcc = 0.05;
          this.spinMax = 0.07;
          cb.onSound("timeout");
        });
        last(15.7, "TANKS EMPTY");
        finish(17.6, true);
        return;
      case "close-booster":
        reachOrbit();
        earthGone();
        at(MOMENT.shockwave, () => {
          this.shake = 8;
          cb.onSound("explode");
        });
        last(MOMENT.shockwave + 0.2, "SHOCKWAVE HIT");
        engage(15, 0.9, 0.5);
        cap(15.2, "STILL ALIVE", "good");
        finish(17, true);
        return;
      case "close-fuel":
        reachOrbit();
        earthGone();
        at(13, () => {
          this.upperFlame = 0.8;
          cb.onSound("ignite");
        });
        at(13.9, () => (this.sputter = true));
        cutEngine(14.4);
        last(14.5, "FUEL RESERVE");
        at(15, () => {
          this.beaconAt = this.now;
          cb.onSound("suggest");
        });
        cap(15.8, "SENDING SOS", "warn");
        at(16.8, () => cb.onSound("suggest"));
        finish(17.6, true);
        return;
      case "close-life":
        reachOrbit();
        earthGone();
        engage(13, 0.8, 0.3);
        cap(13, "COURSE LOCKED · ENGAGE", "good");
        flicker(14.4, 1, false);
        at(14.8, () => (this.mood = "sleep"));
        last(14.9, "HIBERNATION");
        finish(17, true);
        return;
      case "close-power":
        reachOrbit();
        earthGone();
        engage(13, 1.2, 0.8);
        cap(13, "COURSE LOCKED · ENGAGE", "good");
        flicker(14, 3, false);
        at(14.96, () => {
          this.mood = "reserve";
          this.upperFlame = 0.45;
          this.warpTo = 0.2;
          cb.onSound("timeout");
        });
        last(15.1, "LOW POWER MODE");
        finish(17, true);
        return;
      case "close-nose":
        reachOrbit();
        earthGone();
        MOMENT.holes.forEach((t, i) =>
          at(t, () => {
            this.shake = 2.5;
            const [x, y] = HOLES[i];
            const p = this.onShip(x, y);
            this.explosion(p.x, p.y, 8, true);
            cb.onSound("attach");
          }),
        );
        cap(12.9, "HULL BREACH", "bad");
        for (const t of MOMENT.patches) at(t, () => cb.onSound("click"));
        last(15.5, "HULL PATCHED");
        engage(16, 1.2, 0.7);
        finish(17.6, true);
        return;
      case "close-nav":
        reachOrbit();
        earthGone();
        engage(13, 1.3, 0.8);
        cap(13, "COURSE LOCKED?", "warn");
        cap(14.4, "RECALCULATING", "warn");
        last(16, "COURSE CORRECTING");
        finish(17.8, true);
        return;
      case "close-fins":
        reachOrbit();
        earthGone();
        engage(13, 1.4, 0.9);
        last(14, "WOBBLED CLEAR");
        finish(15.8, true);
        return;
      default: {
        // a clean escape; a perfect ship flies on until it reaches the new planet
        const home = ending === "new-earth";
        reachOrbit();
        earthGone();
        engage(13, 1.6, 1);
        cap(13, "COURSE LOCKED · ENGAGE", "good");
        if (home) at(16.4, () => (this.warpTo = 0));
        last(home ? 17.8 : 14.8, "ESCAPED!");
        finish(home ? 18.8 : 15.8, true);
      }
    }
  }

  /** How far the camera has climbed. */
  private cameraHeight() {
    return Math.max(0, this.alt - this.follow);
  }

  private spark() {
    this.particles.push({
      x: (this.rand() - 0.5) * 16,
      y: -2,
      vx: (this.rand() - 0.5) * 60,
      vy: -this.rand() * 55,
      life: 0,
      max: 0.4 + this.rand() * 0.5,
      size: 2,
      colors: ["#fff4e0", "#ffc145", "#ff5a1f"],
      grav: 120,
    });
  }

  /** Where a point on the ship, measured from its base, is in the world. */
  private onShip(x: number, y: number) {
    const p = this.pull();
    const k = 1 - (1 - PULLED) * p;
    return { x: x * k, y: -this.alt - UPPER_MIDDLE - PULLED_UP * p + (y + UPPER_MIDDLE) * k };
  }

  /** From 0 to 1 as the camera pulls back in space. */
  private pull() {
    return this.upperOnly ? between(this.launchTime(), 8.9, 11.2) : 0;
  }

  /** A fireball with a hot flash, a ring of pressure and streaks of burning metal. */
  private explosion(x: number, y: number, n: number, small = false) {
    const big = small ? 62 : 250;
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      life: 0,
      max: small ? 0.4 : 0.9,
      size: small ? 60 : 240,
      colors: [],
      glow: true,
    });
    this.fires.push({ x, y, size: big, at: this.now, dur: small ? 0.9 : 2, turn: this.rand() * 6.3, flip: false });
    if (!small) {
      this.rings.push({ x, y, at: this.now });
      for (let i = 0; i < 4; i++)
        this.fires.push({
          x: x + (this.rand() - 0.5) * 70,
          y: y + (this.rand() - 0.5) * 110,
          size: 100 + this.rand() * 70,
          at: this.now + 0.08 + this.rand() * 0.45,
          dur: 1.5,
          turn: this.rand() * 6.3,
          flip: i % 2 === 0,
        });
    }
    for (let i = 0; i < (small ? 16 : 40 + n / 2); i++) {
      const a = this.rand() * Math.PI * 2;
      const s = (small ? 40 : 90) + this.rand() * (small ? 90 : 330);
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - (small ? 0 : 30),
        life: 0,
        max: 0.5 + this.rand() * (small ? 0.5 : 1.3),
        size: 0.7 + this.rand() * 1.5,
        colors: ["#fff6de", "#ffd36a", "#ff9a30", "#ff5a1f", "#a8260c"],
        grav: this.spaceOn ? 0 : 90,
        streak: true,
      });
    }
  }
  private rings: { x: number; y: number; at: number }[] = [];

  /** The rocket comes apart: each part that was built flies off on its own. */
  private breakUp(ids: PartId[]) {
    for (const id of ids) {
      if (!this.attached[id]) continue;
      const b = partBox(id, this.offsets[id]);
      const image = trim(
        renderRocket(this.attached, K * this.scale, {
          only: [id],
          offsets: this.offsets,
          grades: this.grades,
          lit: this.windowLit,
        }),
        b,
        K * this.scale,
        // grades differ a little in size, and the back fins reach out further than the front ones
        id === "fins" ? 1.3 : 0.5,
      );
      this.scorch(image);
      const [cx, cy] = [(b.x + b.w / 2) * K, (b.y + b.h / 2) * K];
      const side =
        id === "power" || id === "nose" ? 1 : id === "life" || id === "fuel" ? -1 : this.rand() < 0.5 ? -1 : 1;
      this.wreck.push({
        image,
        x: this.driftX + cx,
        y: cy - this.alt,
        cx,
        cy,
        vx: side * (34 + this.rand() * 70),
        vy: this.vel * -0.35 - 50 - this.rand() * 80,
        turn: this.angle,
        spin: side * (1.2 + this.rand() * 2.4),
        at: this.now,
      });
    }
  }

  /** Burns a part black, unevenly, with a few edges still glowing. */
  private scorch(image: Sprite) {
    const { width: w, height: h } = image.canvas;
    const c = image.canvas.getContext("2d")!;
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = "source-atop";
    c.fillStyle = "rgba(16, 9, 8, 0.5)";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) {
      const [x, y, r] = [this.rand() * w, this.rand() * h, (0.2 + this.rand() * 0.35) * Math.max(w, h)];
      const spot = c.createRadialGradient(x, y, 0, x, y, r);
      const hot = i > 6;
      spot.addColorStop(0, hot ? "rgba(255, 130, 40, 0.75)" : "rgba(10, 5, 5, 0.85)");
      spot.addColorStop(1, hot ? "rgba(255, 70, 20, 0)" : "rgba(10, 5, 5, 0)");
      c.fillStyle = spot;
      c.fillRect(0, 0, w, h);
    }
    c.restore();
  }

  // ---------- frame ----------
  frame(ms: number) {
    const now = ms / 1000 + this.ahead;
    const dt = this.last ? Math.min(0.05, now - this.last) : 0.016;
    this.last = now;
    this.now = now;
    if (this.toSkip > 0) this.skip();
    if (this.landing && !this.landing.hit && this.sinceContact() >= 0) {
      this.landing.hit = true;
      if (!this.reducedMotion) this.impact(this.landing.grade);
    }
    this.update(dt * this.pace());
    this.draw();
  }

  private update(dt: number) {
    const L = this.launch;
    const calm = this.reducedMotion;
    if (L) {
      L.start ??= this.now;
      const t = this.now - L.start;
      for (const e of L.events) {
        if (!e.done && t >= e.at) {
          e.done = true;
          e.fn();
        }
      }
      if (this.flame > 0 || this.acc !== 0 || this.vel !== 0) {
        this.vel += this.acc * dt;
        this.alt += this.vel * dt;
        if (this.alt < 0) {
          // landed back on the pad
          if (this.vel < -8) {
            this.explosion(0, -10, 40);
            this.shake = 4;
            L.cb.onSound("explode");
            this.angle = 0.12;
          }
          this.alt = 0;
          this.vel = 0;
          this.acc = 0;
        }
      }
      this.angVel += this.angAcc * dt;
      if (this.upperOnly) this.angVel = Math.min(this.angVel, this.spinMax);
      this.angle += this.angVel * dt;
      // with reduced motion a stranded ship just tips over
      if (calm && this.upperOnly) this.angle = Math.min(this.angle, 0.35);
      if (Math.abs(this.angle) > 0.05 && !this.spaceOn) this.driftX += Math.sin(this.angle) * this.vel * dt * 0.6;
      if (this.sep) {
        this.sep.vel -= 25 * dt;
        this.sep.alt += this.sep.vel * dt;
        this.sep.angVel = Math.min(1, this.sep.angVel + 0.3 * dt);
        this.sep.angle += this.sep.angVel * dt;
        this.sep.x -= 6 * dt;
      }
      if (this.spaceOn) this.space = Math.min(1, this.space + dt * 0.5);
      if (this.upperOnly) this.follow = Math.max(FOLLOW_UPPER, this.follow - dt * 30);
      else if (this.alt > 30 && !this.rocketGone) this.follow = Math.min(FOLLOW_FLYING, this.follow + dt * 8);
      if (this.warp > 0) {
        this.warp += Math.max(-dt * 0.6, Math.min(dt * 0.8, Math.max(0.002, this.warpTo) - this.warp));
        this.flown += this.warp * 400 * dt;
      }
      // exhaust smoke
      if (this.flame > 0 && !this.rocketGone && !this.upperOnly) {
        const low = this.alt < 30;
        for (let i = 0; i < 2; i++) {
          const side = this.rand() < 0.5 ? -1 : 1;
          this.particles.push({
            x: this.driftX + (low ? side * this.rand() * 16 : (this.rand() - 0.5) * 9),
            y: Math.min(PAD_H - 5, -this.alt + 36),
            vx: low ? side * (20 + this.rand() * 95) : (this.rand() - 0.5) * 12,
            vy: low ? -2 - this.rand() * 16 : 14 + this.rand() * 12,
            life: 0,
            max: 1.2 + this.rand() * 1.8,
            size: (low ? 8 : 6) + this.rand() * 8,
            colors: [],
            puff: true,
            behind: true,
            piece: `puff-${1 + Math.floor(this.rand() * 3)}`,
            turn: (this.rand() - 0.5) * 0.8,
            spin: side * 0.3,
          });
        }
      }
    } else if (!calm && this.rand() < 0.12) {
      // idle: venting steam and the odd meteor
      const side = this.rand() < 0.5 ? -1 : 1;
      this.particles.push({
        x: side * (24 + this.rand() * 12),
        y: 1,
        vx: side * (4 + this.rand() * 5),
        vy: -3 - this.rand() * 4,
        life: 0,
        max: 1.4 + this.rand(),
        size: 2 + this.rand() * 1.6,
        thin: true,
        colors: [],
        puff: true,
        behind: true,
        piece: `puff-${1 + Math.floor(this.rand() * 3)}`,
      });
    }
    if (!calm && this.rand() < 0.004 + this.danger * 0.014 && this.space < 0.5) {
      this.meteors.push({
        x: this.rand() * this.w * 0.9 - this.w * 0.3,
        y: this.top - 5,
        vx: -30 - this.rand() * 30,
        vy: 60 + this.rand() * 40,
      });
    }
    for (const m of this.meteors) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
    }
    this.meteors = this.meteors.filter((m) => m.y < PAD_H && m.x > -this.w / 2 - 20);
    for (const p of this.particles) {
      p.life += dt;
      p.vy += (p.grav ?? 0) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.98;
      if (p.streak) {
        p.vx *= 0.975;
        p.vy *= 0.965;
      }
      if (p.spin) p.turn = (p.turn ?? 0) + p.spin * dt;
    }
    this.particles = this.particles.filter((p) => p.life < p.max);
    if (this.particles.length > 700) this.particles.splice(0, this.particles.length - 700);
    for (const d of this.wreck) {
      d.vy += 60 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.turn += d.spin * dt;
      // burning pieces trail fire and smoke
      if (!calm && this.now - d.at < 2.2 && this.rand() < 0.18)
        this.fires.push({
          x: d.x,
          y: d.y,
          size: 38 + this.rand() * 28,
          at: this.now - 0.25,
          dur: 1.5,
          turn: this.rand() * 6.3,
          flip: false,
        });
    }
    this.fires = this.fires.filter((f) => this.now - f.at < f.dur);
    this.rings = this.rings.filter((f) => this.now - f.at < 0.8);
    const goal = L ? (this.boom ? 1 : 0.85) : this.danger;
    this.heat = this.last ? this.heat + (goal - this.heat) * Math.min(1, dt * 1.4) : goal;
    this.shake = calm ? 0 : Math.max(this.danger > 0.6 ? 0.35 : 0, this.shake - dt * 3);
  }

  /** The scene's top edge. */
  private get top() {
    return BELOW - this.h;
  }

  /** Seconds since the countdown began. */
  private launchTime() {
    return this.now - (this.launch?.start ?? this.now);
  }

  private draw() {
    const g = this.g;
    const s = this.scale;
    const cam = this.cameraHeight();
    const sx = (this.rand() - 0.5) * this.shake;
    const sy = (this.rand() - 0.5) * this.shake;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.imageSmoothingQuality = "high";
    // the sky doesn't shake, so no gap opens at the edges
    g.translate(g.canvas.width / 2, (this.h - BELOW) * s);
    g.scale(s, s);
    if (this.drawImpactFrame()) return;
    if (this.boom && !this.boom.inSpace && this.now - this.boom.at >= BURIED) {
      // the fire hides everything else by now
      g.translate(sx, sy);
      this.drawInferno(false, cam);
      this.drawParticles(cam, false, true);
      return;
    }
    this.zoomOnLanding();
    // once the sky is all fire, the land behind it needn't be drawn
    const lost = this.boom && !this.boom.inSpace && this.now - this.boom.at >= SKY_LOST;
    if (!lost) this.drawSky(cam);
    this.drawAfterglow();
    g.translate(sx, sy);

    this.drawHome();
    this.drawVenus();
    if (this.space > 0) this.drawPlanet();
    if (!lost) this.drawGround(cam);
    if (this.boom && !this.boom.inSpace) this.drawInferno(true, cam);

    if (!this.launch) this.drawToBuild(cam);
    this.drawParticles(cam, true);
    if (this.sep && !this.rocketGone)
      this.drawShip(this.sprite("lower"), this.sep.x, cam - this.sep.alt, this.sep.angle, 0);
    if (!this.rocketGone) {
      const y =
        cam -
        this.alt -
        Math.min(1, this.warp * this.warp + (this.launch?.ending === "new-earth" && this.launchTime() > 16 ? 1 : 0)) *
          22;
      if (this.launch?.ending === "new-earth" && this.launchTime() > 15) this.drawArrival(y);
      else {
        g.save();
        this.recoil();
        if (this.launch) {
          const at = pose(this.launch.ending, this.launchTime(), this.reducedMotion);
          const middle = this.upperOnly ? UPPER_MIDDLE : 80;
          const p = this.pull();
          const far = 1 - (1 - PULLED) * p;
          g.translate(at.x, y - middle - PULLED_UP * p + at.y);
          g.rotate(at.turn);
          g.scale(at.size * far, at.size * far);
          this.drawReentry();
          g.translate(0, middle - y);
        }
        this.drawShip(
          this.sprite(this.upperOnly ? "upper" : "all"),
          this.spaceOn ? 0 : this.driftX,
          y,
          this.angle,
          this.upperOnly ? this.upperFlame : this.flame,
        );
        g.restore();
      }
      if (!this.launch) {
        this.drawDarkness();
        this.drawHighlight();
        this.drawLanding();
      }
    }

    for (const d of this.wreck) {
      g.save();
      g.translate(d.x, d.y + cam);
      g.rotate(d.turn);
      g.translate(-d.cx, -d.cy);
      this.blit(d.image);
      g.restore();
    }
    this.drawFires(cam);
    this.drawParticles(cam, false);
    this.drawClouds(cam, true);
    this.drawAsh(cam);
    if (this.boom && !this.boom.inSpace) this.drawInferno(false, cam);
    this.drawFlash();
    this.drawParticles(cam, false, true);
  }

  private drawParticles(cam: number, behind: boolean, embers = false) {
    const g = this.g;
    for (const p of this.particles) {
      if (!p.behind === behind || !p.ember === embers || p.life < 0) continue;
      const t = p.life / p.max;
      if (p.puff || p.glow) {
        this.drawPuff(p, t, p.screen ? 0 : cam);
        continue;
      }
      if (p.streak) {
        g.save();
        g.globalCompositeOperation = "lighter";
        g.globalAlpha = 1 - t * t;
        g.strokeStyle = p.colors[Math.min(p.colors.length - 1, Math.floor(t * p.colors.length))];
        g.lineWidth = p.size;
        g.lineCap = "round";
        const y = p.y + (p.screen ? 0 : cam);
        g.beginPath();
        g.moveTo(p.x, y);
        g.lineTo(p.x - p.vx * 0.055, y - p.vy * 0.055);
        g.stroke();
        g.restore();
        continue;
      }
      g.fillStyle = p.colors[Math.min(p.colors.length - 1, Math.floor(t * p.colors.length))];
      g.globalAlpha = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1;
      const size = p.size * (p.colors.length > 4 ? 1 - t * 0.4 : 1 + t * 0.8);
      g.beginPath();
      g.arc(p.x, p.y + (p.screen ? 0 : cam), size / 2, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  }

  /** A soft particle: a puff that swells and thins out, or the glow of an explosion. */
  private drawPuff(p: Particle, t: number, cam: number) {
    const g = this.g;
    let size = p.size;
    if (p.glow) {
      g.globalAlpha = 1 - t;
      g.globalCompositeOperation = "lighter";
      this.drawGlow(p.x, p.y + cam, size * (0.5 + easeOut(clamp01(t * 2.2)) * 0.5), "fire");
      if (t < 0.4 && !this.reducedMotion) this.drawGlow(p.x, p.y + cam, size * 0.7 * (1 - t * 2), "star");
      g.globalCompositeOperation = "source-over";
      g.globalAlpha = 1;
      return;
    }
    size *= 0.55 + easeOut(t) * 1.3;
    g.globalAlpha = Math.min(0.95, (1 - t) * 1.7) * (p.thin ? 0.35 : 1);
    // too soft to need the slow, careful scaling
    g.imageSmoothingQuality = "low";
    g.save();
    g.translate(p.x, p.y + cam);
    if (p.turn) g.rotate(p.turn);
    drawPiece(g, p.piece!, 0, 0, size);
    g.restore();
    g.imageSmoothingQuality = "high";
    g.globalAlpha = 1;
  }

  private drawSky(cam: number) {
    const g = this.g;
    const { w, h, top } = this;
    // the burning horizon sinks out of view on the way up
    const sink = cam * 0.55;
    g.fillStyle = SPACE;
    g.fillRect(-w / 2, top, w, h);
    const heat = easeInOut(clamp01(this.heat));
    const [high, low] = [SKY[0][0], SKY[SKY.length - 1][0]];
    const sky = g.createLinearGradient(0, top + high * h + sink, 0, top + low * h + sink);
    for (const [at, calm, doom] of SKY) sky.addColorStop((at - high) / (low - high), blend(calm, doom, heat));
    g.fillStyle = sky;
    g.fillRect(-w / 2, top, w, h);

    // stars, more of them the higher the ship
    const flying = this.launch && this.spaceOn ? this.launch.ending : null;
    const night = flying === "missing-nav" ? 1 - 0.65 * between(this.launchTime(), 13, 20) : 1;
    g.save();
    if (flying === "close-nav") {
      // the sky turns with the ship as it changes its mind
      const t = this.launchTime();
      const grow = 1 + 0.4 * between(t, 13, 14);
      g.translate(0, top + h / 2);
      g.rotate(-pose(flying, t, this.reducedMotion).turn * 0.6);
      g.scale(grow, grow);
      g.translate(0, -top - h / 2);
    }
    const k = clamp01(cam / 420);
    for (const st of this.stars) {
      const vis = clamp01((0.42 - st.y) * 2.2) * (st.b > 0.5 ? 1 : 0) + k * 1.2;
      const twinkle = this.reducedMotion ? 0.9 : 0.75 + 0.25 * Math.sin(this.now * 2 + st.p);
      const a = night * Math.min(1, vis * twinkle * (0.5 + st.b * 0.5));
      if (a < 0.08) continue;
      g.globalAlpha = a;
      g.fillStyle = st.b > 0.8 ? "#ffe9a8" : "#fff4e0";
      const r = 0.6 + st.b * 0.7;
      if (this.warp > 0 && !this.reducedMotion) {
        const y = (st.y * h + this.flown * (0.5 + st.b)) % h;
        g.fillRect(st.x * w, top + y, r, r + this.warp * 26 * st.b);
      } else {
        const [x, y] = [st.x * w, top + st.y * h];
        if (st.b > 0.8) {
          g.globalAlpha = a * 0.5;
          this.drawGlow(x, y, r * 5, "star");
          g.globalAlpha = a;
        }
        g.beginPath();
        g.arc(x, y, r * 0.75, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
    g.globalAlpha = 1;

    if (this.warp === 0) drawPiece(g, "moon", -w * 0.33, top + h * 0.22 + cam * 0.04, K * 0.85);
    this.drawSun(SUN.y + sink * 1.4);
    this.drawClouds(cam, false);

    for (const m of this.meteors) {
      // a tail of fire that fades out behind it
      const [dx, dy] = [m.vx * 0.24, m.vy * 0.24];
      const v = Math.hypot(m.vx, m.vy);
      const [nx, ny] = [(m.vy / v) * 3.4, (-m.vx / v) * 3.4];
      const tail = g.createLinearGradient(m.x, m.y, m.x - dx, m.y - dy);
      tail.addColorStop(0, "rgba(255, 226, 150, 0.95)");
      tail.addColorStop(0.25, "rgba(255, 140, 50, 0.75)");
      tail.addColorStop(1, "rgba(196, 40, 30, 0)");
      this.drawGlow(m.x, m.y, 13, "fire");
      g.fillStyle = tail;
      g.beginPath();
      g.moveTo(m.x + nx, m.y + ny);
      g.quadraticCurveTo(m.x - dx * 0.3 + nx * 0.7, m.y - dy * 0.3 + ny * 0.7, m.x - dx, m.y - dy);
      g.quadraticCurveTo(m.x - dx * 0.3 - nx * 0.7, m.y - dy * 0.3 - ny * 0.7, m.x - nx, m.y - ny);
      g.fill();
      g.save();
      g.translate(m.x, m.y);
      g.rotate(this.now * 3 + m.vx);
      drawPiece(g, m.vx < -45 ? "meteor-1" : "meteor-2", 0, 0, 14);
      g.restore();
    }
  }

  private drawClouds(cam: number, front: boolean) {
    const g = this.g;
    if (this.spaceOn && this.space > 0.3) return;
    for (const [x, height, speed, size, shape] of CLOUDS) {
      if (speed > 1 !== front) continue;
      const y = (cam - height) * speed - (1 - speed) * Math.min(height, 170);
      if (y < this.top - 60 || y > BELOW + 60) continue;
      const drift = (this.reducedMotion ? 0 : Math.sin(this.now * 0.05 + height) * 8) + Math.sign(x) * this.gust();
      drawPiece(g, `cloud-${shape}`, x * this.w + drift, y, K * size);
    }
  }

  /** The sun behind the mountains: a soft disc in a wide glow. */
  private drawSun(y: number) {
    const g = this.g;
    if (y - SUN.r * 3 > BELOW) return;
    const hot = this.heat > 0.5 ? SUN_HALO.doom : SUN_HALO.calm;
    const halo = g.createRadialGradient(0, y, SUN.r * 0.8, 0, y, SUN.r * 3);
    halo.addColorStop(0, `rgba(${hot}, 0.42)`);
    halo.addColorStop(0.35, `rgba(${hot}, 0.16)`);
    halo.addColorStop(1, `rgba(${hot}, 0)`);
    g.fillStyle = halo;
    g.beginPath();
    g.arc(0, y, SUN.r * 3, 0, Math.PI * 2);
    g.fill();
    const disc = g.createLinearGradient(0, y - SUN.r, 0, y + SUN.r);
    SUN_FACE.forEach((c, i) => disc.addColorStop(i / 2, c));
    g.fillStyle = disc;
    g.beginPath();
    g.arc(0, y, SUN.r, 0, Math.PI * 2);
    g.fill();
    // bars of smoke across its face
    g.fillStyle = "rgba(10, 7, 7, 0.34)";
    for (const [dy, half, tall] of [
      [-14, 60, 3.4],
      [-4, 74, 5],
      [10, 66, 7],
    ] as const) {
      g.beginPath();
      g.ellipse(dy * 0.6, y + dy, half, tall, 0, 0, Math.PI * 2);
      g.fill();
    }
  }

  /** A round glow, painted once and then reused. */
  private drawGlow(x: number, y: number, r: number, kind: "fire" | "star" | "night" | "alarm") {
    const image = this.cached(`glow:${kind}`, () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 128;
      const c = canvas.getContext("2d")!;
      const fade = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      const [r0, g0, b0] = {
        fire: [255, 130, 40],
        star: [255, 236, 190],
        night: [110, 180, 255],
        alarm: [255, 60, 50],
      }[kind];
      for (const [at, a] of [
        [0, 0.75],
        [0.3, 0.36],
        [0.65, 0.08],
        [1, 0],
      ])
        fade.addColorStop(at, `rgba(${r0}, ${g0}, ${b0}, ${a})`);
      c.fillStyle = fade;
      c.fillRect(0, 0, 128, 128);
      return { canvas, x: 64, y: 64 };
    });
    this.g.drawImage(image.canvas, x - r, y - r, r * 2, r * 2);
  }

  /** The launch tower beside the pad. Its two arms hold the rocket, and swing away before the engines light. */
  private drawTower(cam: number) {
    const g = this.g;
    const away = this.launch ? easeOut(clamp01((this.launchTime() - 1.6) / 1.2)) : 0;
    const reach = 2.5 * (1 - away * 0.9);
    for (const z of away < 1 ? [3.3, 5.3] : [])
      drawPiece(g, "arm", (3.65 - reach) * K, cam - z * K, (reach / 1.75) * K, K);
    drawPiece(g, "tower", 0, cam, K);
    const lit = this.reducedMotion || Math.sin(this.now * 3) > 0;
    g.fillStyle = lit ? "#ff5a1f" : "#5a1a0c";
    g.fillRect(4.05 * K - 1.6, cam - 8.75 * K, 3.2, 3.2);
  }

  private drawGround(cam: number) {
    const g = this.g;
    // stretched to the sides when the panel is wider than the renders
    const wide = Math.max(K, this.w / 2 / LAND_HALF + 0.5);
    if (cam < 420) {
      drawPiece(g, "far", 0, 16 + cam * 0.5, wide, K);
      g.fillStyle = LAND.far;
      g.fillRect(-this.w / 2 - 4, -21 + cam * 0.5, this.w + 8, 60 + cam * 0.5);
      this.drawHorizonFire(cam);
      drawPiece(g, "near", 0, 11 + cam * 0.7, wide, K);
      g.fillStyle = LAND.near;
      g.fillRect(-this.w / 2 - 4, -8 + cam * 0.7, this.w + 8, 60 + cam * 0.3);
    }
    if (cam < BELOW + 34) drawPiece(g, "ground", 0, cam, wide, K);
    if (cam < 230) this.drawTower(cam);
    if (cam > BELOW + 20) return;
    // glowing cracks, brighter as the planet gets closer to breaking
    const pulse = this.reducedMotion ? 0.6 : 0.5 + 0.5 * Math.sin(this.now * (1.5 + this.danger * 2));
    g.globalAlpha = Math.min(1, this.danger * 1.4) * (0.7 + 0.3 * pulse);
    drawPiece(g, "cracks", 0, cam, wide, K);
    g.globalAlpha = 1;
    drawPiece(g, "depot", -6.4 * K, cam + 3, K);
    drawPiece(g, "pad", 0, cam, K);
  }

  private blit(s: Sprite) {
    const k = 1 / this.scale;
    this.g.drawImage(s.canvas, -s.x * k, -s.y * k, s.canvas.width * k, s.canvas.height * k);
  }

  private drawShip(sprite: Sprite, x: number, baseY: number, angle: number, flame: number) {
    const g = this.g;
    const pivot = this.upperOnly ? UPPER_MIDDLE : 80;
    g.save();
    g.translate(x, baseY - pivot);
    if (angle) g.rotate(angle);
    g.translate(0, pivot);
    if (flame > 0) this.drawFlame(this.upperOnly ? -SEP * K : -2, flame, this.upperOnly);
    this.blit(sprite);
    if (this.spaceOn) this.drawTroubles();
    g.restore();
  }

  private cached(key: string, make: () => Sprite): Sprite {
    let s = this.sprites.get(key);
    if (!s) {
      s = make();
      this.sprites.set(key, s);
    }
    return s;
  }

  /** Middle of the landing part, in scene units. */
  private landingSpot() {
    const id = this.landing!.part;
    const b = partBox(id, this.offsets[id]);
    return { x: id === "nav" || id === "fins" ? 0 : (b.x + b.w / 2) * K, y: (b.y + b.h / 2) * K };
  }

  /** The camera leans in on a starship-grade part and springs back on impact; a flight-ready one gives it a nudge. */
  private zoomOnLanding() {
    const L = this.landing;
    if (!L || L.grade === 1 || this.reducedMotion || this.launch) return;
    const t = this.sinceContact();
    const after = Math.max(0, t - FREEZE[L.grade]);
    let zoom = 1;
    if (L.grade === 2) zoom = t < 0 ? 1 : 1 + 0.1 * Math.exp(-9 * after);
    else zoom = t < 0 ? 1 + 0.4 * easeInOut(clamp01((t + L.contact) / L.contact)) : 1 + 0.55 * Math.exp(-4.2 * after);
    if (zoom < 1.001) return;
    const { x, y } = this.landingSpot();
    this.g.translate(x, y);
    this.g.scale(zoom, zoom);
    this.g.translate(-x, -y);
  }

  /** The rocket gives under the blow and springs back. A duct-taped part leaves it wobbling. */
  private recoil() {
    const L = this.landing;
    const t = this.sinceContact();
    if (!L || t < 0 || t > 1.5 || this.reducedMotion || this.launch) return;
    if (L.grade === 1) {
      this.g.rotate(0.014 * Math.exp(-5 * t) * Math.sin(t * 38));
      return;
    }
    const squash = (L.grade === 3 ? 0.075 : 0.045) * Math.exp(-6.5 * t) * Math.cos(t * 26);
    this.g.scale(1 + squash * 0.6, 1 - squash);
  }

  /** How far the blast of a starship-grade landing has pushed the clouds aside. */
  private gust(): number {
    const L = this.landing;
    const t = this.sinceContact() - FREEZE[3];
    if (L?.grade !== 3 || t < 0 || this.reducedMotion) return 0;
    return 34 * (1 - Math.exp(-7 * t)) * Math.exp(-0.7 * t);
  }

  /** One frame in two colours at the moment of impact: the rocket in ink against solid gold. */
  private drawImpactFrame(): boolean {
    const L = this.landing;
    const t = this.sinceContact();
    if (L?.grade !== 3 || t < 0 || t >= FREEZE[3] || this.reducedMotion || this.launch) return false;
    const g = this.g;
    const { w, h, top } = this;
    const { x, y } = this.landingSpot();
    g.fillStyle = "#ffb52e";
    g.fillRect(-w / 2, top, w, h);
    g.save();
    g.translate(x, y);
    g.scale(1.55, 1.55);
    // beams of lighter gold from the point of impact
    g.fillStyle = "#ffd56a";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.2;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(Math.cos(a) * 400, Math.sin(a) * 400);
      g.lineTo(Math.cos(a + 0.24) * 400, Math.sin(a + 0.24) * 400);
      g.fill();
    }
    g.translate(-x, -y);
    g.fillStyle = "#2b1407";
    g.fillRect(-w, 0, w * 2, h);
    const built = ALL_PARTS.filter((id) => this.attached[id]);
    this.blit(this.cached(`ink:${built}`, () => silhouette(built, 2, K * this.scale, this.offsets, "#2b1407")));
    this.blit(this.cached(`hot:${L.part}`, () => silhouette([L.part], 3, K * this.scale, this.offsets, "#fffbe6")));
    g.restore();
    return true;
  }

  /** Radius of the wave of light that runs out from a starship-grade part once it has landed. */
  private wave(): number {
    const t = this.sinceContact() - FREEZE[3];
    return t < 0 ? 0 : easeOut(clamp01(t / 0.95)) * Math.hypot(this.w, this.h);
  }

  /** The world goes dark for a starship-grade part, until its wave of light brings everything back. */
  private drawDarkness() {
    const L = this.landing;
    if (L?.grade !== 3 || this.reducedMotion) return;
    const t = this.sinceContact();
    const r = this.wave();
    const far = Math.hypot(this.w, this.h);
    if (r >= far) return;
    const g = this.g;
    const { x, y } = this.landingSpot();
    g.fillStyle = `rgba(8, 4, 3, ${0.88 * (t < 0 ? easeInOut(clamp01((t + L.contact) / 0.4)) : 1)})`;
    g.beginPath();
    g.rect(-this.w, this.top - 40, this.w * 2, this.h + 80);
    if (r > 0) g.arc(x, y, r, 0, Math.PI * 2, true);
    g.fill();
    if (r <= 0) return;
    const fade = 1 - r / far;
    for (const [wide, color] of [
      [16, `rgba(255, 193, 69, ${0.35 * fade})`],
      [5, `rgba(255, 244, 224, ${0.9 * fade})`],
    ] as const) {
      g.strokeStyle = color;
      g.lineWidth = wide;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.stroke();
    }
  }

  /** The sky stays golden for a moment after a starship-grade landing. */
  private drawAfterglow() {
    const L = this.landing;
    const t = this.sinceContact();
    if (L?.grade !== 3 || t < 0 || t > 4 || this.launch) return;
    const g = this.g;
    g.save();
    g.globalCompositeOperation = "lighter";
    g.globalAlpha = 0.5 * Math.exp(-1.4 * t);
    g.fillStyle = "#c4502a";
    g.fillRect(-this.w, this.top - 20, this.w * 2, this.h + 40);
    g.restore();
  }

  /** What's wrong with the ship, drawn on it: holes and tape, emergency lights, a distress beacon. */
  private drawTroubles() {
    const g = this.g;
    const t = this.launchTime();
    const calm = this.reducedMotion;
    if (this.launch?.ending === "close-nose")
      HOLES.forEach(([x, y, turn], i) => {
        if (t < MOMENT.holes[i]) return;
        g.save();
        g.translate(x, y);
        g.rotate(turn);
        this.drawGlow(0, 0, 9, "fire");
        g.fillStyle = "#2b1407";
        g.beginPath();
        for (let k = 0; k < 9; k++) {
          const a = (k / 9) * Math.PI * 2;
          const r = k % 2 ? 2.4 : 4;
          g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        g.fill();
        const on = easeOut(clamp01((t - MOMENT.patches[i]) / 0.25));
        if (on > 0) {
          // two strips of tape, slapped on from a little too far away
          g.scale(1.6 - 0.6 * on, 1.6 - 0.6 * on);
          g.globalAlpha = on;
          for (const cross of [0.5, -0.6]) {
            g.save();
            g.rotate(cross);
            g.fillStyle = "#2b1407";
            g.fillRect(-9.6, -3.1, 19.2, 6.2);
            g.fillStyle = cross > 0 ? "#cfc8b8" : "#e4decf";
            g.fillRect(-9, -2.5, 18, 5);
            g.restore();
          }
        }
        g.restore();
      });
    const [wx, wy] = PORTHOLE;
    if (this.mood === "sleep" && this.launch?.ending === "close-life") {
      // a night light, breathing slowly
      g.save();
      g.globalAlpha = calm ? 0.7 : 0.5 + 0.35 * Math.sin(t * 1.5);
      this.drawGlow(wx, wy, 17, "night");
      g.restore();
    } else if (this.mood === "reserve") {
      g.save();
      g.globalAlpha = calm ? 0.7 : Math.sin(t * 4) > 0 ? 0.95 : 0.25;
      this.drawGlow(wx, wy, 16, "fire");
      g.restore();
    }
    if (this.now < this.beaconAt) return;
    // a red light on the nose, sending out rings
    const nose = -8.6 * K;
    const beat = ((this.now - this.beaconAt) / 1.8) % 1;
    g.save();
    if (!calm)
      for (const lag of [0, 0.16]) {
        const p = beat - lag;
        if (p <= 0) continue;
        g.globalAlpha = 0.8 * (1 - p);
        g.strokeStyle = "#ff6a55";
        g.lineWidth = 2.2 * (1 - p) + 0.4;
        g.beginPath();
        g.arc(0, nose, 6 + p * 84, 0, Math.PI * 2);
        g.stroke();
      }
    g.globalAlpha = calm ? 1 : Math.max(0.25, 1 - beat * 1.6);
    this.drawGlow(0, nose, 18, "alarm");
    g.fillStyle = "#ffd2c8";
    g.beginPath();
    g.arc(0, nose, 1.9, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  /** Air burning around a ship that falls back to Earth. Drawn around its middle. */
  private drawReentry() {
    if (this.launch?.ending !== "missing-power") return;
    const heat = between(this.launchTime(), 11.2, 12.4);
    if (heat <= 0) return;
    const g = this.g;
    g.save();
    g.globalAlpha = heat;
    for (let i = 0; i < 4; i++) this.drawGlow(0, -i * 34, 86 - i * 12, "fire");
    g.restore();
  }

  /** Venus, ahead of a ship that lost its way. */
  private drawVenus() {
    if (this.launch?.ending !== "missing-fins") return;
    const t = this.launchTime();
    const near = between(t, 12.6, 19);
    if (near <= 0) return;
    const g = this.g;
    const size = (Math.min(this.w * 0.36, this.h * 0.27) / 1.6) * (0.12 + 0.88 * near);
    const [x, y] = [this.w * 0.24, this.top + this.h * 0.32];
    const air = g.createRadialGradient(x, y, size * 1.55, x, y, size * 2);
    air.addColorStop(0, "rgba(255, 214, 130, 0.55)");
    air.addColorStop(1, "rgba(255, 180, 90, 0)");
    g.globalAlpha = clamp01((t - 12.6) * 2);
    g.fillStyle = air;
    g.beginPath();
    g.arc(x, y, size * 2, 0, Math.PI * 2);
    g.fill();
    drawPiece(g, "venus", x, y, size);
    g.globalAlpha = 1;
  }

  /** The part on its way in, and the light on it as it locks. */
  private drawLanding() {
    const L = this.landing;
    if (!L) return;
    const g = this.g;
    const { part, grade } = L;
    const t = this.sinceContact();
    const k = K * this.scale;
    if (t >= 0) {
      // it flashes as it locks, and a band of light runs up a starship-grade part
      const dur = this.reducedMotion ? 0.7 : grade === 3 ? 0.5 : 0.22;
      const since = t - (this.reducedMotion ? 0 : FREEZE[grade]);
      if (since < dur && grade > 1) {
        const color = grade === 3 ? "#ffd56a" : "#fff4e0";
        g.save();
        this.recoil();
        g.globalAlpha = 0.95 * (1 - clamp01(since / dur));
        this.blit(this.cached(`flash:${part}:${grade}`, () => silhouette([part], grade, k, this.offsets, color)));
        g.restore();
      }
      return;
    }
    // how far it still has to travel
    const q = 1 + t / L.contact;
    let away: number;
    if (grade === 1) away = 14 * (1 - q * q);
    else if (grade === 2) away = 85 * (1 - q * q * q);
    else {
      // it glides in, hangs just short of its place, then slams home
      const slam = clamp01((q - 0.86) / 0.14);
      away = 20 + 110 * (1 - easeOut(clamp01((q - 0.12) / 0.6)));
      away *= 1 - slam * slam;
    }
    const image =
      grade === 3
        ? this.cached(`gold:${part}`, () => silhouette([part], 3, k, this.offsets, "#ffd56a"))
        : this.cached(`part:${part}:${grade}`, () =>
            renderRocket({ [part]: true }, k, { offsets: this.offsets, grades: { [part]: grade } }),
          );
    const draw = () => {
      if (grade === 3) drawPartOutline(g, part, K, this.offsets[part]);
      this.blit(image);
    };
    g.save();
    g.globalAlpha = clamp01(q * (grade === 3 ? 5 : 4));
    if (part === "power" || part === "nav" || part === "fins") {
      // parts that wrap around the hull come in as two halves and clamp on
      for (const side of [-1, 1]) {
        g.save();
        g.translate(side * away, 0);
        g.beginPath();
        g.rect(side < 0 ? -400 : 0, -400, 400, 800);
        g.clip();
        draw();
        g.restore();
      }
    } else {
      g.translate(0, -away);
      draw();
    }
    g.restore();
  }

  /** A four-pointed sparkle. */
  private drawStar(x: number, y: number, r: number) {
    const g = this.g;
    g.fillStyle = "#fffbe6";
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 ? r * 0.28 : r;
      const a = (i * Math.PI) / 4;
      g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.fill();
  }

  /** The engine's flame: four renders of a low-poly jet, flickering. */
  private drawFlame(y0: number, level: number, small: boolean) {
    let lv = level;
    if (this.sputter) lv *= Math.sin(this.now * 31) > 0 ? 0.25 : 0.75;
    const calm = this.reducedMotion;
    const flicker = calm ? 1 : 1 + 0.1 * Math.sin(this.now * 41) + 0.06 * Math.sin(this.now * 67);
    const shape = calm ? 1 : 1 + (Math.floor(this.now * 16) % 4);
    const size = K * (small ? 0.62 : 1.05);
    this.drawGlow(0, y0 + 16 * lv, size * 2.6 * lv, "fire");
    drawPiece(this.g, `flame-${shape}`, 0, y0 + 2, size * (0.8 + 0.2 * Math.min(1, lv)), size * lv * flicker);
  }

  /** What's still to come: the rest of the rocket as a dark shape with a thin pale edge. */
  private drawToBuild(cam: number) {
    const g = this.g;
    const fitted = this.fitted();
    // missed parts are simply gone
    const rest = ALL_PARTS.filter((id) => !fitted[id] && !this.missed.has(id));
    if (rest.length && rocketReady()) {
      const key = `rest:${rest.join()}`;
      let shape = this.sprites.get(key);
      if (!shape) {
        shape = blueprint(rest, K * this.scale, this.offsets, 1.1 * this.scale);
        this.sprites.set(key, shape);
      }
      g.save();
      g.translate(0, cam);
      this.blit(shape);
      g.restore();
    }
  }

  /** The current part's glowing outline. */
  private drawHighlight() {
    const g = this.g;
    // the outline waits for the part that's on its way
    const target = this.landing && this.sinceContact() < 0 ? this.landing.part : this.highlight;
    if (!target || this.fitted()[target]) return;
    const pulse = this.reducedMotion ? 1 : 0.5 + 0.5 * Math.sin(this.now * 4);
    g.globalAlpha = 0.85 + 0.15 * pulse;
    drawPartOutline(g, target, K, this.offsets[target]);
    g.globalAlpha = 1;
  }

  /** Where the Earth is on screen: it fills the view at first, then shrinks to a globe as the camera pulls back. */
  private globe(): Globe {
    const p = this.pull();
    const small = Math.min(this.w * 0.42, this.h * 0.31);
    const r = Math.exp(Math.log(small * 3.4) * (1 - p) + Math.log(small) * p);
    const top = BELOW - 62 + (1 - easeOut(this.space)) * 120;
    return { x: 0, y: (top + r) * (1 - p) + (BELOW - small * 0.6) * p, r };
  }

  /** The dying Earth from orbit, then the moment it comes apart. */
  private drawPlanet() {
    const g = this.g;
    const e = this.globe();
    const glow = (x: number, y: number, r: number, alpha: number) => {
      g.globalAlpha = clamp01(alpha);
      this.drawGlow(x, y, r, "fire");
      g.globalAlpha = 1;
    };
    if (this.boom?.inSpace) {
      const since = this.now - this.boom.at;
      // a ship with its engine off still coasts away from the wreck
      drawEarthBreaking(g, e, since, this.reducedMotion, glow, this.flown + 25 * since);
    } else drawGlobe(g, e, clamp01(1 - (this.boomDue - this.launchTime()) / 1.5), this.now, glow);
  }

  /** Where the new planet is on screen and how big: a dot ahead at first, then the whole view. */
  private newHome() {
    const t = this.launchTime();
    const near = easeInOut(clamp01((t - 15.6) / 3));
    const far = { x: this.w * 0.29, y: this.top + this.h * 0.31, size: K * 0.85 * easeOut(clamp01((t - 13.6) / 2.2)) };
    const full = { x: 0, y: this.top + this.h * 0.53, size: Math.min(this.w * 0.42, this.h * 0.36) / 1.6 };
    if (this.reducedMotion) return t > 13.6 ? full : { ...full, size: 0 };
    return {
      x: far.x + (full.x - far.x) * near,
      y: far.y + (full.y - far.y) * near,
      size: far.size + (full.size - far.size) * near,
    };
  }

  /** The new planet at the end of a perfect escape. */
  private drawHome() {
    if (this.launch?.ending !== "new-earth") return;
    const { x, y, size } = this.newHome();
    if (size <= 0) return;
    const g = this.g;
    const air = g.createRadialGradient(x, y, size * 1.55, x, y, size * 2.05);
    air.addColorStop(0, "rgba(150, 215, 255, 0.6)");
    air.addColorStop(0.3, "rgba(110, 180, 255, 0.2)");
    air.addColorStop(1, "rgba(90, 160, 255, 0)");
    g.fillStyle = air;
    g.beginPath();
    g.arc(x, y, size * 2.05, 0, Math.PI * 2);
    g.fill();
    drawPiece(g, "home", x, y, size);
  }

  /** The ship turns towards the new planet and flies in until it's too small to see. `baseY` is where it cruised. */
  private drawArrival(baseY: number) {
    const g = this.g;
    const t = this.launchTime();
    const p = clamp01((t - 15) / 2.7);
    const to = this.newHome();
    const from = { x: 0, y: baseY - UPPER_MIDDLE - PULLED_UP };
    if (p < 1) {
      const calm = this.reducedMotion;
      const go = calm ? 0 : p * p * (2.2 - 1.2 * p);
      const turn = calm ? 0 : Math.atan2(this.w * 0.29, 40) * easeInOut(clamp01(p * 2.4));
      const size = PULLED * (calm ? 1 : Math.pow(1 - p, 1.5));
      g.save();
      g.globalAlpha = calm ? 1 - p : 1;
      g.translate(from.x + (to.x - from.x) * go, from.y + (to.y - from.y) * go);
      g.rotate(turn);
      g.scale(size, size);
      this.drawShip(this.sprite("upper"), 0, UPPER_MIDDLE, 0, this.upperFlame);
      g.restore();
    } else if (!this.reducedMotion && t < 18.5) {
      // a last glint as it arrives
      this.drawStar(to.x, to.y, 11 * Math.sin(((t - 17.7) / 0.8) * Math.PI));
    }
  }

  private drawFires(cam: number) {
    const g = this.g;
    const paint = (g: CanvasRenderingContext2D, fires: Fire[]) => {
      for (const f of fires) {
        const age = (this.now - f.at) / f.dur;
        if (age < 0) continue;
        g.globalAlpha = clamp01((1 - age) * 2.6);
        drawFire(g, "air", age, f.x, f.y + cam, f.size, f.turn, f.flip);
      }
    };
    const big = this.fires.filter((f) => f.size >= 100);
    if (big.length) this.softly((soft) => paint(soft, big));
    paint(
      g,
      this.fires.filter((f) => f.size < 100),
    );
    for (const q of this.rings) {
      const t = (this.now - q.at) / 0.8;
      const r = 20 + easeOut(t) * 190;
      g.save();
      g.globalCompositeOperation = "lighter";
      for (const [wide, a] of [
        [16, 0.1],
        [6, 0.2],
        [1.6, 0.7],
      ] as const) {
        g.globalAlpha = a * (1 - t) ** 1.5;
        g.strokeStyle = "#ffdcae";
        g.lineWidth = wide;
        g.beginPath();
        g.arc(q.x, q.y + cam, r, 0, Math.PI * 2);
        g.stroke();
      }
      g.restore();
    }
    g.globalAlpha = 1;
  }

  /** Fires beyond the hills: a glow at first, then eruptions as the end gets closer. */
  private drawHorizonFire(cam: number) {
    const g = this.g;
    const heat = clamp01((this.heat - 0.3) / 0.7);
    if (heat <= 0) return;
    const { w } = this;
    const y = -20 + cam * 0.5;
    g.save();
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 3; i++) {
      const pulse = this.reducedMotion ? 0.8 : 0.7 + 0.3 * Math.sin(this.now * (0.7 + i * 0.23) + i * 2);
      g.globalAlpha = heat * 0.7 * pulse;
      this.drawGlow((i - 1 + (hash(i + 3) - 0.5) * 0.4) * w * 0.38, y, 52 + 34 * hash(i + 5), "fire");
    }
    g.restore();
    if (this.heat < 0.62 || this.boom) return;
    for (let i = 0; i < 3; i++) {
      const every = this.reducedMotion ? 14 : 6.5;
      const t = this.now / every + i / 3;
      const n = Math.floor(t);
      const age = (t - n) * (every / 2.6);
      if (age >= 1) continue;
      const side = (n + i) % 2 ? 1 : -1;
      g.globalAlpha = clamp01((1 - age) * 3);
      drawFire(
        g,
        "ground",
        age,
        side * w * (0.2 + 0.28 * hash(n * 7 + i)),
        y + 22,
        88 + 40 * hash(n * 3 + i),
        0,
        side > 0,
      );
    }
    g.globalAlpha = 1;
  }

  /** Ash drifting down, thicker towards the end; some of it still glows. */
  private drawAsh(cam: number) {
    if (this.spaceOn || cam > 260) return;
    const g = this.g;
    const { w, h, top } = this;
    const many = Math.round(18 + 42 * this.heat);
    const t = this.reducedMotion ? 0 : this.now;
    for (let i = 0; i < many; i++) {
      const near = hash(i + 50);
      const fall = (hash(i) * h + t * (5 + near * 11) + cam * 0.9) % h;
      const x = ((((hash(i + 20) * w + t * (2 + near * 5) + Math.sin(t * 0.6 + i) * 5) % w) + w) % w) - w / 2;
      const ember = hash(i + 90) < this.heat * 0.45;
      g.globalAlpha = (0.25 + near * 0.5) * (1 - cam / 260);
      g.fillStyle = ember ? "#ff8a3a" : ASH;
      g.beginPath();
      g.ellipse(x, top + fall, 0.45 + near * 0.95, 0.3 + near * 0.55, t * 0.8 + i, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  }

  /** A burst of light at the heart of the blast, never the whole screen. Left out for reduced motion. */
  private drawFlash() {
    const b = this.boom;
    if (!b || this.reducedMotion) return;
    const t = this.now - b.at;
    if (t > 0.6) return;
    const g = this.g;
    const e = b.inSpace ? this.globe() : { x: 0, y: BELOW, r: this.w * 0.5 };
    g.save();
    g.globalCompositeOperation = "lighter";
    g.globalAlpha = (1 - t / 0.6) ** 1.6;
    this.drawGlow(e.x, e.y, e.r * (2.2 + t * 3), "fire");
    this.drawGlow(e.x, e.y, e.r * (1.5 + t * 2), "star");
    g.restore();
  }

  /**
   * The ground goes: eruptions run in from the horizon until fire fills the scene, and then it keeps burning.
   * `far` is what's behind the rocket.
   */
  private drawInferno(far: boolean, cam: number) {
    if (!far) this.drawThrownGround();
    this.softly((g) => this.paintInferno(g, far, cam));
  }

  /**
   * Paints on a small canvas and stretches that over the scene. Fire is soft enough for it, and dozens of flames the
   * size of the screen, at full sharpness, would be too much for a phone.
   */
  private softly(paint: (g: CanvasRenderingContext2D) => void) {
    const { w, h, top } = this;
    const [wide, high] = [w + 24, h + 24];
    const canvas = (this.soft ??= document.createElement("canvas"));
    const k = Math.min(this.scale, 1.3);
    const [cw, ch] = [Math.ceil(wide * k), Math.ceil(high * k)];
    if (canvas.width !== cw || canvas.height !== ch) [canvas.width, canvas.height] = [cw, ch];
    const g = canvas.getContext("2d")!;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, cw, ch);
    g.setTransform(k, 0, 0, k, (w / 2 + 12) * k, (12 - top) * k);
    paint(g);
    this.g.drawImage(canvas, -w / 2 - 12, top - 12, cw / k, ch / k);
  }
  private soft?: HTMLCanvasElement;

  /** Lumps of the ground, thrown up. */
  private drawThrownGround() {
    const t = this.now - this.boom!.at;
    if (t > 3.2) return;
    for (let i = 0; i < 18; i++) {
      const [vx, vy] = [(hash(i + 60) - 0.5) * 190, -150 - 190 * hash(i + 61)];
      const x = (hash(i + 62) - 0.5) * this.w * 0.9 + vx * t;
      const y = BELOW + vy * t + 95 * t * t;
      const turn = i + t * (this.reducedMotion ? 0.4 : 3) * (hash(i + 64) - 0.5);
      if (y < BELOW + 30) drawRubble(this.g, i, x, y, 6 + 14 * hash(i + 63) ** 2, turn);
    }
  }

  private paintInferno(g: CanvasRenderingContext2D, far: boolean, cam: number) {
    const t = this.now - this.boom!.at;
    const { w, h, top } = this;
    const calm = this.reducedMotion;
    const wash = (alpha: number, stops: [number, string][]) => {
      const sky = g.createLinearGradient(0, BELOW, 0, top);
      for (const [at, c] of stops) sky.addColorStop(at, c);
      g.globalAlpha = alpha;
      g.fillStyle = sky;
      g.fillRect(-w / 2 - 12, top - 12, w + 24, h + 24);
      g.globalAlpha = 1;
    };
    const blow = (x: number, y: number, size: number, at: number, dur: number, flip: boolean, from = 0.2, to = 1) => {
      const q = (t - at) / dur;
      if (q < 0 || q >= 1) return;
      g.globalAlpha = clamp01(q * 14) * clamp01((1 - q) * 4);
      // it bursts out small and fast, already rolling
      const grown = size * (0.3 + 0.7 * easeOut(clamp01(q * 2.6)));
      drawFire(g, "ground", from + (to - from) * q, x, y, grown, 0, flip);
      g.globalAlpha = 1;
    };
    if (far) {
      wash(clamp01(t / 0.7) * 0.85 + clamp01((t - 0.7) / (SKY_LOST - 0.7)) * 0.15, [
        [0, "#ffb03a"],
        [0.3, "#f0520e"],
        [0.62, "#7c1606"],
        [1, "#240604"],
      ]);
      // along the horizon, nearest the middle first
      for (let i = 0; i < 9; i++) {
        const x = ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * w) / 8.4;
        blow(
          x,
          Math.min(BELOW + 10, -12 + cam * 0.7),
          120 + 50 * hash(i + 1),
          0.05 + Math.abs(x) * 0.0035,
          2.1,
          i % 2 === 0,
        );
      }
      return;
    }
    if (t < BURIED) {
      for (let i = 0; i < 5; i++) {
        const x = ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * w) / 4;
        blow(x, 10, 200 + 70 * hash(i + 11), 0.3 + 0.1 * ((i * 2) % 5), 2.2, i % 2 === 1);
      }
      for (let i = 0; i < 4; i++)
        blow((i - 1.5) * w * 0.3, BELOW + 24, 350 + 90 * hash(i + 21), 0.75 + 0.14 * ((i * 3) % 4), 2.5, i % 2 === 0);
    }
    // what's left: a burning dark that never goes out
    const settle = clamp01((t - 1.5) / (BURIED - 1.5));
    if (settle > 0) {
      wash(settle, [
        [0, "#ff8a22"],
        [0.16, "#d23c0a"],
        [0.42, "#5e1206"],
        [0.75, "#1d0705"],
        [1, "#0d0505"],
      ]);
      const every = calm ? 9 : 3.4;
      for (let i = 0; i < 7; i++) {
        const c = t / every + i / 7;
        const n = Math.floor(c);
        const q = c - n;
        const x = (((i * 3) % 7) / 6 - 0.5) * w * 1.1 + (hash(n * 5 + i) - 0.5) * 30;
        g.globalAlpha = settle * clamp01(q * 7) * clamp01((1 - q) * 3.2);
        drawFire(
          g,
          "ground",
          0.24 + 0.5 * q,
          x,
          BELOW + 34 + 16 * hash(i + n),
          (h / MIN_H) * (170 + 110 * hash(n * 9 + i)),
          0,
          (n + i) % 2 === 0,
        );
      }
      g.globalAlpha = 1;
    }
    if (t > 0.5 && !calm && this.rand() < 0.5)
      this.particles.push({
        x: (this.rand() - 0.5) * w,
        y: BELOW,
        vx: (this.rand() - 0.5) * 22,
        vy: -40 - this.rand() * 70,
        life: 0,
        max: 1.6 + this.rand() * 2,
        size: 0.8 + this.rand() * 1.5,
        colors: ["#fff0c0", "#ffc145", "#ff8a3d", "#ff5a1f", "#a8260c"],
        screen: true,
        ember: true,
      });
  }
}
