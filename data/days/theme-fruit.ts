import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-fruit";

const themeFruit = defineDay({
  slug: "theme-fruit",
  theme: "Fruit Bowl",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a fruit that isn't sweet.",
      notes:
        "A fruit, in the everyday or the botanical sense, that usually tastes sour, bitter or savoury rather than sweet: lemons, limes, cranberries, olives, avocados, tomatoes, grapefruit, chillies. Fruits that usually taste sweet don't count, but sour kinds and forms do (raw mango, green apple, amla, tamarind).",
    },
    {
      kind: "trait",
      text: "Name a fruit that grows in bunches.",
      notes:
        "A fruit that usually grows in bunches or clusters: grapes, bananas, cherries, dates, lychees, redcurrants, blueberries, tomatoes on the vine. Fruits that grow one by one (apples, melons, pineapples) don't count.",
    },
    {
      kind: "trait",
      text: "Name a fruit you peel before eating.",
      notes:
        "A fruit whose skin or rind is usually removed before eating: bananas, oranges, satsumas, pineapples, mangoes, kiwis, lychees, avocados, melons, pomegranates, papayas, coconuts.",
    },
    {
      kind: "trait",
      text: "Name a fruit that's usually red inside.",
      notes:
        "A fruit whose flesh, not just its skin, is usually red or deep pink: watermelons, strawberries, raspberries, cherries, pomegranate seeds, blood oranges, red dragon fruit, tomatoes, pink guava. Fruits red only outside (apples, red grapes) don't count.",
    },
    {
      kind: "trait",
      text: "Name a fruit that's usually dried before it's sold.",
      notes:
        "A fruit commonly sold dried, as well as or instead of fresh: raisins (grapes), dates, prunes (plums), apricots, figs, cranberries, goji berries, mango slices.",
    },
    {
      kind: "two-way",
      text: "Name a fruit with one big stone inside.",
      notes:
        "A fruit that usually has a single large stone or pit in the middle: peaches, plums, cherries, mangoes, avocados, apricots, olives, dates, lychees. Fruits with many seeds or no stone (apples, oranges, melons, bananas) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a fruit that's still green when it's ripe.",
      notes:
        "A fruit whose skin or flesh is usually green when ripe and ready to eat: limes, kiwis, green apples, green grapes, avocados, honeydew melons, many pears, gooseberries, feijoas, guavas, custard apples, sweet limes (mosambi), langra mangoes. Kinds that stay green when ripe count, even if most of that fruit don't.",
    },
  ],
});

export default themeFruit;
