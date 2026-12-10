import type { Category } from "./build";
import { animals } from "./animals";
import { capitals } from "./capitals";
import { countries } from "./countries";
import { dogBreeds } from "./dog-breeds";
import { elements } from "./elements";
import { fruits } from "./fruits";
import { instruments } from "./instruments";
import { sports } from "./sports";
import { usStates } from "./us-states";
import { vegetables } from "./vegetables";

/** Every category. Add new ones here, then run `pnpm schedule` to give their sets days. */
export const CATEGORIES: Category[] = [
  animals,
  countries,
  elements,
  fruits,
  usStates,
  dogBreeds,
  vegetables,
  instruments,
  sports,
  capitals,
];

/** Every prompt set from every category. */
export const ALL_SETS = CATEGORIES.flatMap((c) => c.sets);
