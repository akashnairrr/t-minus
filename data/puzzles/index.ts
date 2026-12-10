import type { Category } from "./build";
import { animals } from "./animals";
import { birds } from "./birds";
import { breads } from "./breads";
import { capitals } from "./capitals";
import { carBrands } from "./car-brands";
import { cheeses } from "./cheeses";
import { clothing } from "./clothing";
import { countries } from "./countries";
import { currencies } from "./currencies";
import { desserts } from "./desserts";
import { dinosaurs } from "./dinosaurs";
import { dogBreeds } from "./dog-breeds";
import { drinks } from "./drinks";
import { elements } from "./elements";
import { flowers } from "./flowers";
import { fruits } from "./fruits";
import { games } from "./games";
import { greekMyths } from "./greek-myths";
import { herbsSpices } from "./herbs-spices";
import { humanBody } from "./human-body";
import { india } from "./india";
import { insects } from "./insects";
import { instruments } from "./instruments";
import { islands } from "./islands";
import { languages } from "./languages";
import { mountains } from "./mountains";
import { pastaNoodles } from "./pasta-noodles";
import { programmingLanguages } from "./programming-languages";
import { riversLakes } from "./rivers-lakes";
import { rocksGems } from "./rocks-gems";
import { seaCreatures } from "./sea-creatures";
import { shapes } from "./shapes";
import { space } from "./space";
import { sports } from "./sports";
import { trees } from "./trees";
import { units } from "./units";
import { usStates } from "./us-states";
import { vegetables } from "./vegetables";
import { vehicles } from "./vehicles";
import { weather } from "./weather";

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
  birds,
  dinosaurs,
  cheeses,
  drinks,
  pastaNoodles,
  trees,
  flowers,
  weather,
  shapes,
  seaCreatures,
  insects,
  india,
  riversLakes,
  mountains,
  islands,
  units,
  clothing,
  vehicles,
  games,
  desserts,
  breads,
];

/** Every prompt set from every category. */
export const ALL_SETS = CATEGORIES.flatMap((c) => c.sets);
