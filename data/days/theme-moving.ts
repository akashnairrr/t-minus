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
      kind: "trait",
      text: "Name an animal that can swim.",
      notes:
        "An animal that can swim, in the sea, rivers or a pond: fish of every kind, dolphins, whales, ducks, frogs, seals, otters, dogs, penguins, turtles, swans, crocodiles, polar bears.",
    },
    {
      kind: "trait",
      text: "Name an object that spins.",
      notes:
        "An object that spins or turns round and round as it's used: spinning tops, fans, wheels, windmills, washing machine drums, records, helicopter blades, propellers, roulette wheels, fidget spinners, merry-go-rounds.",
    },
    {
      kind: "trait",
      text: "Name a sport that doesn't use a ball.",
      notes:
        "A sport played or done without any kind of ball: swimming, running, boxing, cycling, skiing, fencing, archery, ice hockey (a puck), badminton (a shuttlecock), wrestling, gymnastics, rowing, surfing, darts.",
    },
    {
      kind: "trait",
      text: "Name an object that folds up.",
      notes:
        "An object made to fold up to be carried or put away: umbrellas, deckchairs, tables, chairs, bikes, prams, ironing boards, ladders, sofa beds, laptops, wallets, pocket knives, glasses, fans.",
    },
    {
      kind: "two-way",
      text: "Name an animal people ride.",
      notes:
        "An animal people ride on its back: horses, ponies, camels, elephants, donkeys, mules, ostriches, yaks, llamas, oxen.",
    },
    {
      kind: "two-way",
      text: "Name an animal with no legs.",
      notes:
        "An animal with no legs: snakes, worms, slugs, snails, fish, whales, dolphins, jellyfish, eels, sharks. Seals count (flippers aren't legs). Octopuses and starfish have arms, so they don't count.",
    },
  ],
});

export default themeMoving;
