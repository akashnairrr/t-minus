import type { Puzzle } from "@/lib/validation/types";
import { animals } from "./animals";
import { countries } from "./countries";

/** Daily rotation. Puzzle #1 is the launch day; days cycle through this list. */
export const PUZZLES: Puzzle[] = [animals, countries];
