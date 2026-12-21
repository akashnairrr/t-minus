import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-birds";

const themeBirds = defineDay({
  slug: "theme-birds",
  theme: "Birdwatching",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a bird that can't fly.",
      notes:
        "A kind of bird that can't fly as an adult: penguins, ostriches, emus, kiwis, dodos, cassowaries, rheas, kakapos. Birds that fly only badly (chickens, turkeys, peacocks) don't count.",
    },
    {
      kind: "trait",
      text: "Name a bird you'd see in a city.",
      notes:
        "A kind of bird commonly seen in towns and cities: pigeons, sparrows, crows, seagulls, starlings, magpies, blackbirds, robins, mynas, ducks, parakeets.",
    },
    {
      kind: "trait",
      text: "Name a bird that's mostly one bright colour.",
      notes:
        "A bird whose feathers are mostly a single bright colour, red, yellow, blue, green, pink, orange or white: flamingos, canaries, cardinals, budgies, scarlet macaws, swans count as bright white. Birds mostly brown, grey, black or a mix of colours don't count.",
    },
    {
      kind: "trait",
      text: "Name a bird that eats fish.",
      notes:
        "A bird that regularly catches or eats fish: herons, kingfishers, pelicans, penguins, puffins, ospreys, gulls, cormorants, gannets, sea eagles, storks, terns, albatrosses.",
    },
    {
      kind: "connection",
      text: "Name something a bird builds a nest from.",
      notes:
        "A material birds commonly use to build nests: twigs, grass, mud, feathers, moss, leaves, spider silk, saliva (swiftlets), hair, string. Whole objects that birds only nest in (a box, a tree) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a bird that lives near water.",
      notes:
        "A bird that lives on or by the sea, rivers, lakes or marshes: ducks, swans, geese, gulls, herons, penguins, kingfishers, flamingos, pelicans, storks, sandpipers, coots, moorhens.",
    },
    {
      kind: "two-way",
      text: "Name a bird that's bigger than a chicken.",
      notes:
        "A kind of bird that is usually larger than a chicken, flying or not: eagles, swans, geese, herons, ostriches, emus, peacocks, vultures, storks, pelicans, albatrosses, turkeys, condors.",
    },
  ],
});

export default themeBirds;
