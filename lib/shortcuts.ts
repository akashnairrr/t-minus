// Single-key shortcuts for the top bar's buttons. Listed in the help dialog and the FAQ.

export type ShortcutAction = "help" | "stats" | "sfx" | "music";

export const SHORTCUTS: { keys: string[]; action: ShortcutAction; label: string }[] = [
  { keys: ["?", "h"], action: "help", label: "How to play" },
  { keys: ["l"], action: "stats", label: "Flight log (stats)" },
  { keys: ["s"], action: "sfx", label: "Sound effects on or off" },
  { keys: ["m"], action: "music", label: "Music on or off" },
];

/** Keys that work everywhere, for the help dialog. */
export const STANDARD_KEYS: [string, string][] = [
  ["Tab / Shift+Tab", "Move between buttons"],
  ["Enter or Space", "Press the highlighted button"],
  ["Enter", "Send your answer"],
  ["Tab, then Enter", "Use the “Did you mean …?” suggestion (it sits after Send)"],
  ["Esc", "Close a window"],
];

/** The shortcut for one key name, if any. */
export function shortcutForKey(key: string): ShortcutAction | null {
  const k = key.toLowerCase();
  return SHORTCUTS.find((s) => s.keys.includes(k))?.action ?? null;
}

interface KeyEventLike {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  target: unknown;
}

const TYPING_ROLES = new Set(["combobox", "listbox", "option", "menuitem", "textbox"]);

/** True when keys pressed in this element are typing or menu navigation, not shortcuts. */
export function isTypingTarget(el: unknown): boolean {
  if (!el || typeof el !== "object") return false;
  const e = el as { tagName?: string; isContentEditable?: boolean; getAttribute?: (n: string) => string | null };
  if (e.tagName && ["INPUT", "TEXTAREA", "SELECT"].includes(e.tagName)) return true;
  if (e.isContentEditable) return true;
  return TYPING_ROLES.has(e.getAttribute?.("role") ?? "");
}

/**
 * The shortcut a key press triggers, or null when it should be left alone.
 * `timed`: a prompt is counting down or being answered. No shortcuts then: players type their answer
 * before the box appears, and those letters must not mute the game or open a window.
 */
export function shortcutFor(e: KeyEventLike, timed = false): ShortcutAction | null {
  if (timed || e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return null;
  return shortcutForKey(e.key);
}
