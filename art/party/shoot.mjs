// Renders the Stowaways to their sheet, and the power cell, its blast and the hearts to raw/*.png. See README.md.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const here = path.dirname(fileURLToPath(import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript" };
const server = http.createServer((req, res) => {
  const file = path.join(here, path.normalize(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(here) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));

const jobs = [];
for (let i = 0; i < 3; i++) jobs.push({ name: `cell-${i}`, kind: "cell", i, size: 640, half: 1.62 });
for (let f = 0; f < 20; f++) jobs.push({ name: `boom-${f}`, kind: "boom", t: (f + 0.3) / 20, size: 400, half: 3 });
for (const i of [0, 1]) jobs.push({ name: `heart-${i}`, kind: "heart", i, size: 256, half: 1.5 });

// software rendering, so every machine draws the same pictures
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage();
page.on("pageerror", (e) => console.error(e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/render.html`);
await page.waitForFunction("window.ready", null, { timeout: 20000 });
const sheet = await page.evaluate(() => window.stowaways(5, 384));
fs.writeFileSync(path.join(here, "../../components/party/stowaways.webp"), Buffer.from(sheet.split(",")[1], "base64"));
fs.mkdirSync(path.join(here, "raw"), { recursive: true });
for (const job of jobs) {
  const url = await page.evaluate((j) => window.render(j), job);
  fs.writeFileSync(path.join(here, "raw", `${job.name}.png`), Buffer.from(url.split(",")[1], "base64"));
}
await browser.close();
server.close();
