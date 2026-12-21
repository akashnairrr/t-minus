import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-drinks";

const themeDrinks = defineDay({
  slug: "theme-drinks",
  theme: "Thirsty",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a hot drink that isn't tea or coffee.",
      notes:
        "A drink usually served hot that isn't any kind of tea or coffee (green tea, chai, espresso, latte and the like don't count): hot chocolate, mulled wine, hot toddy, warm milk, Horlicks, Ovaltine, mulled cider, Bovril, hot lemon and honey, golden milk, sahlab. Soups don't count.",
    },
    {
      kind: "trait",
      text: "Name a drink that's made from a fruit that isn't an orange or an apple.",
      notes:
        "A drink made mainly from a fruit other than oranges and apples: wine (grapes), lemonade (lemons), pineapple juice, cranberry juice, coconut water, smoothies named for a fruit, mango lassi, perry (pears), cider made from pears. Orange juice, apple juice and apple cider don't count.",
    },
    {
      kind: "trait",
      text: "Name a drink that's usually white.",
      notes:
        "A drink whose usual colour is white or milky: milk, horchata, lassi, coconut milk, eggnog, White Russian, pina colada, soy milk, almond milk, kefir, ayran. Clear drinks and coloured ones don't count.",
    },
    {
      kind: "trait",
      text: "Name a drink you'd have at breakfast.",
      notes:
        "A drink commonly had with or for breakfast somewhere in the world: coffee, tea, orange juice, milk, smoothies, hot chocolate, chai, kefir. Drinks mostly had at other times (beer, wine, cocktails) don't count.",
    },
    {
      kind: "connection",
      text: "Name something people put in a drink that isn't sugar or milk.",
      notes:
        "Something commonly added to a drink, other than sugar and milk: ice, lemon, lime, mint, honey, cream, a straw, an umbrella, salt, syrup, sweetener, whisky in coffee. Sugar and milk of any kind don't count.",
    },
    {
      kind: "two-way",
      text: "Name a drink that's red or pink.",
      notes:
        "A drink whose usual colour is red or pink: red wine, rose, cranberry juice, cherryade, Ribena, strawberry milkshake, tomato juice, Campari, pink lemonade, Bloody Mary. Drinks of other colours don't count.",
    },
    {
      kind: "two-way",
      text: "Name a drink that's fizzy and has no alcohol.",
      notes:
        "A drink that is usually fizzy and has no alcohol: cola, lemonade, sparkling water, ginger ale, root beer, tonic water, energy drinks, Irn-Bru. Alcoholic fizzy drinks (beer, champagne, prosecco, cider) and still drinks don't count.",
    },
  ],
});

export default themeDrinks;
