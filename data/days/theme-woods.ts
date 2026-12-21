import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-woods";

const themeWoods = defineDay({
  slug: "theme-woods",
  theme: "In the Woods",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a kind of tree.",
      notes:
        "A kind of tree: oak, pine, birch, maple, willow, ash, beech, palm, fir, cedar, elm, banyan, baobab, cherry, apple, redwood.",
    },
    {
      kind: "connection",
      text: "Name something that comes from a tree that isn't wood.",
      notes:
        "Something that comes from a tree other than wood or timber: fruit, leaves, paper, syrup, rubber, cork, sap, nuts, bark, cinnamon, conkers, pine cones, resin, oxygen, shade.",
    },
    {
      kind: "trait",
      text: "Name an animal that lives in a forest but isn't a bird.",
      notes:
        "An animal that lives mainly in forests or woodland and isn't a bird: deer, bears, wolves, squirrels, foxes, badgers, boars, monkeys, jaguars, tigers, sloths, frogs, snakes, beetles.",
    },
    {
      kind: "connection",
      text: "Name something you'd take camping.",
      notes:
        "Something people commonly take on a camping trip: a tent, a sleeping bag, a torch, a stove, matches, a map, a rucksack, food, water, a first aid kit, a penknife, a mat.",
    },
    {
      kind: "connection",
      text: "Name something that grows on the forest floor.",
      notes:
        "Something living that grows on the ground in forests: mushrooms, moss, ferns, ivy, bluebells, berries, bushes, lichen, wild garlic, brambles, toadstools, nettles.",
    },
    {
      kind: "two-way",
      text: "Name something made of wood.",
      notes:
        "Something usually made of wood: tables, chairs, beds, doors, pencils, fences, boats, cricket bats, matches, chopping boards, barrels, toys, houses, violins.",
    },
    {
      kind: "two-way",
      text: "Name a woodland animal that's smaller than a rabbit.",
      notes:
        "An animal of woods or forests that is usually smaller than a rabbit: squirrels, mice, hedgehogs, frogs, beetles, voles, shrews, dormice, robins, owls (small kinds), bats, spiders, snails. Animals the size of a rabbit or bigger don't count.",
    },
  ],
});

export default themeWoods;
