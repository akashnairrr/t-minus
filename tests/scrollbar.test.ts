import { describe, expect, it } from "vitest";
import { thumbPlace } from "@/lib/scrollbar";

describe("where the scrollbar's thumb goes", () => {
  it("matches how much is in view and how far it's scrolled", () => {
    expect(thumbPlace(500, 1000, 0, 480)).toEqual({ length: 240, offset: 0 });
    expect(thumbPlace(500, 1000, 250, 480)).toEqual({ length: 240, offset: 120 });
    expect(thumbPlace(500, 1000, 500, 480)).toEqual({ length: 240, offset: 240 });
  });

  it("stays long enough to grab, and inside its track", () => {
    expect(thumbPlace(500, 100_000, 99_500, 480)).toEqual({ length: 36, offset: 444 });
    // a rubber-band scroll goes past both ends
    expect(thumbPlace(500, 1000, -80, 480).offset).toBe(0);
    expect(thumbPlace(500, 1000, 580, 480).offset).toBe(240);
    // a box smaller than the shortest thumb
    expect(thumbPlace(28, 100, 72, 20)).toEqual({ length: 20, offset: 0 });
  });
});
