import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-kitchen";

const themeKitchen = defineDay({
  slug: "theme-kitchen",
  theme: "In the Kitchen",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a red food that isn't a fruit or a vegetable.",
      notes:
        "A food or dish whose usual colour is red and that is not a fruit or a vegetable in the everyday sense: ketchup, salami, red curry, jelly, cherry sweets, red velvet cake, chorizo, raw beef. Fruit and vegetables (strawberries, tomatoes, peppers, beetroot) don't count.",
    },
    {
      kind: "trait",
      text: "Name a food that's often sold already sliced.",
      notes:
        "A food that shops commonly sell in slices: bread, ham, cheese, salami, bacon, smoked salmon, pineapple rings. Foods sliced only at home (a whole cucumber, a cake you cut) don't count.",
    },
    {
      kind: "trait",
      text: "Name a crunchy food that isn't fried or baked.",
      notes:
        "A food that is usually crunchy as eaten and wasn't made crunchy by frying or baking: raw vegetables, apples, nuts, ice, popcorn (popped, not fried), pickles, some cereals. Crisps, chips, crackers, toast, biscuits and other fried or baked foods don't count.",
    },
    {
      kind: "connection",
      text: "Name something that comes in a jar that you'd never eat.",
      notes:
        "Something commonly sold or kept in a jar that isn't food or drink: face cream, paint, coins, candles, nails and screws, glue, buttons, petroleum jelly. Anything people eat or drink (jam, honey, pickles, sauces) doesn't count, even as a joke.",
    },
    {
      kind: "trait",
      text: "Name a herb or spice that isn't green.",
      notes:
        "A herb or spice whose usual form in cooking isn't green: cinnamon, pepper, paprika, turmeric, nutmeg, cloves, saffron, chilli powder. Green herbs and spices (basil, parsley, mint, coriander leaves, dill) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a round food that grows on a tree.",
      notes:
        "A food that grows on a tree and is round or nearly round: apples, oranges, plums, cherries, peaches, coconuts, many nuts. Long or oddly shaped tree foods (bananas, pears in some players' eyes) don't count; plants that aren't trees (grapes, melons, tomatoes) don't either.",
    },
    {
      kind: "two-way",
      text: "Name a vegetable that tastes sweet.",
      notes:
        "A vegetable that tastes noticeably sweet as usually eaten: sweet potatoes, carrots, sweetcorn, peas, beetroot, butternut squash, red peppers. Fruit in the everyday sense don't count, and neither do vegetables mostly eaten for a bitter, sharp or hot taste.",
    },
  ],
});

export default themeKitchen;
