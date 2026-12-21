import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-moving";

const themeMoving = defineDay({
  slug: "theme-moving",
  theme: "Things That Move",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something with wheels that isn't a vehicle.",
      notes:
        "Something that has wheels and is not a vehicle for carrying people or goods on a road, rail or track: suitcases, office chairs, shopping trolleys, prams, wheelbarrows, wheelie bins, roller skates, toy cars, hospital beds. Cars, bikes, buses, trains, scooters and other vehicles of any kind don't count.",
    },
    {
      kind: "connection",
      text: "Name something living that opens and closes.",
      notes:
        "A living thing, or a part of one, that opens and closes on its own: eyes, mouths, flowers, clams, oysters, Venus flytraps, butterfly wings, pine cones. Things that aren't alive (doors, umbrellas, shops) don't count.",
    },
    {
      kind: "connection",
      text: "Name something that spins without a motor.",
      notes:
        "Something that turns round and round with no motor driving it: tops, windmills, merry-go-rounds pushed by hand, coins spun on a table, fidget spinners, the Earth, a figure skater, a ballerina, a pinwheel. Fans, drills, washing machines and anything else spun by a motor don't count.",
    },
    {
      kind: "trait",
      text: "Name a sport where nobody touches a ball.",
      notes:
        "A sport with no ball at all, or one where players never touch the ball with any part of the body: swimming, running, boxing, cycling, skiing, fencing, archery, ice hockey (a puck, not a ball). Sports where the ball is only hit with a racket, club, stick or mallet count (tennis, golf, polo, croquet). Sports where players catch, throw, kick or head the ball (football, basketball, volleyball, cricket) don't.",
    },
    {
      kind: "connection",
      text: "Name something you fold that isn't paper or clothing.",
      notes:
        "Something people commonly fold that isn't paper, card or anything worn: umbrellas, deckchairs, tables, bikes, prams, arms, sheets, napkins, towels, a poker hand. Paper, cardboard, letters, maps and clothes don't count.",
    },
    {
      kind: "two-way",
      text: "Name an animal people ride that isn't a horse.",
      notes:
        "An animal that people ride on its back or are pulled by while riding: camels, elephants, donkeys, mules, oxen, yaks, ostriches, llamas. Horses and ponies of any breed don't count.",
    },
    {
      kind: "two-way",
      text: "Name an animal with no legs that lives on land.",
      notes:
        "An animal that has no legs and lives mainly on land rather than in water: snakes, worms, slugs, snails, slow worms, caecilians, some lizards without legs. Fish, whales, jellyfish and other water animals don't count, and neither do animals with legs.",
    },
  ],
});

export default themeMoving;
