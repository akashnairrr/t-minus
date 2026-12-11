// The game scene: launch pad on a dying Earth, the rocket, and launch animations.
import type { PartId, Stage } from "@/lib/parts";
import { BASE, CX, LOWER, SEP_Y, UPPER, partOutline, renderRocket, stackOffsets } from "./sprite";

export const W = 180;
export const H = 240;
const GROUND = 214;
const RX = 78; // rocket centre x on screen

export type Tone = "info" | "warn" | "bad" | "good";
export interface LaunchCallbacks {
  onCaption: (text: string, tone: Tone) => void;
  onSound: (name: string, level?: number) => void;
  onFinish: () => void;
}

interface Particle {
  x: number;
  y: number; // world y (screen y when camera is at 0)
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  colors: string[];
  screen?: boolean; // ignore camera
  grav?: number;
}

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function hex(c: string): [number, number, number] {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a: string, b: string, t: number): string {
  const A = hex(a),
    B = hex(b);
  const c = (i: number) =>
    Math.round(lerp(A[i], B[i], Math.max(0, Math.min(1, t))))
      .toString(16)
      .padStart(2, "0");
  return `#${c(0)}${c(1)}${c(2)}`;
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

export class Scene {
  private g: CanvasRenderingContext2D;
  private skyCache = new Map<number, HTMLCanvasElement>();
  private stars: { x: number; y: number; b: number; p: number }[] = [];
  private mountains: { far: number[]; near: number[] };
  private cracks: [number, number][] = [];
  private planetDots: { a: number; r: number }[] = [];
  private particles: Particle[] = [];
  private meteors: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
  private rand = rng(42);

  // build state
  private attached: Partial<Record<PartId, boolean>> = {};
  private highlight: PartId | null = null;
  private flash: { part: PartId; at: number; dur: number; color: string } | null = null;
  private shimmer: { part: PartId; at: number } | null = null;
  private quality: Partial<Record<PartId, 1 | 2 | 3>> = {};
  private danger = 0;
  private sprite: HTMLCanvasElement | null = null;
  private lowerSprite: HTMLCanvasElement | null = null;
  private spriteKey = "";
  // Parts taken out of the stack (missed), so the parts above them drop down.
  private offsets = stackOffsets(new Set());
  private missed = new Set<PartId>();
  private outlines = new Map<PartId, [number, number][]>();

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
  private anchor = 200; // screen y of the rocket's base line once the camera follows
  private shake = 0;
  private last = 0;
  private now = 0;

  constructor(canvas: HTMLCanvasElement) {
    canvas.width = W;
    canvas.height = H;
    this.g = canvas.getContext("2d")!;
    this.g.imageSmoothingEnabled = false;
    const r = this.rand;
    for (let i = 0; i < 70; i++)
      this.stars.push({ x: Math.floor(r() * W), y: Math.floor(r() * H), b: r(), p: r() * 6 });
    const ridge = (base: number, amp: number, seed: number) => {
      const rr = rng(seed);
      const out: number[] = [];
      let h = base;
      for (let x = 0; x < W; x++) {
        h += (rr() - 0.5) * amp;
        h = Math.max(base - 18, Math.min(base + 4, h));
        out.push(Math.round(h));
      }
      return out;
    };
    this.mountains = { far: ridge(GROUND - 22, 3, 7), near: ridge(GROUND - 9, 2.4, 9) };
    // lava cracks in the ground
    const cr = rng(5);
    for (let k = 0; k < 7; k++) {
      let x = Math.floor(cr() * W),
        y = GROUND + 3 + Math.floor(cr() * 20);
      for (let i = 0; i < 24; i++) {
        this.cracks.push([x, y]);
        x += cr() < 0.5 ? -1 : 1;
        if (cr() < 0.35) y += cr() < 0.5 ? -1 : 1;
        y = Math.max(GROUND + 2, Math.min(H - 1, y));
      }
    }
    for (let i = 0; i < 120; i++) this.planetDots.push({ a: r() * Math.PI - Math.PI, r: r() });
  }

  // ---------- build mode ----------
  setBuild(opts: {
    attached: Partial<Record<PartId, boolean>>;
    missed: PartId[];
    highlight: PartId | null;
    danger: number;
    /** Quality of each scored part: 1 gets no fanfare, 3 gets the most. */
    tiers?: Partial<Record<PartId, 1 | 2 | 3>>;
  }) {
    if (this.launch) return;
    for (const k of Object.keys(opts.attached) as PartId[]) {
      if (opts.attached[k] && !this.attached[k]) {
        const tier = opts.tiers?.[k];
        if (tier === 1) continue;
        if (tier === 3) {
          this.flash = { part: k, at: this.now, dur: 1.4, color: "#ffd84a" };
          this.burstAround(k, 70, ["#ffffff", "#ffe98a", "#ffd84a", "#ffb347"], 70);
          this.shimmer = { part: k, at: this.now };
        } else {
          this.flash = { part: k, at: this.now, dur: 0.45, color: "#ffffff" };
          this.burstAround(k);
        }
      }
    }
    this.attached = { ...opts.attached };
    this.quality = { ...opts.tiers };
    this.setOffsets(opts.missed);
    this.highlight = opts.highlight;
    this.danger = opts.danger;
  }

  private burstAround(part: PartId, n = 18, colors = ["#ffffff", "#fff3b0", "#7dd3fc"], speed = 30) {
    const pts = this.outline(part);
    for (let i = 0; i < n; i++) {
      const [x, y] = pts[Math.floor(this.rand() * pts.length)] ?? [CX, BASE];
      this.particles.push({
        x: RX - CX + x,
        y: GROUND - BASE + y,
        vx: (this.rand() - 0.5) * speed,
        vy: (this.rand() - 0.8) * speed,
        life: 0,
        max: 0.5 + this.rand() * (speed > 30 ? 0.9 : 0.4),
        size: speed > 30 && this.rand() < 0.3 ? 2 : 1,
        colors,
        grav: 40,
      });
    }
  }

  private setOffsets(missed: PartId[]) {
    this.missed = new Set(missed);
    const next = stackOffsets(new Set(missed));
    if (JSON.stringify(next) === JSON.stringify(this.offsets)) return;
    this.offsets = next;
    this.outlines.clear();
    this.spriteKey = "";
  }

  private outline(part: PartId) {
    let o = this.outlines.get(part);
    if (!o) {
      o = partOutline(part, this.offsets[part]);
      this.outlines.set(part, o);
    }
    return o;
  }

  private getSprite(): HTMLCanvasElement {
    const only = this.upperOnly ? UPPER : undefined;
    const key = JSON.stringify([this.attached, this.quality, this.windowLit, this.upperOnly]);
    if (key !== this.spriteKey || !this.sprite) {
      this.sprite = renderRocket(this.attached, {
        windowLit: this.windowLit,
        only,
        offsets: this.offsets,
        quality: this.quality,
      });
      this.spriteKey = key;
    }
    return this.sprite;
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
    this.setOffsets((Object.keys(attached) as PartId[]).filter((id) => !attached[id]));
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
        const y = GROUND - this.alt - (part === "upper" ? 140 : 80);
        this.explosion(RX + this.driftX, y, part === "upper" ? 40 : 70);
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
        this.explosion(RX, GROUND - this.alt - (BASE - SEP_Y), 10, true);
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
      x: RX + (this.rand() - 0.5) * 10,
      y: GROUND - 2,
      vx: (this.rand() - 0.5) * 50,
      vy: -this.rand() * 50,
      life: 0,
      max: 0.4 + this.rand() * 0.5,
      size: 1,
      colors: ["#fff3b0", "#ffb347", "#ff5a1f"],
      grav: 120,
    });
  }

  private explosion(x: number, y: number, n: number, small = false) {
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
        size: this.rand() < 0.3 ? 3 : this.rand() < 0.6 ? 2 : 1,
        colors: ["#ffffff", "#fff3b0", "#ffb347", "#ff5a1f", "#7a1f12", "#3a3a3a"],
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
    if (L) {
      const t = this.now - L.start;
      for (const e of L.events) {
        if (!e.done && t >= e.at) {
          e.done = true;
          e.fn();
        }
      }
      if (this.flame > 0 || this.acc < 0 || this.vel !== 0 || this.acc > 0) {
        this.vel += this.acc * dt;
        this.alt += this.vel * dt;
        if (this.alt < 0) {
          // landed back on the pad
          if (this.vel < -8) {
            this.explosion(RX, GROUND - 10, 40);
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
      if (this.upperOnly && this.anchor < 252) this.anchor = Math.min(252, this.anchor + dt * 30);
      if (this.warp > 0) this.warp = Math.min(1, this.warp + dt * 0.8);
      // exhaust smoke
      if (this.flame > 0 && !this.rocketGone && !this.upperOnly) {
        const n = this.alt < 30 ? 4 : 2;
        for (let i = 0; i < n; i++) {
          this.particles.push({
            x: RX + this.driftX + (this.rand() - 0.5) * 10,
            y: GROUND - this.alt + 6,
            vx: (this.rand() - 0.5) * (this.alt < 20 ? 60 : 12),
            vy: this.alt < 20 ? -this.rand() * 8 : 10 + this.rand() * 10,
            life: 0,
            max: 1 + this.rand() * 1.4,
            size: 2 + Math.floor(this.rand() * 2),
            colors: ["#d8d3cc", "#a8a29e", "#78716c", "#57534e"],
          });
        }
      }
    } else {
      // idle: venting steam and the odd meteor
      if (this.rand() < 0.25) {
        this.particles.push({
          x: RX + (this.rand() < 0.5 ? -14 : 14),
          y: GROUND - 6,
          vx: (this.rand() - 0.5) * 6,
          vy: -6 - this.rand() * 6,
          life: 0,
          max: 1 + this.rand(),
          size: 2,
          colors: ["#e7e5e4", "#a8a29e", "#57534e"],
        });
      }
    }
    if (this.rand() < 0.006 + this.danger * 0.02 && this.space < 0.5) {
      this.meteors.push({
        x: this.rand() * W * 1.3,
        y: -5,
        vx: -30 - this.rand() * 30,
        vy: 60 + this.rand() * 40,
        life: 0,
      });
    }
    for (const m of this.meteors) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.life += dt;
    }
    this.meteors = this.meteors.filter((m) => m.y < GROUND + 5 && m.x > -20);
    for (const p of this.particles) {
      p.life += dt;
      p.vy += (p.grav ?? 0) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.98;
    }
    this.particles = this.particles.filter((p) => p.life < p.max);
    if (this.particles.length > 900) this.particles.splice(0, this.particles.length - 900);
    this.shake = Math.max(this.danger * 0.6, this.shake - dt * 3);
  }

  private sky(k: number): HTMLCanvasElement {
    const key = Math.round(k * 24);
    let c = this.skyCache.get(key);
    if (c) return c;
    c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d")!;
    const kk = key / 24;
    const top = mix("#120a24", "#02020a", kk);
    const mid = mix("#4a1230", "#05040f", kk);
    const low = mix("#c2441a", "#0a0614", Math.min(1, kk * 1.4));
    const stops = [top, mid, low];
    const bands = 14;
    for (let y = 0; y < H; y++) {
      const t = Math.min(1, y / GROUND);
      const bt = t * (bands - 1);
      for (let x = 0; x < W; x++) {
        const bi = Math.floor(bt) + ((bt % 1) * 16 > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0);
        const u = bi / (bands - 1);
        const col = u < 0.6 ? mix(stops[0], stops[1], u / 0.6) : mix(stops[1], stops[2], (u - 0.6) / 0.4);
        g.fillStyle = col;
        g.fillRect(x, y, 1, 1);
      }
    }
    this.skyCache.set(key, c);
    return c;
  }

  private draw() {
    const g = this.g;
    const k = Math.min(1, this.alt / 650);
    const cam = Math.max(0, this.alt - (GROUND - this.anchor));
    const sx = this.shake > 0.2 ? Math.round((this.rand() - 0.5) * this.shake) : 0;
    const sy = this.shake > 0.2 ? Math.round((this.rand() - 0.5) * this.shake) : 0;
    g.setTransform(1, 0, 0, 1, sx, sy);
    g.drawImage(this.sky(k), 0, 0);

    // stars
    for (const s of this.stars) {
      const vis = (1 - s.y / H) * (0.35 + k) + (this.space > 0 ? 0.5 : 0);
      const tw = 0.6 + 0.4 * Math.sin(this.now * 2 + s.p);
      const a = Math.min(1, vis * tw * (0.4 + s.b * 0.6));
      if (a < 0.08) continue;
      g.globalAlpha = a;
      g.fillStyle = s.b > 0.85 ? "#cfe8ff" : "#ffffff";
      let y = s.y;
      if (this.warp > 0) {
        y = (s.y + this.now * 400 * this.warp * (0.5 + s.b)) % H;
        g.fillRect(s.x, y, 1, 1 + Math.floor(this.warp * 10 * s.b));
      } else g.fillRect(s.x, y, 1, 1);
    }
    g.globalAlpha = 1;

    // meteors
    for (const m of this.meteors) {
      for (let i = 0; i < 8; i++) {
        g.fillStyle = i < 1 ? "#fff3b0" : i < 3 ? "#ffb347" : i < 5 ? "#ff5a1f" : "#7a1f12";
        g.globalAlpha = 1 - i / 9;
        g.fillRect(Math.round(m.x - (m.vx / 60) * i * 0.9), Math.round(m.y - (m.vy / 60) * i * 0.9), 1, 1);
      }
      g.globalAlpha = 1;
    }

    // planet seen from orbit
    if (this.space > 0) this.drawPlanet();

    // ground layers (scroll away as the camera follows the rocket)
    if (cam < H) this.drawGround(cam);

    // separated lower stage
    if (this.sep && !this.rocketGone) {
      const lower = (this.lowerSprite ??= renderRocket(this.attached, {
        only: LOWER,
        offsets: this.offsets,
        quality: this.quality,
      }));
      const y = GROUND - this.sep.alt + cam;
      this.drawSprite(lower, RX + this.sep.x, y, this.sep.angle, 0, false);
    }

    // rocket
    if (!this.rocketGone) {
      const shipY = GROUND - this.alt + cam;
      const y = this.warp > 0 ? shipY - this.warp * this.warp * 260 : shipY;
      this.drawSprite(
        this.getSprite(),
        RX + (this.spaceOn ? 0 : this.driftX),
        y,
        this.angle,
        this.upperOnly ? this.upperFlame : this.flame,
        this.upperOnly,
      );
      if (!this.launch) this.drawBlueprint(GROUND);
    }

    // particles
    for (const p of this.particles) {
      const t = p.life / p.max;
      const ci = Math.min(p.colors.length - 1, Math.floor(t * p.colors.length));
      g.fillStyle = p.colors[ci];
      g.globalAlpha = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1;
      const s = Math.max(1, Math.round(p.size * (p.colors.length > 4 ? 1 : 1 + t)));
      g.fillRect(Math.round(p.x - s / 2), Math.round(p.y + (p.screen ? 0 : cam) - s / 2), s, s);
    }
    g.globalAlpha = 1;

    if (this.boom) this.drawBoom();
    g.setTransform(1, 0, 0, 1, 0, 0);
  }

  private drawGround(cam: number) {
    const g = this.g;
    const far = this.mountains.far,
      near = this.mountains.near;
    const farOff = cam * 0.6;
    for (let x = 0; x < W; x++) {
      const y = far[x] + farOff;
      if (y >= H) continue;
      g.fillStyle = "#2a0f1c";
      g.fillRect(x, y, 1, H - y);
      g.fillStyle = "#7a2a1c";
      g.fillRect(x, y, 1, 1);
    }
    for (let x = 0; x < W; x++) {
      const y = near[x] + cam;
      if (y >= H) continue;
      g.fillStyle = "#170b12";
      g.fillRect(x, y, 1, H - y);
      g.fillStyle = "#4a1a16";
      g.fillRect(x, y, 1, 1);
    }
    const gy = GROUND + cam;
    if (gy < H) {
      g.fillStyle = "#120a0d";
      g.fillRect(0, gy, W, H - gy);
      // glowing cracks, brighter as the planet gets closer to breaking
      const pulse = 0.5 + 0.5 * Math.sin(this.now * (2 + this.danger * 4));
      const hot = Math.min(1, 0.3 + this.danger * 0.7) * (0.6 + 0.4 * pulse);
      g.fillStyle = mix("#5a1a0a", "#ffb347", hot);
      for (const [x, y] of this.cracks) if (y + cam < H) g.fillRect(x, y + cam, 1, 1);
      // pad
      g.fillStyle = "#4b4f58";
      g.fillRect(RX - 24, gy - 2, 48, 3);
      g.fillStyle = "#7c828d";
      g.fillRect(RX - 24, gy - 2, 48, 1);
      g.fillStyle = "#2a2d33";
      g.fillRect(RX - 22, gy + 1, 3, 6);
      g.fillRect(RX + 19, gy + 1, 3, 6);
    }
    // launch tower
    const tx = RX + 36;
    const top = 48 + cam;
    if (top < H) {
      g.fillStyle = "#3a3f4b";
      for (let y = Math.max(0, top); y < Math.min(H, gy); y++) {
        g.fillRect(tx, y, 1, 1);
        g.fillRect(tx + 8, y, 1, 1);
        const ph = (y - top) % 10;
        g.fillRect(tx + ph * 0.8, y, 1, 1);
        g.fillRect(tx + 8 - ph * 0.8, y, 1, 1);
        if (ph === 0) {
          g.fillStyle = "#596070";
          g.fillRect(tx, y, 9, 1);
          g.fillStyle = "#3a3f4b";
        }
      }
      if (!this.launch || (this.launch && this.now - this.launch.start < 2.5)) {
        // service arms
        g.fillStyle = "#596070";
        g.fillRect(RX + 14, GROUND - 120 + cam, tx - RX - 14, 2);
        g.fillRect(RX + 14, GROUND - 60 + cam, tx - RX - 14, 2);
      }
      g.fillStyle = Math.sin(this.now * 4) > 0 ? "#ff3b3b" : "#5a1010";
      g.fillRect(tx + 4, top - 2, 1, 2);
    }
  }

  private drawSprite(
    sprite: HTMLCanvasElement,
    x: number,
    bottomY: number,
    angle: number,
    flame: number,
    upper: boolean,
  ) {
    const g = this.g;
    const pivotY = BASE - 80;
    g.save();
    g.translate(Math.round(x), Math.round(bottomY - (BASE - pivotY)));
    if (angle) g.rotate(angle);
    g.translate(-CX, -pivotY);
    if (flame > 0) this.drawFlame(upper ? SEP_Y + 1 : BASE, flame, upper);
    g.drawImage(sprite, 0, 0);
    // ship flash when a part is attached
    if (this.flash && this.now - this.flash.at < this.flash.dur) {
      const t = (this.now - this.flash.at) / this.flash.dur;
      // a best part blinks a few times; others fade once
      g.globalAlpha = this.flash.dur > 1 ? (1 - t) * (0.55 + 0.45 * Math.cos(t * Math.PI * 8)) : 1 - t;
      g.fillStyle = this.flash.color;
      for (const [px, py] of this.outline(this.flash.part)) g.fillRect(px, py, 1, 1);
      g.globalAlpha = 1;
    }
    // a best part: a light band sweeps up through it, then sparkles twinkle on it
    if (this.shimmer && this.now - this.shimmer.at < 2.2) {
      const t = (this.now - this.shimmer.at) / 2.2;
      const pts = this.outline(this.shimmer.part);
      const ys = pts.map((p) => p[1]);
      const lo = Math.min(...ys);
      const hi = Math.max(...ys);
      const band = hi - (hi - lo + 8) * Math.min(1, t * 2) + 4;
      g.fillStyle = "#fffbe0";
      for (const [px, py] of pts) if (Math.abs(py - band) < 2) g.fillRect(px, py, 1, 1);
      if (t > 0.3) {
        g.fillStyle = "#ffffff";
        for (let i = 0; i < 3; i++) {
          const [px, py] = pts[Math.floor(((this.now * 7 + i * 13) % 1) * pts.length)] ?? [CX, BASE];
          g.fillRect(px - 1, py, 3, 1);
          g.fillRect(px, py - 1, 1, 3);
        }
      }
    }
    g.restore();
  }

  private drawFlame(y0: number, level: number, small: boolean) {
    const g = this.g;
    let lv = level;
    if (this.sputter) lv *= this.rand() < 0.45 ? 0.15 : 0.7;
    const len = Math.round((small ? 10 : 22) * lv + this.rand() * 5 * lv);
    const bells = small
      ? [[0, 3]]
      : [
          [0, 8],
          [-9, 4],
          [9, 4],
        ];
    for (const [dx, w0] of bells) {
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const w = Math.max(0, Math.round(w0 * (1 - Math.pow(t, 1.4)) * (0.85 + this.rand() * 0.3)));
        g.fillStyle = t < 0.15 ? "#fffbe6" : t < 0.4 ? "#ffe066" : t < 0.7 ? "#ff9f1c" : "#e8461e";
        g.globalAlpha = t > 0.8 ? 0.6 : 1;
        g.fillRect(CX + dx - w, y0 + i, w * 2, 1);
      }
    }
    g.globalAlpha = 1;
  }

  private drawBlueprint(groundY: number) {
    const g = this.g;
    const ox = RX - CX,
      oy = groundY - BASE;
    const pulse = 0.5 + 0.5 * Math.sin(this.now * 5);
    for (const id of ["booster", "fuel", "fins", "power", "life", "nav", "nose"] as PartId[]) {
      // only parts still to be built get a blueprint; missed ones are simply gone
      if (this.attached[id] || this.missed.has(id)) continue;
      const hl = this.highlight === id;
      g.fillStyle = hl ? "#fbbf24" : "#38bdf8";
      g.globalAlpha = hl ? 0.5 + pulse * 0.5 : 0.35;
      const dash = Math.floor(this.now * 6);
      for (const [x, y] of this.outline(id)) {
        if (!hl && (x + y + dash) % 3 === 0) continue;
        g.fillRect(ox + x, oy + y, 1, 1);
      }
    }
    g.globalAlpha = 1;
  }

  private drawPlanet() {
    const g = this.g;
    const r = 300;
    const cy = H + r - 52 + (1 - easeOut(this.space)) * 120;
    const cx = W / 2;
    const exploded = this.boom && this.boom.inSpace && this.now - this.boom.at > 0.15;
    if (exploded) return;
    for (let y = Math.max(0, Math.floor(cy - r - 3)); y < H; y++) {
      const dy = y - cy;
      const hw = Math.sqrt(Math.max(0, r * r - dy * dy));
      const hwA = Math.sqrt(Math.max(0, (r + 3) * (r + 3) - dy * dy));
      if (hwA > 0) {
        g.fillStyle = "#ff6a2a";
        g.globalAlpha = 0.35;
        g.fillRect(Math.round(cx - hwA), y, Math.round(hwA * 2), 1);
        g.globalAlpha = 1;
      }
      if (hw > 0) {
        const depth = Math.min(1, (y - (cy - r)) / 60);
        g.fillStyle = mix("#7a2e1a", "#2a1210", depth);
        g.fillRect(Math.round(cx - hw), y, Math.round(hw * 2), 1);
      }
    }
    // glowing fissures
    const pulse = 0.5 + 0.5 * Math.sin(this.now * 6);
    g.fillStyle = mix("#ff5a1f", "#fff3b0", pulse);
    for (const d of this.planetDots) {
      const a = -Math.PI / 2 + (d.a + Math.PI / 2) * 0.35;
      const rr = r - 2 - d.r * 40;
      const x = Math.round(cx + Math.cos(a) * rr);
      const y = Math.round(cy + Math.sin(a) * rr);
      if (y < H && y > 0) g.fillRect(x, y, 1 + (d.r > 0.7 ? 1 : 0), 1);
    }
  }

  private drawBoom() {
    const g = this.g;
    const b = this.boom!;
    const t = this.now - b.at;
    // white flash
    if (t < 0.7) {
      g.globalAlpha = 1 - t / 0.7;
      g.fillStyle = "#fffbe6";
      g.fillRect(0, 0, W, H);
      g.globalAlpha = 1;
    }
    if (b.inSpace) {
      // shockwave ring and chunks from the planet below
      const cy = H + 40;
      if (t < 1.6) {
        // fireball where the planet was
        const fr = 40 + t * 110;
        const fade = 1 - t / 1.6;
        for (let y = Math.max(0, Math.floor(cy - fr)); y < H; y++) {
          const dy = y - cy;
          const hw = Math.sqrt(Math.max(0, fr * fr - dy * dy));
          for (let x = Math.max(0, Math.floor(W / 2 - hw)); x < Math.min(W, W / 2 + hw); x += 2) {
            const d = Math.hypot(x - W / 2, dy) / fr;
            const n = BAYER[(y & 3) * 4 + (x & 3)] / 16;
            const v = d + n * 0.25 + (1 - fade) * 0.5;
            if (v > 1.05) continue;
            g.fillStyle = v < 0.45 ? "#fffbe6" : v < 0.7 ? "#ffe066" : v < 0.88 ? "#ff7a1f" : "#c2341a";
            g.fillRect(x, y, 2, 1);
          }
        }
      }
      const rr = t * 140;
      for (let a = 0; a < Math.PI * 2; a += 0.02) {
        const x = Math.round(W / 2 + Math.cos(a) * rr);
        const y = Math.round(cy + Math.sin(a) * rr * 0.45);
        if (x < 0 || x >= W || y < 0 || y >= H) continue;
        g.fillStyle = t < 1 ? "#fff3b0" : "#ff9f1c";
        g.globalAlpha = Math.max(0, 1 - t / 3);
        g.fillRect(x, y, 2, 1);
      }
      g.globalAlpha = 1;
      if (t < 0.1 && !b.chunks) {
        b.chunks = true;
        for (let i = 0; i < 160; i++) {
          const a = -Math.PI * this.rand();
          const s = 20 + this.rand() * 90;
          this.particles.push({
            x: W / 2 + (this.rand() - 0.5) * 140,
            y: H - 10 - this.rand() * 30,
            vx: Math.cos(a) * s,
            vy: Math.sin(a) * s,
            life: 0,
            max: 2 + this.rand() * 2,
            size: 1 + Math.floor(this.rand() * 3),
            colors: ["#fff3b0", "#ff9f1c", "#b4531a", "#5a2a1a", "#3a1a12"],
            screen: true,
          });
        }
      }
    } else {
      // a wall of fire rising from the broken ground
      const rr = t * 150;
      const cx = W / 2,
        cy = H + 40;
      const f = Math.floor(this.now * 12);
      for (let y = Math.max(0, Math.floor(cy - rr)); y < H; y++) {
        const dy = y - cy;
        const hw = Math.sqrt(Math.max(0, rr * rr - dy * dy));
        for (let x = Math.max(0, Math.floor(cx - hw)) & ~1; x < Math.min(W, cx + hw); x += 2) {
          const d = rr - Math.hypot(x - cx, dy); // depth behind the fire front
          const h = ((x * 73856093) ^ (y * 19349663) ^ (f * 83492791)) >>> 0;
          const n = (h % 100) / 100;
          let c: string;
          if (d < 4 + n * 4) c = "#fffbe6";
          else if (d < 14 + n * 10) c = "#ffe066";
          else if (d < 40 + n * 20) c = n < 0.5 ? "#ff9f1c" : "#ff7a1f";
          else c = n < 0.33 ? "#c2341a" : n < 0.66 ? "#e8461e" : "#7a1f12";
          g.fillStyle = c;
          g.fillRect(x, y, 2, 1);
        }
      }
    }
  }
}

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}
