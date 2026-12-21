import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-festive";

const themeFestive = defineDay({
  slug: "theme-festive",
  theme: "Festive Season",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something people hang up at Christmas that isn't a decoration for the tree.",
      notes:
        "Something people commonly hang up during the Christmas season anywhere other than on a Christmas tree: stockings, wreaths, mistletoe, paper chains, fairy lights round a window, cards on a string, banners. Baubles, tinsel on the tree, tree lights and tree-toppers count only when the player plainly means hanging them elsewhere; ornaments named as tree ornaments don't count.",
    },
    {
      kind: "trait",
      text: "Name a food eaten at a winter festival that isn't sweet.",
      notes:
        "A savoury food or dish traditionally eaten at Christmas, New Year, Hanukkah, Diwali, Lunar New Year or another winter festival somewhere in the world: roast turkey, ham, latkes, dumplings, tamales. Puddings, cakes, biscuits, sweets and other sweet foods don't count.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a Christmas stocking that isn't sweets or a toy.",
      notes:
        "Something people commonly put in a Christmas stocking that isn't sweets, chocolate or a toy: socks, an orange, a satsuma, nuts, coins, soap, a book, lip balm, batteries. Sweets, chocolate coins, candy canes and toys of any kind don't count.",
    },
    {
      kind: "connection",
      text: "Name something cold that isn't snow, ice or frozen food.",
      notes:
        "Something that is usually cold, other than snow, ice in any form, frost, icicles, glaciers and frozen food or ice cream: the Arctic, a fridge, a cold drink, metal in winter, a draught, the sea in winter, outer space. Snow, ice, frost, hail, icebergs, ice cream, ice lollies and other frozen food don't count.",
    },
    {
      kind: "connection",
      text: "Name something that's usually gold but isn't jewellery.",
      notes:
        "Something whose usual colour or material is gold or golden that isn't jewellery (rings, necklaces, earrings, crowns and the like don't count): gold medals, trophies, coins, goldfish, the Oscars statuette, honey, gold leaf, brass instruments.",
    },
    {
      kind: "two-way",
      text: "Name something red you'd see in winter.",
      notes:
        "Something red seen or used during winter, in towns, homes or nature: Santa's suit, holly berries, robins, poinsettias, red noses, a red hat or scarf, rosy cheeks, Christmas crackers. Things that only turn red in other seasons don't count.",
    },
    {
      kind: "two-way",
      text: "Name something with lights on it that isn't a building.",
      notes:
        "Something that has lights fitted to it or hung on it that isn't a building or part of one: Christmas trees, cars, planes, Christmas jumpers, bikes, fairground rides, boats, runways, phones with a torch. Houses, shops and other buildings don't count.",
    },
  ],
});

export default themeFestive;
