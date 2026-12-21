import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-farm";

const themeFarm = defineDay({
  slug: "theme-farm",
  theme: "Down on the Farm",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a farm animal that isn't a cow, a pig or a sheep.",
      notes:
        "An animal commonly kept on farms other than cows (cattle of any kind), pigs and sheep: chickens, horses, goats, ducks, geese, turkeys, donkeys, rabbits, alpacas, llamas, buffaloes, camels, bees, fish in fish farms.",
    },
    {
      kind: "connection",
      text: "Name something a farmer grows that isn't a vegetable.",
      notes:
        "Something farmers commonly grow that isn't a vegetable: wheat, rice, corn as grain, barley, oats, cotton, sunflowers, grapes, fruit, tea, coffee, sugar cane, flowers, hay, trees, tobacco, hops.",
    },
    {
      kind: "connection",
      text: "Name something on a farm that's a machine.",
      notes:
        "A machine or vehicle used on a farm: a tractor, a combine harvester, a plough, a milking machine, a quad bike, a trailer, a baler, a sprinkler, a hay rake, a seed drill, a digger, a muck spreader, a grain dryer.",
    },
    {
      kind: "connection",
      text: "Name something that comes from a farm animal that isn't meat.",
      notes:
        "Something people get from farm animals other than their meat: milk, eggs, wool, leather, honey, butter, cheese, feathers, manure, cream, yoghurt, down, mohair, cashmere, gelatine.",
    },
    {
      kind: "trait",
      text: "Name a building or place you'd find on a farm.",
      notes:
        "A building or place commonly found on a farm: a barn, a farmhouse, a stable, a pigsty, a henhouse, a field, a silo, a shed, a pond, an orchard, a dairy, a greenhouse, a yard, a paddock.",
    },
    {
      kind: "two-way",
      text: "Name something a farmer wears or carries.",
      notes:
        "Something farmers commonly wear or carry while working: wellies, overalls, a flat cap, a waxed jacket, gloves, a straw hat, a crook, a pitchfork, a bucket, a stick, a radio, a pocket knife.",
    },
    {
      kind: "two-way",
      text: "Name a baby farm animal.",
      notes:
        "The name for a young farm animal, or a baby farm animal named plainly: a calf, a lamb, a piglet, a chick, a foal, a kid (goat), a duckling, a gosling, a cria, a poult, a kit (rabbit), a puppy (sheepdog). Young of animals not kept on farms (a cub, a joey) don't count.",
    },
  ],
});

export default themeFarm;
