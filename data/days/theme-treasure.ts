import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-treasure";

const themeTreasure = defineDay({
  slug: "theme-treasure",
  theme: "Treasure Hunt",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a gemstone that isn't red or green.",
      notes:
        "A gemstone or precious stone whose best-known colour isn't red or green: diamonds, sapphires, amethysts, topaz, opals, pearls (counted as gems), turquoise, lapis lazuli, aquamarine, citrine. Rubies, emeralds, jade, garnets and other mainly red or green stones don't count.",
    },
    {
      kind: "connection",
      text: "Name something a pirate might have that isn't a weapon.",
      notes:
        "Something pirates are known for having, in stories or history, that isn't a weapon (swords, cutlasses, pistols and cannons don't count): a parrot, an eyepatch, a treasure map, a wooden leg, a hook for a hand, a ship, a hat, gold, a flag, rum, a telescope.",
    },
    {
      kind: "connection",
      text: "Name something you'd find buried underground that isn't treasure.",
      notes:
        "Something often found buried in the ground that isn't treasure (gold, coins, jewels and treasure chests don't count): fossils, bones, roots, worms, pipes, cables, coal, potatoes, rocks, oil, time capsules, seeds.",
    },
    {
      kind: "connection",
      text: "Name something made of gold that isn't money or jewellery.",
      notes:
        "Something often made of gold, or covered in gold, that isn't money (coins, gold bars) or jewellery (rings, necklaces, earrings): trophies, medals, crowns, teeth (gold teeth), watches, statues, temple domes, picture frames, records awarded to musicians.",
    },
    {
      kind: "trait",
      text: "Name a rock or mineral that isn't a gemstone.",
      notes:
        "A rock or mineral that isn't usually counted as a gemstone: granite, marble, chalk, slate, sandstone, limestone, coal, salt, flint, basalt, pumice, clay, talc, iron ore. Quartz counts, even though it's sometimes cut as a gem.",
    },
    {
      kind: "two-way",
      text: "Name something that shines but doesn't give off light.",
      notes:
        "Something that shines or looks shiny only by reflecting light, without making any light of its own: mirrors, polished metal, diamonds, glitter, wet roads, glass, cat's eyes in a road, a bald head, foil, silver, sequins. Things that make their own light (the Sun, bulbs, screens, fireflies) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something people collect.",
      notes:
        "Something people commonly collect as a hobby: stamps, coins, cards, shells, stickers, comics, records, autographs, figurines, postcards, keyrings, fridge magnets, rocks, bottle caps. Things nobody really collects don't count.",
    },
  ],
});

export default themeTreasure;
