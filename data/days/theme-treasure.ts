import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-treasure";

const themeTreasure = defineDay({
  slug: "theme-treasure",
  theme: "Treasure Hunt",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a gemstone.",
      notes:
        "A stone valued as a gem: diamonds, rubies, emeralds, sapphires, amethysts, opals, pearls, topaz, jade, garnets, turquoise, aquamarine.",
    },
    {
      kind: "connection",
      text: "Name something a pirate might have.",
      notes:
        "Something pirates are commonly pictured with: a ship, a parrot, an eye patch, a treasure map, a hook, a wooden leg, a hat, a flag, swords, cannons, pistols, rum, gold.",
    },
    {
      kind: "connection",
      text: "Name something you'd find buried underground that isn't treasure.",
      notes:
        "Something often found buried in the ground that isn't treasure (gold, coins, jewels and treasure chests don't count): fossils, bones, roots, worms, pipes, cables, coal, potatoes, rocks, oil, time capsules, seeds.",
    },
    {
      kind: "connection",
      text: "Name something made of gold that isn't jewellery.",
      notes:
        "Something often made of gold, or covered in gold, that isn't jewellery (rings, necklaces, earrings don't count): coins, gold bars, trophies, medals, crowns, gold teeth, watches, statues, temple domes, picture frames.",
    },
    {
      kind: "trait",
      text: "Name a rock or mineral.",
      notes:
        "A kind of rock or mineral: granite, marble, chalk, slate, quartz, coal, limestone, sandstone, salt, diamond, flint, obsidian, basalt.",
    },
    {
      kind: "two-way",
      text: "Name something that's shiny.",
      notes:
        "Something that usually looks shiny or glossy: mirrors, polished metal, diamonds, glitter, glass, cat's eyes in a road, a bald head, foil, silver, gold, sequins, wet roads, ice.",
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
