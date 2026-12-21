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
      text: "Name a fish you'd eat that isn't salmon or tuna.",
      notes:
        "A kind of fish commonly eaten somewhere in the world, other than salmon and tuna of any kind: cod, haddock, sardines, mackerel, trout, tilapia, catfish, anchovies. Shellfish (prawns, crabs, mussels) aren't fish, so they don't count.",
    },
    {
      kind: "connection",
      text: "Name something you'd find on a beach that isn't sand or shells.",
      notes:
        "Something commonly found on a beach, natural or left by people, other than sand and seashells: pebbles, seaweed, driftwood, rock pools, crabs, deckchairs, sandcastles, towels, umbrellas, litter. Sand and shells of any kind don't count.",
    },
    {
      kind: "connection",
      text: "Name something salty that isn't the sea or a snack.",
      notes:
        "Something that tastes salty or contains a lot of salt, other than the sea or seawater and other than snacks like crisps, pretzels, popcorn and salted nuts: soy sauce, bacon, olives, cheese, tears, sweat, anchovies, pickles. Seawater, the ocean and snack foods don't count.",
    },
    {
      kind: "connection",
      text: "Name something blue in the sea that isn't water.",
      notes:
        "Something found in or on the sea whose usual colour is blue, other than the water itself: blue whales, blue tang fish, Portuguese man o' war, blue-ringed octopus, lobster in some kinds, boats painted blue, buoys. The sea, waves and water don't count.",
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
