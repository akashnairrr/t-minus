// The game scene: the launch pad under a sunset on a dying Earth, the rocket, and the launch animations.
// Flat, angular shapes in stepped bands of colour, drawn at the screen's own resolution.
import type { PartId, Stage } from "@/lib/parts";
import {
  ALL_PARTS,
  LOWER,
  SEP,
  UPPER,
  drawPartOutline,
  partBox,
  renderRocket,
  rocketReady,
  silhouette,
  stackOffsets,
  type Grade,
  type Sprite,
} from "./rocket";

// Everything is measured in scene units with the origin at the centre of the launch pad's top; up is negative y.
// The scene is at least MIN_H units high and MIN_W wide, and shows more to the sides on a wide screen.
const MIN_H = 240;
const MIN_W = 134;
/** Units below the pad's top: the pad itself, then the ground. */
const PAD_H = 7;
const BELOW = 21;
/** Scene units per unit of the rocket model. */
const K = 21;
/** How far below its pad position the rocket sits once the camera follows it. */
const FOLLOW = 14;
/** The same for the upper stage flying alone, which is shorter. */
const FOLLOW_UPPER = -42;

const INK = "#2b1407";
const SPACE = "#12060f";
// The sunset, top to bottom: where each band of sky ends (as a share of the scene's height) and its colour.
const SKY: [number, string][] = [
  [-0.75, SPACE],
  [-0.3, "#1e0b1c"],
  [0.26, "#2a0f2e"],
  [0.38, "#4a1442"],
  [0.5, "#7a1f4b"],
  [0.6, "#b8323f"],
  [0.69, "#e8572a"],
  [0.76, "#ff8a3d"],
  [1.6, "#ffc145"],
];
// Two ranges of angular hills on the horizon: x as a share of the width, height in scene units.
const FAR_HILLS: [number, number][] = [
  [0, 20],
  [0.09, 34],
  [0.17, 25],
  [0.27, 42],
  [0.38, 22],
  [0.5, 28],
  [0.62, 21],
  [0.74, 45],
  [0.84, 27],
  [0.93, 37],
  [1, 24],
];
const NEAR_HILLS: [number, number][] = [
  [0, 17],
  [0.07, 21],
  [0.16, 9],
  [0.3, 13],
  [0.45, 6],
  [0.6, 8],
  [0.72, 12],
  [0.85, 8],
  [0.94, 22],
  [1, 18],
];
// Low and deep orange, so the gold outline of the next part is always the brightest thing in the scene.
const SUN = { y: -46, r: 42 };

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
  /** Drawn over the final fire. */
  ember?: boolean;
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
  private cracks: [number, number][][] = [];
  private fissures: [number, number][][] = [];
  private particles: Particle[] = [];
  private bursts: { x: number; y: number; at: number; size: number }[] = [];
  private meteors: { x: number; y: number; vx: number; vy: number }[] = [];
  private rand = rng(42);

  // build state
  private attached: Partial<Record<PartId, boolean>> = {};
  private highlight: PartId | null = null;
  private flash: { part: PartId; at: number; dur: number; image: Sprite } | null = null;
  private shimmer: { part: PartId; at: number; image: Sprite } | null = null;
  private grades: Partial<Record<PartId, Grade>> = {};
  private danger = 0;
  private sprites = new Map<string, Sprite>();
  // Parts taken out of the stack (missed), so the parts above them drop down.
  private offsets = stackOffsets(new Set());
  private missed = new Set<PartId>();

  // launch state
  private launch: {
    stage: Stage;
    start: number;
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
  private boom: { at: number; inSpace: boolean; chunks?: boolean } | null = null;
  private warp = 0;
  private follow = FOLLOW;
  private shake = 0;
  private last = 0;
  private now = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.g = canvas.getContext("2d")!;
    const r = this.rand;
    // x and y as shares of the scene, so the sky fills any shape of panel
    for (let i = 0; i < 90; i++) this.stars.push({ x: r() - 0.5, y: r(), b: r(), p: r() * 6 });
    // lava cracks in the ground: zigzags running sideways from the pad
    const cr = rng(5);
    for (let k = 0; k < 8; k++) {
      let x = (cr() - 0.5) * 300;
      let y = PAD_H + 3 + cr() * 9;
      const line: [number, number][] = [[x, y]];
      for (let i = 0; i < 5; i++) {
        x += 4 + cr() * 8;
        y = Math.max(PAD_H + 2.5, Math.min(BELOW - 1, y + (cr() - 0.5) * 7));
        line.push([x, y]);
      }
      this.cracks.push(line);
    }
    // and across the planet seen from orbit: angle from the top, depth below the surface
    for (let k = 0; k < 16; k++) {
      let a = (cr() - 0.5) * 1.1;
      let d = 4 + cr() * 34;
      const line: [number, number][] = [[a, d]];
      for (let i = 0; i < 4; i++) {
        a += 0.012 + cr() * 0.025;
        d = Math.max(3, d + (cr() - 0.5) * 16);
        line.push([a, d]);
      }
      this.fissures.push(line);
    }
  }

  /** Fits the scene to a panel of this size in CSS pixels. */
  resize(width: number, height: number, dpr: number) {
    if (!width || !height) return;
    const canvas = this.g.canvas;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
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
      const grade = opts.tiers?.[id];
      if (grade === 1) continue;
      const best = grade === 3;
      const glow = (color: string) => silhouette([id], grade ?? 2, K * this.scale, this.offsets, color);
      this.flash = { part: id, at: this.now, dur: best ? 1.4 : 0.45, image: glow(best ? "#ffc145" : "#fff4e0") };
      if (best) {
        this.burstAround(id, 60, ["#fff4e0", "#ffe9a8", "#ffc145", "#ff8a3d"], 80);
        this.shimmer = { part: id, at: this.now, image: glow("#fffbe6") };
      } else this.burstAround(id, 18, ["#fff4e0", "#ffc145", "#ff9a5c"], 36);
    }
    this.attached = { ...opts.attached };
    this.highlight = opts.highlight;
    this.danger = opts.danger;
  }

  private burstAround(part: PartId, n: number, colors: string[], speed: number) {
    const b = partBox(part, this.offsets[part]);
    for (let i = 0; i < n; i++) {
      // from a random spot on the edge of the part's box
      const side = this.rand() < 0.5;
      const u = this.rand();
      const v = this.rand() < 0.5 ? 0 : 1;
      const x = (b.x + b.w * (side ? v : u)) * K;
      const y = (b.y + b.h * (side ? u : v)) * K;
      this.particles.push({
        x,
        y,
        vx: (this.rand() - 0.5) * speed,
        vy: (this.rand() - 0.8) * speed,
        life: 0,
        max: 0.5 + this.rand() * (speed > 40 ? 0.9 : 0.4),
        size: 1.6 + this.rand() * 1.8,
        colors,
        grav: 40,
      });
    }
  }

  /** The whole rocket, its upper stage or its lower stage, as one image. */
  private sprite(stage: "all" | "upper" | "lower"): Sprite {
    const key = JSON.stringify([stage, this.attached, this.windowLit, rocketReady()]);
    let s = this.sprites.get(key);
    if (!s) {
      s = renderRocket(this.attached, K * this.scale, {
        only: stage === "upper" ? UPPER : stage === "lower" ? LOWER : undefined,
        offsets: this.offsets,
        grades: this.grades,
        lit: this.windowLit || stage === "lower",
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
  ) {
    this.attached = { ...attached };
    this.missed = new Set(ALL_PARTS.filter((id) => !attached[id]));
    this.offsets = stackOffsets(this.missed);
    this.sprites.clear();
    this.highlight = null;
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
      default: {
        // staging, orbit, deepspace, escaped all pass Max-Q and separate
        ignite(3, 26);
        cap(4, "LIFTOFF");
        cap(6.3, "MAX-Q", "warn");
        at(6.3, () => (this.shake = 3));
        cap(7.2, "THROTTLE UP");
        cap(8, "STAGE SEPARATION");
        separate(8);
        if (stage === "staging") {
          at(8.9, () => {
            this.upperFlame = 0;
            this.windowLit = false;
            this.acc = -30;
            this.angAcc = 0.25;
            cb.onSound("rumbleStop");
            cb.onSound("timeout");
          });
          cap(9, "POWER FAILURE", "bad");
          boomEarth(11.8);
          finish(14);
          break;
        }
        at(9, () => (this.spaceOn = true));
        cap(10.5, "ORBIT REACHED", "good");
        at(10.5, () => {
          this.upperFlame = 0;
          this.acc = 0;
          this.vel = 30;
          cb.onSound("rumbleStop");
        });
        if (stage === "orbit") {
          at(11.4, () => (this.windowLit = false));
          at(11.6, () => (this.windowLit = true));
          at(11.8, () => (this.windowLit = false));
          at(12.0, () => (this.windowLit = true));
          at(12.3, () => {
            this.windowLit = false;
            this.angAcc = 0.08;
            cb.onSound("timeout");
          });
          cap(12.3, caption || "LIFE SUPPORT OFFLINE", "bad");
          boomEarth(14);
          finish(16.5);
        } else {
          boomEarth(11.6);
          cap(11.8, "EARTH IS GONE", "warn");
          if (stage === "deepspace") {
            at(13, () => {
              this.angAcc = 0.5;
              cb.onSound("timeout");
            });
            cap(13, caption || "NO COURSE SET", "bad");
            finish(15.8);
          } else {
            at(13, () => {
              this.upperFlame = 1.6;
              this.acc = 80;
              this.warp = 0.01;
              cb.onSound("ignite");
              cb.onSound("rumble", 0.5);
            });
            cap(13, "COURSE LOCKED · ENGAGE", "good");
            at(14.6, () => cb.onSound("rumbleStop"));
            cap(14.8, caption || "ESCAPED!", captionTone);
            finish(15.6, true);
          }
        }
      }
    }
    ev.sort((a, b) => a.at - b.at);
    this.launch = { stage, start: this.now, events: ev, cb };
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

  private explosion(x: number, y: number, n: number, small = false) {
    this.bursts.push({ x, y, at: this.now, size: small ? 16 : 34 + n * 0.3 });
    for (let i = 0; i < n; i++) {
      const a = this.rand() * Math.PI * 2;
      const s = (small ? 15 : 30) + this.rand() * (small ? 20 : 70);
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0,
        max: 0.6 + this.rand() * 1.2,
        size: 2 + this.rand() * (small ? 2 : 5),
        colors: ["#fff4e0", "#ffc145", "#ff8a3d", "#ff5a1f", "#7a1f4b", "#3a1430"],
        grav: 20,
      });
    }
  }

  // ---------- frame ----------
  frame(ms: number) {
    const now = ms / 1000;
    const dt = this.last ? Math.min(0.05, now - this.last) : 0.016;
    this.last = now;
    this.now = now;
    this.update(dt);
    this.draw();
  }

  private update(dt: number) {
    const L = this.launch;
    const calm = this.reducedMotion;
    if (L) {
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
      this.angle += this.angVel * dt;
      if (Math.abs(this.angle) > 0.05 && !this.spaceOn) this.driftX += Math.sin(this.angle) * this.vel * dt * 0.6;
      if (this.sep) {
        this.sep.vel -= 25 * dt;
        this.sep.alt += this.sep.vel * dt;
        this.sep.angVel += 0.3 * dt;
        this.sep.angle += this.sep.angVel * dt;
        this.sep.x -= 6 * dt;
      }
      if (this.spaceOn) this.space = Math.min(1, this.space + dt * 0.5);
      if (this.upperOnly) this.follow = Math.max(FOLLOW_UPPER, this.follow - dt * 30);
      if (this.warp > 0) this.warp = Math.min(1, this.warp + dt * 0.8);
      // exhaust smoke
      if (this.flame > 0 && !this.rocketGone && !this.upperOnly) {
        const low = this.alt < 30;
        for (let i = 0; i < (low ? 3 : 2); i++) {
          this.particles.push({
            x: this.driftX + (this.rand() - 0.5) * 14,
            y: Math.min(PAD_H - 4, -this.alt + 34),
            vx: (this.rand() - 0.5) * (low ? 90 : 14),
            vy: low ? -this.rand() * 8 : 10 + this.rand() * 10,
            life: 0,
            max: 1 + this.rand() * 1.4,
            size: 4 + this.rand() * 5,
            colors: ["#fff4e0", "#f6dccb", "#dcb3b4"],
            puff: true,
            behind: true,
          });
        }
      }
    } else if (!calm && this.rand() < 0.12) {
      // idle: venting steam and the odd meteor
      const side = this.rand() < 0.5 ? -1 : 1;
      this.particles.push({
        x: side * (30 + this.rand() * 14),
        y: 1,
        vx: side * (4 + this.rand() * 5),
        vy: -3 - this.rand() * 4,
        life: 0,
        max: 1.4 + this.rand(),
        size: 2.5 + this.rand() * 2,
        colors: ["#fff4e0", "#f6dccb"],
        puff: true,
        behind: true,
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
    }
    this.particles = this.particles.filter((p) => p.life < p.max);
    if (this.particles.length > 700) this.particles.splice(0, this.particles.length - 700);
    this.bursts = this.bursts.filter((b) => this.now - b.at < 0.7);
    this.shake = calm ? 0 : Math.max(this.danger > 0.6 ? 0.35 : 0, this.shake - dt * 3);
  }

  /** The scene's top edge. */
  private get top() {
    return BELOW - this.h;
  }

  private draw() {
    const g = this.g;
    const s = this.scale;
    const cam = Math.max(0, this.alt - this.follow);
    const sx = (this.rand() - 0.5) * this.shake;
    const sy = (this.rand() - 0.5) * this.shake;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.imageSmoothingQuality = "high";
    // the sky doesn't shake, so no gap opens at the edges
    g.translate(g.canvas.width / 2, (this.h - BELOW) * s);
    g.scale(s, s);
    this.drawSky(cam);
    g.translate(sx, sy);

    if (this.space > 0) this.drawPlanet();
    this.drawGround(cam);

    this.drawParticles(cam, true);
    if (this.sep && !this.rocketGone)
      this.drawShip(this.sprite("lower"), this.sep.x, cam - this.sep.alt, this.sep.angle, 0);
    if (!this.rocketGone) {
      const y = cam - this.alt - this.warp * this.warp * 280;
      if (!this.launch) this.drawToBuild(cam);
      this.drawShip(
        this.sprite(this.upperOnly ? "upper" : "all"),
        this.spaceOn ? 0 : this.driftX,
        y,
        this.angle,
        this.upperOnly ? this.upperFlame : this.flame,
      );
      if (!this.launch) this.drawHighlight();
    }

    this.drawParticles(cam, false);
    for (const b of this.bursts) this.drawBurst(b.x, b.y + cam, (this.now - b.at) / 0.7, b.size);
    if (this.boom) this.drawBoom();
    this.drawParticles(cam, false, true);
  }

  private drawParticles(cam: number, behind: boolean, embers = false) {
    const g = this.g;
    for (const p of this.particles) {
      if (!p.behind === behind || !p.ember === embers) continue;
      const t = p.life / p.max;
      g.fillStyle = p.colors[Math.min(p.colors.length - 1, Math.floor(t * p.colors.length))];
      g.globalAlpha = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1;
      if (p.puff) {
        g.globalAlpha = 0.85 * (1 - t);
        g.beginPath();
        g.arc(p.x, p.y + cam, p.size * (0.6 + t * 1.3), 0, Math.PI * 2);
        g.fill();
        continue;
      }
      const size = p.size * (p.colors.length > 4 ? 1 - t * 0.4 : 1 + t * 0.8);
      g.fillRect(p.x - size / 2, p.y + (p.screen ? 0 : cam) - size / 2, size, size);
    }
    g.globalAlpha = 1;
  }

  private drawSky(cam: number) {
    const g = this.g;
    const { w, h, top } = this;
    // the bands of sunset sink out of view on the way up
    const sink = cam * 0.55;
    g.fillStyle = SPACE;
    g.fillRect(-w / 2, top, w, h);
    let from = top;
    for (const [end, color] of SKY) {
      const to = Math.min(top + h, top + end * h + sink);
      if (to > from) {
        g.fillStyle = color;
        // overlap by a hair so no seam shows between bands
        g.fillRect(-w / 2, from, w, to - from + 0.5);
        from = to;
      }
    }

    // stars, more of them the higher the ship
    const k = clamp01(cam / 420);
    for (const st of this.stars) {
      const vis = clamp01((0.42 - st.y) * 2.2) * (st.b > 0.5 ? 1 : 0) + k * 1.2;
      const twinkle = this.reducedMotion ? 0.9 : 0.75 + 0.25 * Math.sin(this.now * 2 + st.p);
      const a = Math.min(1, vis * twinkle * (0.5 + st.b * 0.5));
      if (a < 0.08) continue;
      g.globalAlpha = a;
      g.fillStyle = st.b > 0.8 ? "#ffe9a8" : "#fff4e0";
      const r = 0.6 + st.b * 0.7;
      if (this.warp > 0 && !this.reducedMotion) {
        const y = (st.y * h + this.now * 400 * this.warp * (0.5 + st.b)) % h;
        g.fillRect(st.x * w, top + y, r, r + this.warp * 26 * st.b);
      } else {
        g.beginPath();
        g.arc(st.x * w, top + st.y * h, r, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.globalAlpha = 1;

    this.drawSun(SUN.y + sink * 1.4);

    for (const m of this.meteors) {
      const len = 0.16;
      const tail = g.createLinearGradient(m.x, m.y, m.x - m.vx * len, m.y - m.vy * len);
      tail.addColorStop(0, "#ffe9a8");
      tail.addColorStop(0.3, "#ff8a3d");
      tail.addColorStop(1, "rgba(232, 87, 42, 0)");
      g.strokeStyle = tail;
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(m.x, m.y);
      g.lineTo(m.x - m.vx * len, m.y - m.vy * len);
      g.stroke();
      g.fillStyle = "#fff4e0";
      g.fillRect(m.x - 1.3, m.y - 1.3, 2.6, 2.6);
    }
  }

  /** A flat retro sun: two rings of glow, and slits that widen towards the horizon. */
  private drawSun(y: number) {
    const g = this.g;
    if (y - SUN.r > BELOW) return;
    for (const [r, color] of [
      [SUN.r + 13, "rgba(255, 138, 61, 0.2)"],
      [SUN.r + 6, "rgba(255, 138, 61, 0.35)"],
    ] as const) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(0, y, r, 0, Math.PI * 2);
      g.fill();
    }
    g.save();
    // everything but the slits
    g.beginPath();
    let from = y - SUN.r;
    for (let i = 0; i < 6; i++) {
      const slit = y + 2 + i * 7.5;
      g.rect(-SUN.r, from, SUN.r * 2, slit - from);
      from = slit + 1.2 + i * 0.8;
    }
    g.clip();
    for (const [r, color] of [
      [SUN.r, "#ff8f45"],
      [SUN.r - 10, "#ffa552"],
    ] as const) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(0, y, r, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  private drawHills(points: [number, number][], drop: number, color: string) {
    const g = this.g;
    const { w } = this;
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(-w / 2 - 4, BELOW);
    for (const [x, height] of points) g.lineTo((x - 0.5) * (w + 8), PAD_H - height + drop);
    g.lineTo(w / 2 + 4, BELOW);
    g.fill();
  }

  /** The launch tower: a lattice mast beside the pad with two arms reaching for the rocket. */
  private drawTower(cam: number) {
    const g = this.g;
    const x = 70;
    const top = -150 + cam;
    const foot = PAD_H + cam;
    g.strokeStyle = "#2a0f2e";
    g.lineJoin = "round";
    g.lineWidth = 2.4;
    g.strokeRect(x, top, 13, foot - top);
    g.lineWidth = 1.4;
    g.beginPath();
    for (let y = top, i = 0; y < foot - 1; y += 13, i++) {
      const next = Math.min(foot, y + 13);
      g.moveTo(x, y);
      g.lineTo(x + 13, y);
      g.moveTo(i % 2 ? x + 13 : x, y);
      g.lineTo(i % 2 ? x : x + 13, next);
    }
    g.stroke();
    // the arms swing away once the engines light
    if (!this.launch || this.now - this.launch.start < 2.5) {
      g.fillStyle = "#2a0f2e";
      g.fillRect(46, -118 + cam, x - 46, 3.2);
      g.fillRect(46, -52 + cam, x - 46, 3.2);
    }
    const lit = this.reducedMotion || Math.sin(this.now * 3) > 0;
    g.fillStyle = lit ? "#ff5a1f" : "#7a1f4b";
    g.beginPath();
    g.arc(x + 6.5, top - 4, 2.2, 0, Math.PI * 2);
    g.fill();
  }

  private drawGround(cam: number) {
    const g = this.g;
    const { w } = this;
    this.drawHills(FAR_HILLS, cam * 0.5, "#7a1f4b");
    this.drawHills(NEAR_HILLS, cam * 0.7, "#4a1442");
    if (cam < 180) this.drawTower(cam);
    if (cam > BELOW + 4) return;
    // ground
    g.fillStyle = "#1e0b1c";
    g.fillRect(-w / 2 - 4, PAD_H + cam, w + 8, BELOW);
    g.fillStyle = INK;
    g.fillRect(-w / 2 - 4, PAD_H + cam, w + 8, 1.6);
    // glowing cracks, brighter as the planet gets closer to breaking
    const pulse = this.reducedMotion ? 0.6 : 0.5 + 0.5 * Math.sin(this.now * (1.5 + this.danger * 2));
    g.globalAlpha = Math.min(1, this.danger * 1.3) * (0.65 + 0.35 * pulse);
    g.strokeStyle = this.danger > 0.6 ? "#ffc145" : "#ff5a1f";
    g.lineWidth = 0.9 + this.danger * 0.6;
    g.lineJoin = "round";
    for (const line of this.cracks) this.polyline(line.map(([x, y]) => [x, y + cam]));
    g.globalAlpha = 1;
    // launch pad
    g.beginPath();
    g.roundRect(-51, cam, 102, PAD_H + 1, [4, 4, 0, 0]);
    g.fillStyle = "#4a3050";
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = 1.6;
    g.stroke();
  }

  private polyline(points: [number, number][]) {
    const g = this.g;
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
  }

  private blit(s: Sprite) {
    const k = 1 / this.scale;
    this.g.drawImage(s.canvas, -s.x * k, -s.y * k, s.canvas.width * k, s.canvas.height * k);
  }

  private drawShip(sprite: Sprite, x: number, baseY: number, angle: number, flame: number) {
    const g = this.g;
    const pivot = 80;
    g.save();
    g.translate(x, baseY - pivot);
    if (angle) g.rotate(angle);
    g.translate(0, pivot);
    if (flame > 0) this.drawFlame(this.upperOnly ? -SEP * K : -2, flame, this.upperOnly);
    this.blit(sprite);
    if (!this.launch) this.drawFanfare();
    g.restore();
  }

  /** The flash when a part is attached, and the shine of a Starship-grade one. */
  private drawFanfare() {
    const g = this.g;
    const f = this.flash;
    if (f && this.now - f.at < f.dur) {
      const t = (this.now - f.at) / f.dur;
      // a best part glows a few times; others fade once
      const blink = f.dur > 1 && !this.reducedMotion ? 0.55 + 0.45 * Math.cos(t * Math.PI * 6) : 1;
      g.globalAlpha = (1 - t) * blink * 0.85;
      this.blit(f.image);
      g.globalAlpha = 1;
    }
    // a best part: a light band sweeps up through it, then sparkles twinkle on it
    const sh = this.shimmer;
    if (!sh || this.reducedMotion || this.now - sh.at > 2.2) return;
    const t = (this.now - sh.at) / 2.2;
    const b = partBox(sh.part, this.offsets[sh.part]);
    const [x, y, w, h] = [b.x * K, b.y * K, b.w * K, b.h * K];
    if (t < 0.55) {
      const band = y + h - (h + 14) * (t / 0.5);
      g.save();
      g.beginPath();
      g.moveTo(x - 4, band + 10);
      g.lineTo(x + w + 4, band);
      g.lineTo(x + w + 4, band + 7);
      g.lineTo(x - 4, band + 17);
      g.clip();
      g.globalAlpha = 0.85;
      this.blit(sh.image);
      g.restore();
    }
    if (t > 0.25) {
      for (let i = 0; i < 4; i++) {
        const beat = this.now * 1.6 + i * 0.27;
        const spot = rng(Math.floor(beat) * 31 + i * 977);
        spot();
        this.drawStar(x + spot() * w, y + spot() * h, 5 * Math.sin((beat % 1) * Math.PI));
      }
    }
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

  /** Angular, low-poly flames in three flat colours. */
  private drawFlame(y0: number, level: number, small: boolean) {
    const g = this.g;
    let lv = level;
    if (this.sputter) lv *= Math.sin(this.now * 31) > 0 ? 0.25 : 0.75;
    const flicker = this.reducedMotion ? 1 : 1 + 0.12 * Math.sin(this.now * 41) + 0.08 * Math.sin(this.now * 67);
    const len = (small ? 26 : 44) * lv * flicker;
    const width = small ? 10 : 14;
    const sway = this.reducedMotion ? 0 : Math.sin(this.now * 23) * 1.4;
    const shape = (size: number) => {
      const w = width * size;
      const l = len * size;
      g.beginPath();
      g.moveTo(-w * 0.8, y0 - 3);
      g.lineTo(-w, y0 + l * 0.28);
      g.lineTo(-w * 0.55, y0 + l * 0.5);
      g.lineTo(-w * 0.5, y0 + l * 0.72);
      g.lineTo(sway * size, y0 + l);
      g.lineTo(w * 0.42, y0 + l * 0.66);
      g.lineTo(w * 0.62, y0 + l * 0.46);
      g.lineTo(w, y0 + l * 0.24);
      g.lineTo(w * 0.8, y0 - 3);
      g.closePath();
    };
    g.lineJoin = "round";
    shape(1);
    g.strokeStyle = INK;
    g.lineWidth = 3;
    g.stroke();
    for (const [size, color] of [
      [1, "#ff5a1f"],
      [0.7, "#ffc145"],
      [0.4, "#fff4e0"],
    ] as const) {
      shape(size);
      g.fillStyle = color;
      g.fill();
    }
  }

  /** What's still to come: one plum silhouette of the rest of the rocket. */
  private drawToBuild(cam: number) {
    const g = this.g;
    // missed parts are simply gone
    const rest = ALL_PARTS.filter((id) => !this.attached[id] && !this.missed.has(id));
    if (rest.length && rocketReady()) {
      const key = `rest:${rest.join()}`;
      let shape = this.sprites.get(key);
      if (!shape) {
        shape = silhouette(rest, 2, K * this.scale, this.offsets, "#6b2350");
        this.sprites.set(key, shape);
      }
      g.globalAlpha = 0.68;
      g.save();
      g.translate(0, cam);
      this.blit(shape);
      g.restore();
      g.globalAlpha = 1;
    }
  }

  /** The current part's glowing outline. */
  private drawHighlight() {
    const g = this.g;
    if (!this.highlight || this.attached[this.highlight]) return;
    const pulse = this.reducedMotion ? 1 : 0.5 + 0.5 * Math.sin(this.now * 4);
    g.globalAlpha = 0.85 + 0.15 * pulse;
    drawPartOutline(g, this.highlight, K, this.offsets[this.highlight]);
    g.globalAlpha = 1;
  }

  /** Radius and centre of the planet seen from orbit. */
  private planet() {
    const r = Math.max(300, this.w * 0.9);
    return { r, y: BELOW + r - 56 + (1 - easeOut(this.space)) * 120 };
  }

  private drawPlanet() {
    if (this.boom?.inSpace && this.now - this.boom.at > 0.15) return;
    const g = this.g;
    const { r, y } = this.planet();
    // glowing air, then the surface in flat steps
    for (const [dr, color] of [
      [9, "rgba(255, 138, 61, 0.25)"],
      [4, "rgba(255, 138, 61, 0.55)"],
      [0, "#b8323f"],
      [-7, "#7a1f4b"],
      [-24, "#4a1442"],
    ] as const) {
      g.fillStyle = color;
      g.beginPath();
      g.arc(0, y, r + dr, 0, Math.PI * 2);
      g.fill();
    }
    const pulse = this.reducedMotion ? 0.7 : 0.5 + 0.5 * Math.sin(this.now * 4);
    g.strokeStyle = "#ffc145";
    g.globalAlpha = 0.6 + 0.4 * pulse;
    g.lineWidth = 1.5;
    g.lineJoin = "round";
    for (const line of this.fissures)
      this.polyline(line.map(([a, d]) => [Math.sin(a) * (r - d), y - Math.cos(a) * (r - d)]));
    g.globalAlpha = 1;
  }

  /** A jagged ball of flat-coloured fire; `t` runs from 0 to 1. */
  private drawBurst(x: number, y: number, t: number, size: number) {
    const g = this.g;
    const grow = easeOut(clamp01(t * 1.4));
    g.globalAlpha = 1 - clamp01((t - 0.55) / 0.45);
    for (const [k, color] of [
      [1.08, INK],
      [1, "#ff5a1f"],
      [0.72, "#ffc145"],
      [0.42, "#fff4e0"],
    ] as const) {
      g.fillStyle = color;
      g.beginPath();
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2 + size;
        const rr = size * grow * k * (i % 2 ? 0.74 : 1);
        g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      g.fill();
    }
    g.globalAlpha = 1;
  }

  private drawBoom() {
    const g = this.g;
    const b = this.boom!;
    const t = this.now - b.at;
    const { w, h, top } = this;
    if (b.inSpace) {
      // a fireball where the planet was, a shockwave and chunks of crust
      const y = BELOW + 40;
      if (t < 1.6) {
        g.globalAlpha = 1 - clamp01((t - 0.9) / 0.7);
        this.drawFire(y, 50 + easeOut(t / 1.6) * 170, false);
        g.globalAlpha = 1;
      }
      const ring = t * 150;
      g.globalAlpha = clamp01(1 - t / 3);
      g.strokeStyle = t < 1 ? "#ffe9a8" : "#ff8a3d";
      g.lineWidth = 3;
      g.beginPath();
      g.ellipse(0, y, ring, ring * 0.45, 0, 0, Math.PI * 2);
      g.stroke();
      g.globalAlpha = 1;
      if (!b.chunks) {
        b.chunks = true;
        for (let i = 0; i < 120; i++) {
          const a = -Math.PI * this.rand();
          const s = 20 + this.rand() * 90;
          this.particles.push({
            x: (this.rand() - 0.5) * 160,
            y: BELOW - 10 - this.rand() * 30,
            vx: Math.cos(a) * s,
            vy: Math.sin(a) * s,
            life: 0,
            max: 2 + this.rand() * 2,
            size: 2 + this.rand() * 5,
            colors: ["#ffe9a8", "#ff8a3d", "#b8323f", "#7a1f4b", "#4a1442"],
            screen: true,
          });
        }
      }
    } else {
      // a wall of fire rising from the broken ground; it stops with its cooler bands on show and embers drifting up
      this.drawFire(BELOW + 40, Math.min(t * 150, h + 128), true);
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
      g.fillRect(-w / 2, top, w, h);
      g.globalAlpha = 1;
    }
  }

  /** Rings of fire around a point at the bottom of the scene, hottest at the front (`wall`) or in the middle. */
  private drawFire(y: number, radius: number, wall: boolean) {
    const g = this.g;
    const wave = this.reducedMotion ? 0 : this.now * 3;
    const rings: [number, string][] = wall
      ? [
          [0, "#fff4e0"],
          [8, "#ffc145"],
          [24, "#ff8a3d"],
          [48, "#e8572a"],
          [104, "#b8323f"],
          [190, "#7a1f4b"],
          [270, "#4a1442"],
        ]
      : [
          [0, "#b8323f"],
          [radius * 0.14, "#ff5a1f"],
          [radius * 0.34, "#ffc145"],
          [radius * 0.58, "#fff4e0"],
        ];
    for (const [depth, color] of rings) {
      const r = radius - depth;
      if (r <= 0) break;
      g.fillStyle = color;
      g.beginPath();
      const n = 56;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const jag = (i % 2 ? 4 : -4) + Math.sin(i * 2.4 + wave + depth) * 3;
        g.lineTo(Math.cos(a) * (r + jag), y + Math.sin(a) * (r + jag));
      }
      g.fill();
    }
  }
}
