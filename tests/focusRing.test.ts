import { describe, expect, it } from "vitest";
import { movesFocus } from "@/lib/focusRing";

describe("the focus outline", () => {
  it("shows for keys that move focus, never for typing an answer", () => {
    expect(movesFocus("Tab", false)).toBe(true);
    expect(movesFocus("Tab", true)).toBe(true);
    expect(movesFocus("ArrowDown", false)).toBe(true);
    for (const key of ["a", "Enter", " ", "Backspace", "ArrowLeft"]) expect(movesFocus(key, true)).toBe(false);
    expect(movesFocus("Enter", false)).toBe(false);
  });
});
