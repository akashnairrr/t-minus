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
      text: "Name a bird you'd see in a city that isn't a pigeon.",
      notes:
        "A kind of bird commonly seen in towns and cities around the world, other than pigeons and doves of any kind: sparrows, crows, seagulls, starlings, magpies, blackbirds, robins, mynas. Pigeons and doves don't count.",
    },
    {
      kind: "trait",
      text: "Name a bird that's mostly one bright colour.",
      notes:
        "A bird whose feathers are mostly a single bright colour, red, yellow, blue, green, pink, orange or white: flamingos, canaries, cardinals, budgies, scarlet macaws, swans count as bright white. Birds mostly brown, grey, black or a mix of colours don't count.",
    },
    {
      kind: "trait",
      text: "Name a bird that eats other animals that isn't a bird of prey.",
      notes:
        "A bird that regularly eats other animals (fish, insects, worms, frogs, small mammals) but isn't a bird of prey (eagles, hawks, falcons, owls, vultures, kites and their kind don't count): herons, penguins, kingfishers, robins eating worms, pelicans, storks, gulls.",
    },
    {
      kind: "connection",
      text: "Name something a bird builds a nest from.",
      notes:
        "A material birds commonly use to build nests: twigs, grass, mud, feathers, moss, leaves, spider silk, saliva (swiftlets), hair, string. Whole objects that birds only nest in (a box, a tree) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a bird that lives near water but can't swim.",
      notes:
        "A bird that lives on coasts, rivers, lakes or marshes but doesn't swim as part of its life (it wades, dives briefly from the air, or perches): herons, kingfishers, storks, flamingos, sandpipers, egrets, ospreys. Ducks, geese, swans, penguins, cormorants and other birds that swim don't count.",
    },
    {
      kind: "two-way",
      text: "Name a bird that's bigger than a chicken and can fly.",
      notes:
        "A kind of bird that is usually bigger than a farm chicken and can fly: eagles, swans, geese, herons, pelicans, albatrosses, vultures, storks, cranes, peacocks. Flightless birds and birds smaller than a chicken don't count.",
    },
  ],
});

export default themeBirds;
