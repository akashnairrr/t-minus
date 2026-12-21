import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-woods";

const themeWoods = defineDay({
  slug: "theme-woods",
  theme: "In the Woods",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a tree that isn't an oak or a pine.",
      notes:
        "A kind of tree other than oaks and pines of any kind: birch, maple, willow, palm, beech, ash, elm, cherry, apple, baobab, redwood, banyan, eucalyptus, fir, spruce, cedar.",
    },
    {
      kind: "connection",
      text: "Name something that comes from a tree that isn't wood or fruit.",
      notes:
        "Something that comes from a tree that isn't wood, timber or fruit: leaves, paper, syrup, rubber, cork, sap, nuts, bark, cinnamon, conkers, pine cones, resin, oxygen, shade. Wood, timber, planks and fruit don't count.",
    },
    {
      kind: "trait",
      text: "Name an animal that lives in a forest but isn't a bird.",
      notes:
        "An animal that lives mainly in forests or woodland and isn't a bird: deer, bears, wolves, squirrels, foxes, badgers, boars, monkeys, jaguars, tigers, sloths, frogs, snakes, beetles.",
    },
    {
      kind: "connection",
      text: "Name something you'd take on a camping trip that isn't a tent.",
      notes:
        "Something people commonly take camping other than the tent itself: a sleeping bag, a torch, a stove, matches, a map, a compass, a rucksack, a first-aid kit, marshmallows, a lantern, insect repellent. Tents of any kind don't count.",
    },
    {
      kind: "connection",
      text: "Name something that grows in a forest that isn't a tree.",
      notes:
        "Something living that grows in forests and isn't a tree: mushrooms, moss, ferns, ivy, bluebells, berries, bushes, lichen, wild garlic, brambles, toadstools, vines. Trees of any kind don't count.",
    },
    {
      kind: "two-way",
      text: "Name something made of wood that isn't furniture.",
      notes:
        "Something usually made of wood that isn't furniture (tables, chairs, beds, wardrobes, shelves don't count): pencils, matches, boats, doors, guitars, chopsticks, cricket bats, fences, toys, spoons, barrels, houses of timber.",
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
