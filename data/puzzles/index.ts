import type { Category } from "./build";
import { animals } from "./animals";
import { countries } from "./countries";

/** Every category. Add new ones here, then run `pnpm schedule` to give their sets days. */
export const CATEGORIES: Category[] = [animals, countries];

/** Every prompt set from every category. */
export const ALL_SETS = CATEGORIES.flatMap((c) => c.sets);
