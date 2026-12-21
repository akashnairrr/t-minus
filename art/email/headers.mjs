// Draws the pictures at the top of the feedback reply emails to public/email/, from the game's own renders and fonts.
// It needs a build in out/ (pnpm build), and Playwright with Chromium, which the project doesn't install:
//   node --experimental-strip-types art/email/headers.mjs
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { PIECES } from "../../lib/scene/backdropAtlas.ts";
import { FRAMES, UNIT } from "../../lib/scene/rocketAtlas.ts";

const root = new URL("../../", import.meta.url).pathname;
const data = (path, type) => `data:${type};base64,${readFileSync(path).toString("base64")}`;

/** The game's fonts, as the build bundled them. */
function fonts() {
  const dir = `${root}out/_next/static/chunks/`;
  const css = readdirSync(dir)
    .filter((f) => f.endsWith(".css"))
    .map((f) => readFileSync(dir + f, "utf8"))
    .join("");
  return [...css.matchAll(/@font-face\{[^}]*\}/g)]
    .map(([face]) => face)
    .filter((face) => /U\+\?\?/.test(face))
    .map((face) =>
      face.replace(
        /url\(\.\.\/media\/([^)]+)\)/,
        (_, f) => `url(${data(`${root}out/_next/static/media/${f}`, "font/woff2")})`,
      ),
    )
    .join("\n");
}

