import type { Category } from "./build";
import { animals } from "./animals";
import { capitals } from "./capitals";
import { carBrands } from "./car-brands";
import { countries } from "./countries";
import { currencies } from "./currencies";
import { dogBreeds } from "./dog-breeds";
import { elements } from "./elements";
import { fruits } from "./fruits";
import { greekMyths } from "./greek-myths";
import { herbsSpices } from "./herbs-spices";
import { humanBody } from "./human-body";
import { instruments } from "./instruments";
import { languages } from "./languages";
import { programmingLanguages } from "./programming-languages";
import { rocksGems } from "./rocks-gems";
import { space } from "./space";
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
  humanBody,
  carBrands,
  languages,
  currencies,
  programmingLanguages,
  greekMyths,
  herbsSpices,
  space,
  rocksGems,
];

/** Every prompt set from every category. */
export const ALL_SETS = CATEGORIES.flatMap((c) => c.sets);
