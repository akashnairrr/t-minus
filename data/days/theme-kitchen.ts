import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-kitchen";

const themeKitchen = defineDay({
  slug: "theme-kitchen",
  theme: "In the Kitchen",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a food that's usually red.",
      notes:
        "A food or ingredient whose usual colour is red, outside or inside: strawberries, tomatoes, cherries, raspberries, red peppers, ketchup, salami, chorizo, red curry, jelly, watermelon. Foods mostly pink, orange or purple don't count.",
    },
    {
      kind: "trait",
      text: "Name a food that's often sold already sliced.",
      notes:
        "A food that shops commonly sell in slices: bread, ham, cheese, salami, bacon, smoked salmon, pineapple rings. Foods sliced only at home (a whole cucumber, a cake you cut) don't count.",
    },
    {
      kind: "trait",
      text: "Name a food that's crunchy.",
      notes:
        "A food that is usually crunchy or crisp to bite: crisps, toast, crackers, biscuits, raw carrots, apples, nuts, cereal, celery, popcorn, nachos, fried chicken. Foods crunchy only when burnt or stale don't count.",
    },
    {
      kind: "trait",
      text: "Name a food that comes in a jar.",
      notes:
        "A food or ingredient commonly sold or kept in a jar: jam, honey, peanut butter, pickles, mayonnaise, olives, chocolate spread, marmalade, mustard, pasta sauce, baby food, chutney, salsa, capers, instant coffee.",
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
