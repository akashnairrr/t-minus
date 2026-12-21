import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-greengrocer";

const themeGreengrocer = defineDay({
  slug: "theme-greengrocer",
  theme: "Greengrocer",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a vegetable that isn't green.",
      notes:
        "A vegetable whose usual colour as sold is not green: carrots, potatoes, onions, beetroot, sweetcorn, red peppers, aubergines, pumpkins, mushrooms (counted as a vegetable). Green vegetables (peas, broccoli, lettuce, cabbage, courgettes) don't count.",
    },
    {
      kind: "trait",
      text: "Name a vegetable you usually eat raw.",
      notes:
        "A vegetable most often eaten raw rather than cooked: lettuce, cucumber, radishes, celery, tomatoes, spring onions, peppers in salads, rocket. Vegetables usually cooked first (potatoes, aubergines, parsnips) don't count.",
    },
    {
      kind: "trait",
      text: "Name a vegetable that grows above the ground.",
      notes:
        "A vegetable whose eaten part grows above the soil: peas, beans, tomatoes, peppers, courgettes, aubergines, sweetcorn, broccoli, cauliflower, asparagus, lettuce, cabbage, spinach. Root vegetables (carrots, potatoes) don't count.",
    },
    {
      kind: "trait",
      text: "Name a herb you can buy fresh.",
      notes:
        "A herb commonly sold fresh: basil, parsley, mint, coriander, rosemary, thyme, dill, chives, sage, oregano, tarragon, bay leaves, lemongrass, curry leaves.",
    },
    {
      kind: "trait",
      text: "Name a vegetable that's often sold with its leaves still on.",
      notes:
        "A vegetable whose leaves or leafy tops are commonly left on when it's sold, even if people don't eat them: radishes, carrots sold in bunches, beetroot, spring onions, leeks, celery, fennel, turnips, kohlrabi. Vegetables that are themselves leaves (lettuce, spinach, cabbage) don't count, and neither do vegetables almost always sold trimmed (potatoes, onions).",
    },
    {
      kind: "two-way",
      text: "Name a vegetable that's long and thin.",
      notes:
        "A vegetable whose usual shape is long and thin: carrots, leeks, celery, green beans, asparagus, spring onions, cucumbers, okra, courgettes, parsnips. Round or bulky vegetables (potatoes, onions, cabbages) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a vegetable that's round and bigger than an apple.",
      notes:
        "A vegetable that is usually round or roughly round and bigger than an apple: cabbages, pumpkins, cauliflowers, iceberg lettuces, swedes, celeriacs, squashes, aubergines of the round kind. Vegetables smaller than an apple (radishes, sprouts, peas) or long ones (leeks, carrots) don't count.",
    },
  ],
});

export default themeGreengrocer;
