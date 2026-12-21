import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-sea";

const themeSea = defineDay({
  slug: "theme-sea",
  theme: "Under the Sea",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a sea creature that isn't a fish.",
      notes:
        "An animal that lives in the sea and isn't a fish (sharks and rays are fish, so they don't count): whales, dolphins, octopuses, crabs, jellyfish, starfish, seals, sea turtles, lobsters, coral. Fish of every kind don't count.",
    },
    {
      kind: "trait",
      text: "Name a fish people eat.",
      notes:
        "A kind of fish commonly eaten somewhere in the world: salmon, tuna, cod, haddock, sardines, mackerel, trout, tilapia, catfish, anchovies, sea bass, herring. Shellfish aren't fish, so they don't count.",
    },
    {
      kind: "connection",
      text: "Name something you'd find on a beach.",
      notes:
        "Something commonly found on a beach, natural or left by people: sand, shells, pebbles, seaweed, driftwood, rock pools, crabs, deckchairs, sandcastles, towels, umbrellas, litter.",
    },
    {
      kind: "trait",
      text: "Name a food that tastes salty.",
      notes:
        "A food that usually tastes salty: crisps, bacon, soy sauce, olives, cheese, anchovies, pickles, ham, pretzels, popcorn, salted nuts, chips, stock cubes, gravy.",
    },
    {
      kind: "trait",
      text: "Name a sea animal that's blue.",
      notes:
        "A sea animal whose usual colour is mostly blue: blue whales, blue tangs, blue sharks, blue-ringed octopuses, Portuguese man o' war, blue crabs, blue lobsters, blue starfish, blue marlins, bluefin tuna, parrotfish.",
    },
    {
      kind: "two-way",
      text: "Name a sea animal with more than four legs or arms.",
      notes:
        "A sea animal with more than four legs, arms or tentacles: octopuses, squid, crabs, lobsters, starfish (five arms), jellyfish, prawns, sea spiders. Animals with no limbs (fish, whales, seals, sea turtles) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a sea animal that's small enough to hold in your hand.",
      notes:
        "A sea animal that, fully grown, is usually small enough to hold in one hand: shrimps, starfish, seahorses, crabs of small kinds, clownfish, sea urchins, sardines, clams. Animals usually too big to hold (sharks, dolphins, octopuses of large kinds, seals) don't count.",
    },
  ],
});

export default themeSea;
