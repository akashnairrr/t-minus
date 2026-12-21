import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-garden";

const themeGarden = defineDay({
  slug: "theme-garden",
  theme: "In the Garden",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name an animal that's usually green.",
      notes:
        "An animal whose usual colour is green: frogs, lizards, grasshoppers, caterpillars, parrots, praying mantises, tree snakes, green turtles, iguanas, chameleons.",
    },
    {
      kind: "trait",
      text: "Name a fruit you can pick from a bush or a plant, not a tree.",
      notes:
        "A fruit that grows on a bush, cane, vine or low plant rather than a tree: strawberries, raspberries, blueberries, blackberries, gooseberries, grapes, tomatoes, melons, currants, cranberries.",
    },
    {
      kind: "trait",
      text: "Name a flower that isn't red.",
      notes:
        "A kind of flower whose best-known colour isn't red: sunflowers, daffodils, daisies, lilies, bluebells, lavender, orchids. Flowers that come in many colours, like roses and tulips, count. Flowers best known as red, like poppies, don't.",
    },
    {
      kind: "trait",
      text: "Name a garden creature that isn't an insect.",
      notes:
        "An animal that lives in or often visits gardens and isn't an insect: worms, snails, slugs, spiders, frogs, hedgehogs, squirrels, birds, mice, foxes. Ants, bees, beetles, butterflies and other insects don't count.",
    },
    {
      kind: "trait",
      text: "Name a tool you'd keep in a garden shed.",
      notes:
        "A tool or piece of equipment commonly kept in a garden shed: spades, rakes, lawnmowers, hoes, forks, trowels, shears, watering cans, wheelbarrows, hoses, secateurs, strimmers.",
    },
    {
      kind: "two-way",
      text: "Name a fruit or vegetable that grows underground.",
      notes:
        "A fruit or vegetable whose part we eat usually grows under the soil: roots, tubers, bulbs and the like, plus peanuts. Ones that grow above ground (tomatoes, beans, lettuce, apples) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a plant that grows taller than a person.",
      notes:
        "A plant that usually grows taller than an adult: trees of any kind, bamboo, sunflowers, sugar cane, maize, banana plants, giant cacti, hollyhocks.",
    },
  ],
});

export default themeGarden;
