import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const manifest = JSON.parse(readFileSync("public/manifest.webmanifest", "utf8"));

/** Width, height and whether the file has transparency, from a PNG's header. */
function png(path: string) {
  const b = readFileSync(path);
  expect(b.toString("latin1", 1, 4)).toBe("PNG");
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), alpha: b[25] === 6 };
}

describe("site icons", () => {
  it("keeps the web app inside the site's folder, whatever that folder is called", () => {
    for (const root of ["https://akashnairrr.github.io/t-minus/", "http://localhost:3000/"]) {
      const from = `${root}manifest.webmanifest`;
      expect(new URL(manifest.start_url, from).href).toBe(root);
      expect(new URL(manifest.scope, from).href).toBe(root);
      for (const icon of manifest.icons) expect(new URL(icon.src, from).href).toBe(`${root}${icon.src}`);
    }
  });

  it("lists icons that exist at the size it says, and gives Android full squares to crop", () => {
    for (const { src, sizes, purpose } of manifest.icons) {
      const { width, height, alpha } = png(`public/${src}`);
      expect(`${width}x${height}`).toBe(sizes);
      expect(alpha).toBe(purpose !== "maskable");
    }
  });

  it("has browser tab icons and a full square for iPhones", () => {
    expect([1, 2, 3, 4].map((n) => png(`app/icon${n}.png`).width)).toEqual([16, 32, 48, 192]);
    expect(png("app/apple-icon.png")).toEqual({ width: 180, height: 180, alpha: false });
    expect(existsSync("app/icon.svg")).toBe(false);
  });
});