/** Runs in the page: draws one header on a canvas, in CSS pixels at twice the size it's shown. */
async function draw({ name, lines, PIECES, FRAMES, UNIT }) {
  const [W, H] = [1200, 540];
  const canvas = Object.assign(document.querySelector("canvas"), { width: W, height: H });
  const g = canvas.getContext("2d");
  g.imageSmoothingQuality = "high";
  const [backdrop, rocket] = ["backdrop", "rocket"].map((id) => document.getElementById(id));
  const piece = (id, x, y, k, ky = k) => {
    const [sx, sy, w, h, px, py, pw, ph] = PIECES[id];
    g.drawImage(backdrop, sx, sy, w, h, x + px * k, y + py * ky, pw * k, ph * ky);
  };
  const LAYERS = ["fins-back", "booster", "fuel", "fins-front", "power", "life", "nav", "nose"];
  const UPPER = ["power", "life", "nav", "nose"];
  const frame = (id, k) => {
    const [sx, sy, w, h, dx, dy] = FRAMES[id];
    const s = k / UNIT;
    g.drawImage(rocket, sx, sy, w, h, dx * s, dy * s, w * s, h * s);
  };
  const ship = (layers, grade, k) => {
    for (const under of ["-under", ""]) for (const id of layers) frame(`${id}-${grade}${under}`, k);
  };
  const at = (x, y, turn, paint) => {
    g.save();
    g.translate(x, y);
    g.rotate(turn);
    paint();
    g.restore();
  };
  const glow = (x, y, r, color) => {
    const fade = g.createRadialGradient(x, y, 0, x, y, r);
    fade.addColorStop(0, `rgba(${color}, 0.7)`);
    fade.addColorStop(0.4, `rgba(${color}, 0.25)`);
    fade.addColorStop(1, `rgba(${color}, 0)`);
    g.fillStyle = fade;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = (bottom) => {
    g.fillStyle = "#fff4e0";
    for (let i = 0; i < 60; i++) {
      g.globalAlpha = 0.35 + rand() * 0.65;
      g.beginPath();
      g.arc(rand() * W, rand() * bottom, 1 + rand() * 2.2, 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
  };
  const space = () => {
    const sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#12060f");
    sky.addColorStop(1, "#2a0f2e");
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);
    stars(H);
  };
  const sunset = () => {
    const sky = g.createLinearGradient(0, 0, 0, H);
    for (const [stop, color] of [
      [0, "#2a0f2e"],
      [0.28, "#4a1442"],
      [0.46, "#7a1f4b"],
      [0.62, "#b8323f"],
      [0.76, "#e8572a"],
      [0.9, "#ff8a3d"],
    ])
      sky.addColorStop(stop, color);
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);
    stars(170);
    glow(900, 330, 330, "255, 150, 70");
    g.fillStyle = "#ffa552";
    g.beginPath();
    g.arc(900, 330, 150, 0, 7);
    g.fill();
    piece("cloud-2", 640, 90, 34);
    piece("cloud-1", 1120, 150, 40);
    piece("far", 600, H - 60, 54);
    g.fillStyle = "#7a2450";
    g.fillRect(0, H - 152, W, 152);
    piece("near", 600, H - 62, 54);
    g.fillStyle = "#34102f";
    g.fillRect(0, H - 110, W, 110);
    piece("ground", 600, H - 58, 54);
  };

  if (name === "accepted") {
    // the whole rocket, starship-grade, on its way up
    sunset();
    at(900, 480, 0, () => ship(LAYERS, 3, 49));
    for (const [id, x, y, k] of [
      ["puff-1", 800, 520, 46],
      ["puff-3", 1000, 520, 46],
      ["puff-2", 870, 540, 40],
      ["puff-2", 950, 545, 40],
    ])
      piece(id, x, y, k);
  } else if (name === "final") {
    // back in orbit for another look at the planet
    space();
    piece("moon", 700, 100, 52);
    glow(860, 620, 420, "255, 120, 50");
    piece("earth", 860, 410, 78);
    at(900, 640, 0.09, () => ship(UPPER, 2, 66));
  } else if (name === "bug") {
    // patched up with tape, among the rocks
    space();
    for (const [id, x, y, k, turn] of [
      ["chunk-1", 690, 110, 26, 0.4],
      ["chunk-3", 1120, 130, 34, 1],
      ["chunk-2", 1130, 430, 28, 2],
      ["chunk-4", 720, 440, 30, 0.2],
      ["chunk-1", 1010, 60, 14, 2],
      ["chunk-2", 620, 300, 12, 1],
    ])
      at(x, y, turn, () => piece(id, 0, 0, k));
    at(900, 280, 0.32, () => {
      g.translate(0, 415);
      ship(UPPER, 1, 66);
    });
  } else if (name === "idea") {
    // the rocket still to come, with the next part outlined in gold
    sunset();
    const [ghost, edge] = ["#2f1134", "#f2a58e"].map((color) => {
      const c = new OffscreenCanvas(W, H);
      const o = c.getContext("2d");
      const s = 49 / UNIT;
      for (const id of LAYERS) {
        const [sx, sy, w, h, dx, dy] = FRAMES[`${id}-2`];
        o.drawImage(rocket, sx, sy, w, h, 900 + dx * s, 500 + dy * s, w * s, h * s);
      }
      o.globalCompositeOperation = "source-in";
      o.fillStyle = color;
      o.fillRect(0, 0, W, H);
      return c;
    });
    for (let i = 0; i < 16; i++) g.drawImage(edge, Math.cos((i / 8) * Math.PI) * 3, Math.sin((i / 8) * Math.PI) * 3);
    g.drawImage(ghost, 0, 0);
    at(900, 500, 0, () => {
      ship(["booster", "fuel"], 2, 49);
      frame("life-ring", 49);
    });
  } else if (name === "later") {
    // still on the pad, held together with tape until the fix
    sunset();
    piece("tower", 900, 500, 49);
    piece("pad", 900, 500, 49);
    at(900, 495, 0, () => ship(LAYERS, 1, 46));
  } else if (name === "details") {
    // calling across the dark, with the light on the nose sending out rings
    space();
    piece("moon", 1090, 170, 150);
    at(860, 640, -0.2, () => {
      ship(UPPER, 2, 62);
      const nose = -8.6 * 62;
      glow(0, nose, 70, "255, 80, 60");
      for (const [r, a] of [
        [46, 0.95],
        [92, 0.6],
        [146, 0.3],
      ]) {
        g.strokeStyle = `rgba(255, 106, 85, ${a})`;
        g.lineWidth = 6;
        g.beginPath();
        g.arc(0, nose, r, 0, 7);
        g.stroke();
      }
    });
  } else if (name === "declined") {
    // flying past a planet it won't land on
    space();
    glow(1010, 300, 400, "255, 180, 90");
    piece("venus", 1010, 300, 128);
    at(690, 210, 1.15, () => {
      g.scale(0.34, 0.34);
      g.translate(0, 420);
      piece("flame-2", 0, -4 * 66 + 6, 44, 62);
      ship(UPPER, 2, 66);
    });
  } else if (name === "update") {
    // under way, with the stars rushing past
    space();
    for (let i = 0; i < 46; i++) {
      const [x, y, long] = [rand() * W, rand() * H, 26 + rand() * 90];
      g.globalAlpha = 0.25 + rand() * 0.6;
      g.fillStyle = rand() > 0.6 ? "#ffe9a8" : "#fff4e0";
      g.fillRect(x, y, 3, long);
    }
    g.globalAlpha = 1;
    at(900, 610, 0, () => {
      glow(0, -4 * 58 + 60, 150, "255, 130, 40");
      piece("flame-3", 0, -4 * 58 + 6, 42, 60);
      ship(UPPER, 3, 58);
    });
  } else {
    // a message that reached the new home
    space();
    glow(950, 290, 420, "110, 180, 255");
    piece("home", 950, 290, 132);
    at(700, 400, 0.95, () => {
      g.scale(0.36, 0.36);
      g.translate(0, 420);
      piece("flame-1", 0, -4 * 66 + 6, 44, 62);
      ship(UPPER, 3, 66);
    });
  }

  // a shade under the words, then the logo and the headline
  const shade = g.createLinearGradient(0, 0, 700, 0);
  shade.addColorStop(0, "rgba(18, 6, 15, 0.55)");
  shade.addColorStop(1, "rgba(18, 6, 15, 0)");
  g.fillStyle = shade;
  g.fillRect(0, 0, 700, H);
  await Promise.all(["40px 'Press Start 2P'", "800 92px 'Bricolage Grotesque'"].map((f) => document.fonts.load(f)));
  g.textBaseline = "alphabetic";
  g.font = "40px 'Press Start 2P'";
  g.fillStyle = "#9c221c";
  g.fillText("T-MINUS", 64, 112);
  g.fillStyle = "#fbbf24";
  g.fillText("T-MINUS", 60, 108);
  g.font = "800 92px 'Bricolage Grotesque'";
  g.letterSpacing = "-3px";
  g.fillStyle = "#fff4e0";
  lines.forEach((line, i) => g.fillText(line, 56, 300 + i * 94));
  return canvas.toDataURL("image/jpeg", 0.88);
}

export const HEADERS = {
  accepted: ["You were", "right."],
  final: ["We took", "another look."],
  bug: ["Bug", "squashed."],
  later: ["Bug", "spotted."],
  details: ["Come in,", "Earth?"],
  idea: ["On the", "launch list."],
  declined: ["Not this", "launch."],
  update: ["Mission", "update."],
  hello: ["Message", "received."],
};

export async function render(browser) {
  const page = await browser.newPage();
  await page.setContent(`<style>${fonts()}</style><canvas></canvas>
    <img id="backdrop" src="${data(`${root}lib/scene/backdrop.webp`, "image/webp")}">
    <img id="rocket" src="${data(`${root}lib/scene/rocket.webp`, "image/webp")}">`);
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  for (const [name, lines] of Object.entries(HEADERS)) {
    const url = await page.evaluate(draw, { name, lines, PIECES, FRAMES, UNIT });
    writeFileSync(`${root}public/email/${name}.jpg`, Buffer.from(url.split(",")[1], "base64"));
  }
}

if (process.argv[1] === new URL(import.meta.url).pathname && existsSync(`${root}out`)) {
  const { chromium } = await import("playwright");
  const browser = await chromium.launch();
  await render(browser);
  await browser.close();
}
