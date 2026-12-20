import { describe, expect, it } from "vitest";
import { SHORTCUTS, isTypingTarget, shortcutFor } from "@/lib/shortcuts";
import { siteUrl } from "@/lib/site";

const el = (tagName: string, role?: string) => ({
  tagName,
  getAttribute: (n: string) => (n === "role" ? (role ?? null) : null),
});
const press = (
  key: string,
  target: unknown = el("BODY"),
  mods: Partial<Record<"ctrlKey" | "metaKey" | "altKey", boolean>> = {},
) => shortcutFor({ key, target, ctrlKey: false, metaKey: false, altKey: false, ...mods });

describe("keyboard shortcuts", () => {
  it("maps each documented key to its action, either case", () => {
    expect(press("?")).toBe("help");
    expect(press("h")).toBe("help");
    expect(press("L")).toBe("stats");
    expect(press("s")).toBe("sfx");
    expect(press("M")).toBe("music");
    expect(press("x")).toBeNull();
    expect(press("Enter")).toBeNull();
  });

  it("never fires while typing an answer or using a menu", () => {
    expect(press("m", el("INPUT"))).toBeNull();
    expect(press("m", el("TEXTAREA"))).toBeNull();
    expect(press("m", el("DIV", "combobox"))).toBeNull();
    expect(press("m", el("LI", "option"))).toBeNull();
    expect(press("m", { tagName: "DIV", isContentEditable: true })).toBeNull();
    expect(press("m", el("BUTTON"))).toBe("music");
  });

  it("never fires during a prompt, when players type ahead of the answer box", () => {
    for (const key of ["s", "m", "l", "h", "?"]) {
      expect(shortcutFor({ key, target: el("BODY"), ctrlKey: false, metaKey: false, altKey: false }, true)).toBeNull();
    }
  });

  it("leaves browser shortcuts alone", () => {
    expect(press("l", el("BODY"), { ctrlKey: true })).toBeNull();
    expect(press("s", el("BODY"), { metaKey: true })).toBeNull();
    expect(press("m", el("BODY"), { altKey: true })).toBeNull();
  });

  it("gives every key to one action only", () => {
    const keys = SHORTCUTS.flatMap((s) => s.keys);
    expect(new Set(keys).size).toBe(keys.length);
    expect(isTypingTarget(null)).toBe(false);
  });
});

describe("siteUrl", () => {
  it("adds the GitHub Pages base path and drops a trailing slash", () => {
    expect(siteUrl({ NEXT_PUBLIC_BASE_PATH: "/t-minus" })).toBe("https://akashnairrr.github.io/t-minus");
    expect(siteUrl({})).toBe("https://akashnairrr.github.io");
    expect(siteUrl({ NEXT_PUBLIC_SITE_URL: "https://t-minus.example/" })).toBe("https://t-minus.example");
  });
});
