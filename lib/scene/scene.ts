// The game scene: the launch pad under a sunset on a dying Earth, the rocket, and the launch animations.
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

const SPACE = "#12060f";
// The sunset, top to bottom: heights as a share of the scene's height, and the colour there.
const SKY: [number, string][] = [
  [-0.75, SPACE],
  [-0.3, "#1e0b1c"],
  [0.26, "#2a0f2e"],
  [0.38, "#4a1442"],
  [0.5, "#7a1f4b"],
  [0.6, "#b8323f"],
  [0.69, "#e8572a"],
  [0.76, "#ff8a3d"],
  [0.86, "#ffc86a"],
];
/** Half the width of the mountains and the ground, in model units. */
const LAND_HALF = 11.2;
/** Radius of the breaking Earth, and how far its centre is below its top, in model units. */
const EARTH = { r: 15, drop: 14.67 };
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
  /** Drawn behind the rocket. */
  behind?: boolean;
  /** One wide glow for a whole explosion: a glow on every lump of fire paints the screen many times over. */
  glow?: boolean;
  /** Drawn over the final fire. */
  ember?: boolean;
  /** A lump of fire that cools to embers. */
  fire?: boolean;
  /** Which render to draw, for puffs, fire and chunks of rock. */
  piece?: string;
  turn?: number;
  spin?: number;
  grav?: number;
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
    const boomEarth = (t: number) =>
      at(t, () => {
        this.boom = { at: this.now, inSpace: this.spaceOn };
        if (this.spaceOn) this.shatter();
        this.shake = 6;
        cb.onSound("explode");
        cb.onSound("rumbleStop");
      });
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
            this.explosion(x, y - this.alt, 8, true);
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

  /** A ball of fire: lumps that swell and cool to embers and soot, with sparks. */
  private explosion(x: number, y: number, n: number, small = false) {
    const lumps = small ? 7 : 14 + Math.round(n / 5);
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      life: 0,
      max: small ? 0.7 : 1.2,
      size: small ? 46 : 130,
      colors: [],
      glow: true,
    });
    for (let i = 0; i < lumps; i++) {
      const a = this.rand() * Math.PI * 2;
      const far = this.rand();
      const s = far * (small ? 26 : 62);
      this.particles.push({
        x: x + Math.cos(a) * far * (small ? 6 : 16),
        y: y + Math.sin(a) * far * (small ? 4 : 20),
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 6,
        life: -far * 0.12,
        max: (small ? 0.5 : 0.9) + this.rand() * (small ? 0.4 : 0.9),
        size: (small ? 7 : 17) * (1.25 - far * 0.6),
        colors: [],
        fire: true,
        turn: this.rand() * 6,
        spin: (this.rand() - 0.5) * 1.5,
      });
    }
    for (let i = 0; i < n; i++) {
      const a = this.rand() * Math.PI * 2;
      const s = (small ? 20 : 50) + this.rand() * (small ? 30 : 100);
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0,
        max: 0.6 + this.rand() * 1.2,
        size: 1.4 + this.rand() * 2.2,
        colors: ["#fff4e0", "#ffc145", "#ff8a3d", "#ff5a1f", "#7a1f4b"],
        grav: 40,
      });
    }
  }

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
      const [cx, cy] = [(b.x + b.w / 2) * K, (b.y + b.h / 2) * K];
      const side =
        id === "power" || id === "nose" ? 1 : id === "life" || id === "fuel" ? -1 : this.rand() < 0.5 ? -1 : 1;
      this.wreck.push({
        image,
        x: this.driftX + cx,
        y: cy - this.alt,
        cx,
        cy,
        vx: side * (16 + this.rand() * 34),
        vy: this.vel * -0.5 - 30 - this.rand() * 40,
        turn: this.angle,
        spin: side * (1.2 + this.rand() * 2.4),
        at: this.now,
      });
    }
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
        size: 3 + this.rand() * 2.5,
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
      if (p.spin) p.turn = (p.turn ?? 0) + p.spin * dt;
    }
    this.particles = this.particles.filter((p) => p.life < p.max);
    if (this.particles.length > 700) this.particles.splice(0, this.particles.length - 700);
    for (const d of this.wreck) {
      d.vy += 60 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.turn += d.spin * dt;
    }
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
    this.zoomOnLanding();
    this.drawSky(cam);
    this.drawAfterglow();
    g.translate(sx, sy);

    this.drawHome();
    this.drawVenus();
    if (this.space > 0) this.drawPlanet();
    this.drawGround(cam);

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
          g.translate(at.x, y - middle + at.y);
          g.rotate(at.turn);
          g.scale(at.size, at.size);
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
    this.drawParticles(cam, false);
    this.drawClouds(cam, true);
    if (this.boom) this.drawBoom();
    this.drawParticles(cam, false, true);
  }

  private drawParticles(cam: number, behind: boolean, embers = false) {
    const g = this.g;
    for (const p of this.particles) {
      if (!p.behind === behind || !p.ember === embers || p.life < 0) continue;
      const t = p.life / p.max;
      if (p.puff || p.fire || p.piece || p.glow) {
        this.drawLump(p, t, p.screen ? 0 : cam);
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

  /** A 3D particle: a puff that swells and thins out, a lump of fire that cools, or a tumbling rock. */
  private drawLump(p: Particle, t: number, cam: number) {
    const g = this.g;
    let name = p.piece ?? "";
    let size = p.size;
    if (p.glow) {
      g.globalAlpha = 1 - t;
      this.drawGlow(p.x, p.y + cam, size * (0.5 + easeOut(clamp01(t * 2.2)) * 0.5), "fire");
      g.globalAlpha = 1;
      return;
    }
    g.globalAlpha = 1;
    if (p.puff) {
      size *= 0.55 + easeOut(t) * 1.3;
      g.globalAlpha = Math.min(0.95, (1 - t) * 1.7);
    } else if (p.fire) {
      const look = Math.floor((p.turn ?? 0) + 7);
      name = t < 0.45 ? `fire-${1 + (look % 3)}` : t < 0.75 ? `ember-${1 + (look % 2)}` : `soot-${1 + (look % 2)}`;
      size *= (0.35 + easeOut(clamp01(t * 2.2)) * 0.95) * (1 - clamp01((t - 0.75) / 0.25) * 0.75);
      g.globalAlpha = clamp01((1 - t) * 5);
    } else size *= clamp01((1 - t) * 3);
    // too soft to need the slow, careful scaling
    g.imageSmoothingQuality = "low";
    g.save();
    g.translate(p.x, p.y + cam);
    if (p.turn) g.rotate(p.turn);
    drawPiece(g, name, 0, 0, size);
    g.restore();
    g.imageSmoothingQuality = "high";
    g.globalAlpha = 1;
  }

  private drawSky(cam: number) {
    const g = this.g;
    const { w, h, top } = this;
    // the sunset sinks out of view on the way up
    const sink = cam * 0.55;
    g.fillStyle = SPACE;
    g.fillRect(-w / 2, top, w, h);
    const [high, low] = [SKY[0][0], SKY[SKY.length - 1][0]];
    const sunset = g.createLinearGradient(0, top + high * h + sink, 0, top + low * h + sink);
    for (const [at, color] of SKY) sunset.addColorStop((at - high) / (low - high), color);
    g.fillStyle = sunset;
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
    const halo = g.createRadialGradient(0, y, SUN.r * 0.8, 0, y, SUN.r * 3);
    halo.addColorStop(0, "rgba(255, 150, 70, 0.5)");
    halo.addColorStop(0.35, "rgba(255, 110, 60, 0.2)");
    halo.addColorStop(1, "rgba(255, 90, 60, 0)");
    g.fillStyle = halo;
    g.beginPath();
    g.arc(0, y, SUN.r * 3, 0, Math.PI * 2);
    g.fill();
    const disc = g.createLinearGradient(0, y - SUN.r, 0, y + SUN.r);
    disc.addColorStop(0, "#ffbe72");
    disc.addColorStop(0.55, "#ff9048");
    disc.addColorStop(1, "#f26a3a");
    g.fillStyle = disc;
    g.beginPath();
    g.arc(0, y, SUN.r, 0, Math.PI * 2);
    g.fill();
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
    g.fillStyle = lit ? "#ff5a1f" : "#7a1f4b";
    g.fillRect(4.05 * K - 1.6, cam - 8.75 * K, 3.2, 3.2);
  }

  private drawGround(cam: number) {
    const g = this.g;
    // stretched to the sides when the panel is wider than the renders
    const wide = Math.max(K, this.w / 2 / LAND_HALF + 0.5);
    if (cam < 420) {
      drawPiece(g, "far", 0, 16 + cam * 0.5, wide, K);
      g.fillStyle = "#7a2450";
      g.fillRect(-this.w / 2 - 4, -21 + cam * 0.5, this.w + 8, 60 + cam * 0.5);
      drawPiece(g, "near", 0, 11 + cam * 0.7, wide, K);
      g.fillStyle = "#34102f";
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
    g.fillStyle = `rgba(10, 3, 14, ${0.88 * (t < 0 ? easeInOut(clamp01((t + L.contact) / 0.4)) : 1)})`;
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

  /** The dying Earth from orbit, in a glow of burning air. */
  private drawPlanet() {
    if (this.boom?.inSpace && this.now - this.boom.at > 0.12) return;
    const g = this.g;
    const k = Math.max(K, this.w / 21);
    const y = BELOW - 62 + (1 - easeOut(this.space)) * 120;
    const pulse = this.reducedMotion ? 0 : Math.sin(this.now * 4) * 1.5;
    const [cy, r] = [y + EARTH.drop * k, EARTH.r * k];
    const air = g.createRadialGradient(0, cy, r - 2, 0, cy, r + 26 + pulse * 3);
    air.addColorStop(0, "rgba(255, 196, 110, 0.85)");
    air.addColorStop(0.12, "rgba(255, 130, 60, 0.5)");
    air.addColorStop(0.45, "rgba(255, 80, 40, 0.16)");
    air.addColorStop(1, "rgba(255, 60, 40, 0)");
    g.fillStyle = air;
    g.beginPath();
    g.arc(0, cy, r + 30, 0, Math.PI * 2);
    g.fill();
    drawPiece(g, "earth", 0, y, k);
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
    const from = { x: 0, y: baseY - UPPER_MIDDLE };
    if (p < 1) {
      const calm = this.reducedMotion;
      const go = calm ? 0 : p * p * (2.2 - 1.2 * p);
      const turn = calm ? 0 : Math.atan2(this.w * 0.29, 40) * easeInOut(clamp01(p * 2.4));
      const size = calm ? 1 : Math.pow(1 - p, 1.5);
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

  /** The planet comes apart: a line of fire along the horizon, and chunks of crust. */
  private shatter() {
    const { w } = this;
    for (let i = 0; i < 32; i++) {
      // spread evenly, so few lumps are enough to cover the horizon
      const x = (((i * 13) % 32) / 31 - 0.5 + (this.rand() - 0.5) * 0.06) * w * 1.1;
      const y = BELOW - 40 + Math.abs(x) * 0.22 + this.rand() * 46;
      const a = Math.atan2(y - BELOW - 90, x);
      const s = 8 + this.rand() * 34;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: -this.rand() * 0.25,
        max: 1.1 + this.rand() * 1.1,
        size: 17 + this.rand() * 17,
        colors: [],
        fire: true,
        screen: true,
        behind: true,
        turn: this.rand() * 6,
        spin: this.rand() - 0.5,
      });
    }
    for (let i = 0; i < 34; i++) {
      const x = (this.rand() - 0.5) * w;
      const y = BELOW - 30 + this.rand() * 40;
      const a = Math.atan2(y - BELOW - 70, x);
      const s = 14 + this.rand() * 85;
      const big = this.rand();
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s * (1.2 - big * 0.7),
        vy: Math.sin(a) * s * (1.2 - big * 0.7),
        life: -0.05,
        max: 3 + this.rand() * 4,
        size: 2.5 + big * big * 11,
        colors: [],
        piece: `chunk-${1 + (i % 4)}`,
        screen: true,
        behind: true,
        turn: this.rand() * 6,
        spin: (this.rand() - 0.5) * (this.reducedMotion ? 0.4 : 2.4),
      });
    }
  }

  private drawBoom() {
    const g = this.g;
    const b = this.boom!;
    const t = this.now - b.at;
    const { w, h, top } = this;
    if (b.inSpace) {
      // the shockwave; the fire and the chunks of crust are particles (see shatter)
      const heat = clamp01(1 - t / 2);
      if (heat > 0) {
        // the glow of the whole blast, wide and low
        g.save();
        g.globalAlpha = heat;
        g.translate(0, BELOW + 6);
        g.scale(1, 0.5);
        this.drawGlow(0, 0, w * 0.75, "fire");
        g.restore();
      }
      const ring = 20 + t * 190;
      g.globalAlpha = clamp01(1 - t / 2.2);
      for (const [wide, color] of [
        [14, "rgba(255, 110, 40, 0.18)"],
        [6, "rgba(255, 150, 70, 0.45)"],
        [1.6, "rgba(255, 240, 205, 0.95)"],
      ] as const) {
        g.strokeStyle = color;
        g.lineWidth = wide;
        g.beginPath();
        g.ellipse(0, BELOW + 10, ring, ring * 0.42, 0, 0, Math.PI * 2);
        g.stroke();
      }
      g.globalAlpha = 1;
    } else {
      this.drawFirestorm(t);
      if (t > 1 && !this.reducedMotion && this.rand() < 0.25) {
        this.particles.push({
          x: (this.rand() - 0.5) * w,
          y: BELOW,
          vx: (this.rand() - 0.5) * 10,
          vy: -30 - this.rand() * 40,
          life: 0,
          max: 2 + this.rand() * 2,
          size: 2 + this.rand() * 2,
          colors: ["#ffe9a8", "#ffc145", "#ff8a3d"],
          screen: true,
          ember: true,
        });
      }
    }
    // one flash of light, left out for reduced motion
    if (t < 0.7 && !this.reducedMotion) {
      g.globalAlpha = 1 - t / 0.7;
      g.fillStyle = "#fff4e0";
      // a bit wider than the view, which is shaking
      g.fillRect(-w / 2 - 10, top - 10, w + 20, h + 20);
      g.globalAlpha = 1;
    }
  }

  /** The ground breaks open: a bank of fire and soot rises from below until it nearly fills the scene. */
  private drawFirestorm(t: number) {
    const g = this.g;
    const { w, h } = this;
    const k = Math.max(K, w / 2 / LAND_HALF + 0.5);
    const ky = (h / MIN_H) * K;
    const rise = easeOut(clamp01(t / 2.6));
    const roll = this.reducedMotion ? 0 : this.now * 0.7;
    // a second, mirrored bank behind the first makes the fire roll
    g.save();
    g.scale(-1, 1);
    drawPiece(
      g,
      "storm",
      Math.sin(roll) * 5,
      BELOW + 6 + (1 - rise) * h * 1.15 - Math.cos(roll * 1.3) * 3,
      k,
      ky * 1.05,
    );
    g.restore();
    drawPiece(g, "storm", Math.cos(roll) * 5, BELOW + 14 + (1 - rise) * h + Math.sin(roll * 1.3) * 3, k, ky);
  }
}
