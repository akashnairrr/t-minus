import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-drinks";

const themeDrinks = defineDay({
  slug: "theme-drinks",
  theme: "Thirsty",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a hot drink that isn't tea.",
      notes:
        "A drink usually served hot that isn't any kind of tea (black, green, herbal or chai): coffee, hot chocolate, cocoa, lattes, cappuccinos, mulled wine, hot toddies, hot milk, Bovril, malted milk.",
    },
    {
      kind: "trait",
      text: "Name a drink made from fruit.",
      notes:
        "A drink made mainly from fruit or fruit juice: orange juice, apple juice, lemonade, smoothies, cider, wine, cranberry juice, mango lassi, limeade, pineapple juice, coconut water.",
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
      text: "Name something people add to a drink.",
      notes:
        "Something commonly added to a drink: sugar, milk, ice, lemon, honey, cream, mint, syrup, cinnamon, a slice of lime, a straw, salt on the rim, sweetener.",
    },
    {
      kind: "two-way",
      text: "Name a drink that's red or pink.",
      notes:
        "A drink whose usual colour is red or pink: red wine, rose, cranberry juice, cherryade, Ribena, strawberry milkshake, tomato juice, Campari, pink lemonade, Bloody Mary. Drinks of other colours don't count.",
    },
    {
      kind: "two-way",
      text: "Name a fizzy drink.",
      notes:
        "A drink that is usually fizzy: cola, lemonade, soda water, ginger beer, tonic, cream soda, kombucha, champagne, beer, prosecco, sparkling water.",
    },
  ],
});

export default themeDrinks;
