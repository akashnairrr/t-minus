import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-farm";

const themeFarm = defineDay({
  slug: "theme-farm",
  theme: "Down on the Farm",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a farm animal that isn't a cow.",
      notes:
        "An animal commonly kept on a farm, other than a cow, bull or calf: pigs, sheep, chickens, goats, horses, ducks, geese, turkeys, donkeys, llamas, rabbits, buffalo.",
    },
    {
      kind: "trait",
      text: "Name a crop a farmer grows.",
      notes:
        "A crop commonly grown on farms: wheat, barley, rice, maize, potatoes, carrots, cabbages, onions, sugar cane, cotton, tea, coffee, oilseed rape, grapes.",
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
