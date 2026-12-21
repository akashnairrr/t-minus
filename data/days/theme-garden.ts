import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-garden";

const themeGarden = defineDay({
  slug: "theme-garden",
  theme: "In the Garden",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something that's usually green but isn't a plant.",
      notes:
        "Something whose usual colour is green that is not a plant or a part of one: frogs, emeralds, snooker tables, the Hulk. Animals, gems, objects and well-known characters whose usual colour is green count. Plants, leaves, grass, moss and green vegetables and fruit don't.",
    },
    {
      kind: "connection",
      text: "Name something you pick that doesn't grow.",
      notes:
        "Something people \"pick\" in an everyday sense that isn't a plant, fruit or anything that grows: a lock, a guitar, a team, a card, a fight, a seat, a lottery number, your nose. Flowers, fruit, crops, mushrooms and other things that grow don't count.",
    },
    {
      kind: "trait",
      text: "Name a flower that isn't red, pink or white.",
      notes:
        "A kind of flower whose best-known colour is not red, pink or white: sunflowers, daffodils, bluebells, lavender, marigolds, forget-me-nots. Flowers mostly known as red, pink or white (roses, poppies, carnations, lilies, daisies) don't count, even though they come in other colours.",
    },
    {
      kind: "trait",
      text: "Name a garden creature that isn't an insect or a bird.",
      notes:
        "An animal that lives in or often visits gardens and is neither an insect nor a bird: worms, snails, slugs, spiders, frogs, hedgehogs, squirrels, mice, foxes. Insects (ants, bees, beetles, butterflies) and birds of any kind don't count.",
    },
    {
      kind: "connection",
      text: "Name something with roots that isn't a plant.",
      notes:
        "Something that isn't a plant but has roots in an ordinary sense: teeth, hair, a word, a family, a number (square root), music genres, a problem, a person's home town. Trees, flowers, vegetables and anything else that grows from the ground don't count.",
    },
    {
      kind: "two-way",
      text: "Name a fruit or vegetable that grows underground.",
      notes:
        "A fruit or vegetable whose part we eat usually grows under the soil: roots, tubers, bulbs and the like, plus peanuts. Ones that grow above ground (tomatoes, beans, lettuce, apples) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a plant taller than a person that isn't a tree.",
      notes:
        "A plant that is not a tree but usually grows taller than an adult person: bamboo, sunflowers, sugar cane, maize, banana plants, giant cacti, climbing plants like ivy when grown up walls. Trees of any kind (including palms in everyday speech) don't count.",
    },
  ],
});

export default themeGarden;
