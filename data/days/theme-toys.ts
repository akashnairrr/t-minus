import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-toys";

const themeToys = defineDay({
  slug: "theme-toys",
  theme: "Toy Box",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a toy that doesn't need batteries.",
      notes:
        "A toy that works without batteries or electricity: teddy bears, dolls, Lego, yo-yos, kites, skipping ropes, marbles, building blocks, jigsaws, balls, spinning tops, rocking horses, toy cars without motors.",
    },
    {
      kind: "trait",
      text: "Name a toy that's usually made of plastic.",
      notes:
        "A toy usually made mostly of plastic: Lego, Barbie, action figures, water guns, toy cars, frisbees, buckets and spades, Rubik's Cubes, Duplo, plastic dinosaurs, hula hoops, toy soldiers. Toys usually made of wood, cloth or metal don't count.",
    },
    {
      kind: "trait",
      text: "Name a toy you play with outside.",
      notes:
        "A toy usually played with outdoors: a kite, a ball, a frisbee, a bike, a scooter, a skateboard, a skipping rope, a water gun, a sandpit set, a trampoline, a swing, a slide, a sledge, bubbles.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a toy shop that isn't a toy.",
      notes:
        "Something found in a toy shop that isn't itself a toy: a till, wrapping paper, batteries, gift bags, shelves, shop assistants, price tags, a gift card, carrier bags, balloons, birthday cards.",
    },
    {
      kind: "trait",
      text: "Name a toy that's soft.",
      notes:
        "A toy that is usually soft to touch: a teddy bear, a rag doll, a plush toy, a beanbag, a soft ball, a cuddly toy of any animal, a sock puppet, slime, a squishy.",
    },
    {
      kind: "two-way",
      text: "Name a toy that moves on its own.",
      notes:
        "A toy that moves by itself once started, by spring, motor, wind-up or gravity: a remote-control car, a wind-up toy, a Slinky going down stairs, a robot toy, a train set, a drone, a jack-in-the-box, a Furby, a spinning top once spun.",
    },
    {
      kind: "two-way",
      text: "Name a toy that's older than your grandparents.",
      notes:
        "A toy that has existed for well over a hundred years: dolls, teddy bears, kites, spinning tops, marbles, yo-yos, rocking horses, jacks, hoops, skipping ropes, toy soldiers, dominoes, kaleidoscopes, puppets, Noah's arks.",
    },
  ],
});

export default themeToys;
