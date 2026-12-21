import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-sweet";

const themeSweet = defineDay({
  slug: "theme-sweet",
  theme: "Sweet Tooth",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a dessert that isn't cake or ice cream.",
      notes:
        "A sweet dish usually eaten as a dessert that isn't any kind of cake or ice cream: trifle, crumble, mousse, jelly, rice pudding, pavlova, tiramisu (counted as a dessert), creme brulee, apple pie, gulab jamun. Cakes and ice creams of any kind, including cheesecake and gelato, don't count.",
    },
    {
      kind: "trait",
      text: "Name a sweet that's sour.",
      notes:
        "A sweet (candy) that is usually sour or sour-coated: sour worms, sherbet, Warheads, Sour Patch Kids, lemon drops, sour cola bottles, Skittles Sour. Sweets that aren't sour don't count.",
    },
    {
      kind: "connection",
      text: "Name something with chocolate inside that isn't a chocolate bar.",
      notes:
        "A food that has chocolate in the middle or mixed through it, other than chocolate bars: chocolate chip cookies, pain au chocolat, chocolate fondant, filled doughnuts, choc-ices, Kinder eggs count as eggs not bars, chocolate croissants, Jaffa Cakes. Chocolate bars and plain chocolates don't count.",
    },
    {
      kind: "trait",
      text: "Name a dessert that's usually served hot.",
      notes:
        "A dessert usually served hot or warm: apple pie, crumble, sticky toffee pudding, chocolate fondant, gulab jamun, churros, bread and butter pudding, pancakes, Christmas pudding. Desserts usually served cold don't count.",
    },
    {
      kind: "connection",
      text: "Name something sweet that isn't made with sugar.",
      notes:
        "Something that tastes sweet without any added sugar: fruit, honey, maple syrup, dates, carrots, sweet potatoes, milk, sweeteners, stevia. Foods made with added table sugar (sweets, cakes, fizzy drinks) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you'd put on top of ice cream.",
      notes:
        "Something commonly put on top of ice cream: sprinkles, chocolate sauce, a wafer, nuts, whipped cream, a cherry, fudge sauce, fruit, a flake. Things usually eaten separately don't count.",
    },
    {
      kind: "two-way",
      text: "Name a sweet treat you'd find at a fair.",
      notes:
        "A sweet food commonly sold at funfairs, carnivals and festivals: candyfloss, toffee apples, doughnuts, churros, fudge, popcorn, rock, funnel cake, waffles. Savoury fair food (burgers, hot dogs) doesn't count.",
    },
  ],
});

export default themeSweet;
