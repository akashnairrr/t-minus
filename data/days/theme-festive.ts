import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-festive";

const themeFestive = defineDay({
  slug: "theme-festive",
  theme: "Festive Season",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a Christmas decoration.",
      notes:
        "A decoration put up at Christmas: baubles, tinsel, fairy lights, a star or angel for the tree, the tree itself, wreaths, stockings, mistletoe, paper chains, a nativity scene, candles, snow globes.",
    },
    {
      kind: "trait",
      text: "Name a food eaten at a winter festival that isn't sweet.",
      notes:
        "A savoury food or dish traditionally eaten at Christmas, New Year, Hanukkah, Diwali, Lunar New Year or another winter festival somewhere in the world: roast turkey, ham, latkes, dumplings, tamales. Puddings, cakes, biscuits, sweets and other sweet foods don't count.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a Christmas stocking.",
      notes:
        "Something commonly put in a Christmas stocking: sweets, chocolate coins, a candy cane, small toys, socks, an orange, nuts, coins, soap, a book, lip balm.",
    },
    {
      kind: "connection",
      text: "Name something people wear to keep warm in winter.",
      notes:
        "Something people wear to keep warm in cold weather: coats, scarves, gloves, hats, boots, jumpers, thermals, mittens, earmuffs, fleeces, woolly socks, balaclavas.",
    },
    {
      kind: "connection",
      text: "Name something that's usually gold or golden.",
      notes:
        "Something whose usual colour or material is gold or golden: gold medals, trophies, coins, goldfish, rings, crowns, the Oscar statuette, honey, gold bars, trumpets, the sun in drawings.",
    },
    {
      kind: "two-way",
      text: "Name something red you'd see in winter.",
      notes:
        "Something red seen or used during winter, in towns, homes or nature: Santa's suit, holly berries, robins, poinsettias, red noses, a red hat or scarf, rosy cheeks, Christmas crackers. Things that only turn red in other seasons don't count.",
    },
    {
      kind: "two-way",
      text: "Name something that has lights on it at Christmas.",
      notes:
        "Something that commonly has lights on it during the Christmas season: Christmas trees, houses, shop windows, streets, cars, wreaths, reindeer figures, Christmas jumpers, fences, bushes, boats in harbour parades.",
    },
  ],
});

export default themeFestive;
