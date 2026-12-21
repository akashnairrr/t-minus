// How a part lands on the rocket. The better its grade, the more the moment stops for it: a duct-taped part rattles
// into place, a flight-ready one locks with a jolt, and for a starship-grade one the world goes dark and holds its breath.
import type { Grade } from "./rocket";

const CONTACT: Record<Grade, number> = { 1: 0.2, 2: 0.34, 3: 1.3 };
/** How long everything freezes as the part hits, in seconds. */
export const FREEZE: Record<Grade, number> = { 1: 0, 2: 0.06, 3: 0.13 };

/** Seconds from an accepted answer until its part hits the rocket. With reduced motion it's simply there. */
export function contactTime(grade: Grade, calm: boolean): number {
  return calm ? 0 : CONTACT[grade];
}
