/** Attribute on <html> while the focus outline stays hidden (see app/theme.ts). */
export const QUIET = "data-quiet-focus";

/** Keys that move focus around. Arrows in a text box only move its cursor. */
export function movesFocus(key: string, inTextBox: boolean): boolean {
  return key === "Tab" || (!inTextBox && key.startsWith("Arrow"));
}

/**
 * Shows the focus outline only to players who move around with the keyboard. Each card focuses its main button by
 * itself, and browsers outline that whenever the last thing used was a key, such as when typing an answer.
 */
export function watchFocusRing(): () => void {
  const root = document.documentElement;
  const hide = () => root.setAttribute(QUIET, "");
  const onKey = (e: KeyboardEvent) => {
    const inTextBox =
      e.target instanceof Element && e.target.matches("textarea, input:not([type=radio], [type=range])");
    if (movesFocus(e.key, inTextBox)) root.removeAttribute(QUIET);
  };
  hide();
  window.addEventListener("keydown", onKey, true);
  window.addEventListener("pointerdown", hide, true);
  return () => {
    window.removeEventListener("keydown", onKey, true);
    window.removeEventListener("pointerdown", hide, true);
  };
}
