import { defineDay, type Category } from "./build";
import { animals } from "./animals";
import { birds } from "./birds";
import { cities } from "./cities";
import { clothing } from "./clothing";
import { dances } from "./dances";
import { desserts } from "./desserts";
import { drinks } from "./drinks";
import { dogBreeds } from "./dog-breeds";
import { flowers } from "./flowers";
import { fruits } from "./fruits";
import { games } from "./games";
import { herbsSpices } from "./herbs-spices";
import { insects } from "./insects";
import { instruments } from "./instruments";
import { seaCreatures } from "./sea-creatures";
import { space } from "./space";
import { sports } from "./sports";
import { trees } from "./trees";
import { vegetables } from "./vegetables";
import { vehicles } from "./vehicles";
import { weather } from "./weather";
import gardenSeeds from "../seeds/theme-garden";
import houseSeeds from "../seeds/theme-house";
import kitchenSeeds from "../seeds/theme-kitchen";
import movingSeeds from "../seeds/theme-moving";
import partySeeds from "../seeds/theme-party";
import skySeeds from "../seeds/theme-sky";
import townSeeds from "../seeds/theme-town";
import wildSeeds from "../seeds/theme-wild";

/**
 * Theme days: each mixes four open prompts and one list prompt among the scored five, with open
 * two-way prompts for Nav and Fins (see defineDay). They are on trial: each has a fixed day in
 * the daily schedule (data/trial-days.ts).
 */
const wild = defineDay({
  slug: "theme-wild",
  theme: "Wild Things",
  seeds: wildSeeds,
  pools: [animals, seaCreatures, dogBreeds],
  prompts: [
    {
      kind: "trait",
      text: "Name an animal with spots or stripes.",
      notes:
        "An animal whose usual coat, skin, scales, shell or feathers has spots or stripes (zebra, ladybird, clownfish). Breeds and pets with spotted or striped coats count (a tabby cat). Plain-coloured animals don't.",
    },
    {
      kind: "connection",
      text: "Name something that has a shell.",
      notes:
        "Animals with a shell (snails, turtles, crabs, oysters; an armadillo's armour counts), foods with a shell or a case (eggs, nuts, tacos, pastry shells) and other shells: a seashell, a bullet or artillery shell, a computer shell. Animals with only scales, skin or spines don't count.",
    },
    { kind: "list", from: insects.sets[0], prompt: 1 },
    {
      kind: "connection",
      text: "Name something that can sting or bite.",
      notes:
        "Animals and plants that sting or bite (wasp, nettle, shark, mosquito, a pet dog), and other things that sting or bite in everyday speech: frost, a cold wind, a slap, soap in the eyes, a sauce or a drink with a bite. Something that merely hurts or scratches doesn't count.",
    },
    {
      kind: "trait",
      text: "Name an animal that can climb trees.",
      notes:
        "An animal that climbs trees often or when it needs to: monkeys, squirrels, koalas, leopards, bears, many snakes, lizards, frogs and insects, tree-climbing goats, and people. Birds that only fly into trees don't count; woodpeckers and other birds that clamber up trunks do.",
    },
    {
      kind: "two-way",
      text: "Name an animal that has four legs and fur.",
      notes:
        "A furry or hairy animal that walks on four legs: most mammals, from mice to elephants, and every pet, farm animal and breed of one. Monkeys and kangaroos count. Animals without fur (lizards, frogs), and those without four legs (birds, whales, seals, bats), don't.",
    },
    {
      kind: "two-way",
      text: "Name an animal that lives in water and has fins.",
      notes:
        "Fish of the sea, rivers and lakes (sharks and rays count), whales, dolphins and porpoises. Animals with flippers count too (seals, sea lions, walruses, sea turtles, penguins): a fair-minded player could call flippers fins. Animals with neither, like crabs and octopuses, don't.",
    },
  ],
});

const kitchen = defineDay({
  slug: "theme-kitchen",
  theme: "In the Kitchen",
  seeds: kitchenSeeds,
  pools: [fruits, desserts],
  prompts: [
    {
      kind: "trait",
      text: "Name a food that is usually red.",
      notes:
        "A food or ingredient that is usually red, outside or inside: tomatoes, strawberries, red peppers, beetroot, ketchup, red curries and sauces. Foods that are often red (apples, plums) count. Foods that are pink, orange or purple rather than red (salmon, carrots, aubergines) don't.",
    },
    {
      kind: "connection",
      text: "Name something you can slice.",
      notes:
        "Foods cut into slices (bread, cheese, cake, tomatoes, meat) and other things that get sliced: a golf or tennis ball, a pie chart, paper, a budget, a finger by accident, a share of profits. Liquids, powders and foods too small to slice (a grain of rice, a pea) don't count.",
    },
    {
      kind: "trait",
      text: "Name a food that's crunchy.",
      notes:
        "A food that is usually crunchy or crisp to bite: raw vegetables and firm fruit, crackers, crisps, nuts, toast, cereal, fried food with a crisp coating, hard sweets. A dish counts if its usual form is crunchy (tacos, spring rolls). Foods that are only crunchy when burnt or stale don't count.",
    },
    {
      kind: "connection",
      text: "Name something that comes in a jar.",
      notes:
        "Things often sold or kept in jars: jam, honey, pickles, sauces, spreads, olives, spices, baby food, sweets, face cream, candles. Also things kept in a jar at home: coins in a tip jar, cookies in a cookie jar, buttons, fireflies caught by children. Things that only come in tins, bottles or boxes don't count.",
    },
    { kind: "list", from: herbsSpices.sets[0], prompt: 1 },
    {
      kind: "two-way",
      text: "Name something round that you can eat.",
      notes:
        "A food that is round, as a ball or as a disc: most fruits, peas, onions, meatballs, dumplings, pizzas, pancakes, cookies, flatbreads, round cheeses and sweets. Roughly round is fine (a plum, a potato). Long or angular foods (bananas, carrots, a slice of toast) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something sweet that you can eat.",
      notes:
        "A food that tastes sweet: desserts, cakes, sweets and chocolate, sweet breads and pastries, most fruits, honey, jam, syrups and sugar. Sour or savoury foods (lemons, olives, cheese) don't count. Drinks don't count.",
    },
  ],
});

const garden = defineDay({
  slug: "theme-garden",
  theme: "In the Garden",
  seeds: gardenSeeds,
  pools: [fruits, vegetables, trees],
  prompts: [
    {
      kind: "trait",
      text: "Name something that's usually green.",
      notes:
        "Anything whose usual colour is green: leaves, grass and most plants, many vegetables and fruits, animals like frogs and some parrots and snakes, gems like emeralds and jade, sports pitches and snooker tables, and well-known green characters. Things that are only sometimes green don't count.",
    },
    {
      kind: "connection",
      text: "Name something you can pick.",
      notes:
        "Things picked by hand where they grow (fruit, flowers, vegetables, herbs, cotton, tea, mushrooms) and other things you pick in everyday speech: a lock, a guitar or its strings, your nose or teeth, a scab, a team, a fight, a winner, a card, a number, a seat, a side, a date.",
    },
    { kind: "list", from: flowers.sets[0], prompt: 1 },
    {
      kind: "trait",
      text: "Name a creature you might find in a garden.",
      notes:
        "An animal people often see in gardens or yards somewhere in the world: insects, spiders, worms, snails and slugs, garden birds, frogs and toads, lizards, small mammals such as hedgehogs, squirrels, mice, moles and possums, and pets. Animals that would never visit a garden (whales, lions) don't count.",
    },
    {
      kind: "connection",
      text: "Name something that has roots.",
      notes:
        "Plants with roots (trees, flowers, grasses, vegetables, weeds) and other things said to have roots: teeth, hair, nails, a tongue, a family, a tradition, a word, a problem, a number (square root), a style of music. Mushrooms, mosses and seaweed have no true roots and don't count.",
    },
    {
      kind: "two-way",
      text: "Name a fruit or vegetable that grows above the ground.",
      notes:
        "A fruit or vegetable whose eaten part grows above the soil: fruit from trees and bushes, berries, melons, tomatoes, peppers, beans and peas, leafy greens, cabbages, squash, corn, mushrooms. Root vegetables and anything else eaten from underground (carrots, potatoes, onions, peanuts) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a plant that grows taller than a person.",
      notes:
        "A plant that commonly grows taller than an adult: any tree, palms, bamboo, tall crops and grasses (maize, sugarcane), sunflowers, banana plants, tall shrubs, climbers such as ivy and wisteria, giant cacti. Plants that stay small (daisies, lettuce, lawn grass) don't count.",
    },
  ],
});

const sky = defineDay({
  slug: "theme-sky",
  theme: "Night Sky",
  seeds: skySeeds,
  pools: [space, weather, birds, insects],
  prompts: [
    {
      kind: "connection",
      text: "Name something that shines or glows.",
      notes:
        "Anything that gives off light or reflects it brightly: the sun, moon and stars, fire, lamps, screens, glow-worms and other glowing animals, gems, gold and polished metal, glitter, a face that glows with happiness, a person who shines at something.",
    },
    {
      kind: "trait",
      text: "Name something that's hot.",
      notes:
        "Something hot to the touch or in temperature (fire, the sun, lava, an oven, soup, a sauna, a desert, a fever), or hot to taste: chillies, curries, mustard, hot sauces. Things only 'hot' as slang (popular, attractive) don't count.",
    },
    { kind: "list", from: space.sets[0], prompt: 1 },
    {
      kind: "connection",
      text: "Name something with a tail.",
      notes:
        "Animals with tails (most mammals, birds, reptiles and fish; tadpoles; scorpions; mythical ones like dragons and mermaids) and other things with a tail: comets, kites, aeroplanes, a tailcoat, a coin's tails side, a ponytail or pigtail, the end of a queue. Animals without tails (apes, adult frogs, most insects) don't count.",
    },
    {
      kind: "trait",
      text: "Name something you might see or hear at night.",
      notes:
        "Something people commonly see or hear at night somewhere in the world: the moon, stars and planets, owls, bats, crickets, foxes and other night animals, streetlights, fireworks, sirens, snoring, dreams, the dark. Things seen only by day (the sun, a rainbow) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something in the sky that you can see from the ground.",
      notes:
        "Anything you can see in the sky from the ground, by day or night, with your eyes or a backyard telescope: the sun, moon, planets, stars and constellations, comets, clouds, rainbows, lightning, birds, aircraft, kites, balloons, fireworks, satellites. Things too faint or far to see (spacecraft on Mars, most moons) don't count.",
    },
    {
      kind: "two-way",
      text: "Name an animal that has wings and can fly.",
      notes:
        "Flying birds, bats and flying insects (bees, flies, butterflies, moths, dragonflies, beetles and grasshoppers that fly), and extinct flyers like pterosaurs. Birds that can't fly (penguins, ostriches) and animals that glide without wings (flying squirrels, flying fish) don't count.",
    },
  ],
});

const party = defineDay({
  slug: "theme-party",
  theme: "Party Time",
  seeds: partySeeds,
  pools: [games, sports, drinks, instruments],
  prompts: [
    {
      kind: "connection",
      text: "Name something you can play.",
      notes:
        "Games and sports, musical instruments, songs, music and recordings, and other things you play: cards, a trick or a joke on someone, a role or a part, a video, a lottery, the fool, dead, a hunch. Activities you do rather than play (cooking, running) don't count.",
    },
    {
      kind: "trait",
      text: "Name a food you might eat at a party.",
      notes:
        "A food often served at parties or celebrations somewhere in the world: snacks and finger food, party dishes, cakes, sweets and festive treats. Foods hardly ever served at a party (plain boiled rice, porridge) don't count.",
    },
    {
      kind: "connection",
      text: "Name something that comes in a box.",
      notes:
        "Things sold, delivered or kept in boxes: toys and games, puzzles, chocolates, cereal, pizza, shoes, tissues, crayons, matches, tea bags, a new phone or appliance, a cake, a gift, juice or milk in a carton, jewellery, a jack-in-the-box. Things never boxed (a car, a river) don't count.",
    },
    { kind: "list", from: dances.sets[0], prompt: 1 },
    {
      kind: "connection",
      text: "Name something that makes a loud noise.",
      notes:
        "Anything that can be loud: instruments (drums, trumpets), machines and vehicles (jets, motorbikes, drills, vacuum cleaners), alarms, sirens and horns, fireworks, thunder, explosions, loud animals (lions, roosters, howler monkeys), people shouting, a crowd, a crying baby. Things that are usually quiet don't count.",
    },
    {
      kind: "two-way",
      text: "Name a game or sport you can play outside.",
      notes:
        "Any game or sport people play outdoors somewhere in the world: field, street, beach, water and winter sports, playground games (tag, hopscotch, hide and seek, marbles, skipping), lawn games, and board or card games taken outside (chess in a park). Games played only on screens don't count.",
    },
    {
      kind: "two-way",
      text: "Name a drink that's usually served cold.",
      notes:
        "A drink usually served chilled, cold or over ice: water, juices, soft drinks, iced tea and iced coffee, milkshakes, smoothies, lassi, beer, white and sparkling wine, cocktails. Drinks usually served hot (tea, coffee, hot chocolate) or at room temperature (red wine, neat whisky) don't count.",
    },
  ],
});

const moving = defineDay({
  slug: "theme-moving",
  theme: "Things That Move",
  seeds: movingSeeds,
  pools: [vehicles, animals, seaCreatures],
  prompts: [
    {
      kind: "connection",
      text: "Name something with wheels.",
      notes:
        "Anything that has wheels or runs on them: vehicles, bikes, skates, prams, trolleys, suitcases, office chairs, wheeled bins, toys, stage and hospital equipment. Machines with wheels inside (a clock, a printing press) and things famous for a wheel (a casino, a hamster cage) count. Things that only roll (a ball) don't.",
    },
    {
      kind: "connection",
      text: "Name something that opens and closes.",
      notes:
        "Things that open and shut: doors, lids, bags, books, umbrellas, mouths, eyes, flowers, shells, valves and scissors. Places that open and close for business count (a shop, a museum), and so do everyday uses like a bank account, a meeting, a file or a bracket. Things that open once and can't be closed (a coconut) don't.",
    },
    {
      kind: "connection",
      text: "Name something that spins or turns.",
      notes:
        "Things that spin, rotate or get turned: wheels, fans, planets, tops, records, dancers, propellers, tornadoes, keys, knobs, screws and pages. Everyday uses of turn count too (milk turns sour, the tide turns, a turning leaf). Things that only slide or shake don't.",
    },
    { kind: "list", from: sports.sets[0], prompt: 1 },
    {
      kind: "connection",
      text: "Name something you can fold.",
      notes:
        "Anything people fold: paper, clothes, bedding, maps, cards, furniture and bikes that fold up, tents, food folded over (an omelette, a taco), arms, legs and wings, and a poker hand. Things said to fold in science or business (proteins, rock layers, a company) count. Rigid things that would break don't.",
    },
    {
      kind: "two-way",
      text: "Name something that moves and that people can ride.",
      notes:
        "Anything that moves with a person on or in it: vehicles on land, water, in the air or in space, animals people ride, fairground rides, lifts and escalators, boards, skates and skis, playground swings and slides, ridden toys, and rides from stories (a dragon, a broomstick, a magic carpet). Things nobody can ride (a parked building, a small toy) don't count.",
    },
    {
      kind: "two-way",
      text: "Name an animal that moves around without any legs.",
      notes:
        "Animals with no legs: snakes, worms, snails and slugs, fish, whales and dolphins, legless lizards, maggots and other legless larvae, jellyfish and shellfish without legs. Arms, tentacles, tube feet, fins and flippers aren't legs, so octopuses, starfish and seals count. Animals with legs, even tiny ones (lizards, caterpillars, crabs, centipedes), don't.",
    },
  ],
});

const house = defineDay({
  slug: "theme-house",
  theme: "Around the House",
  seeds: houseSeeds,
  prompts: [
    {
      kind: "trait",
      text: "Name something you might find in a bedroom.",
      notes:
        "Anything commonly found in a bedroom somewhere in the world: furniture, bedding, clothes, lights, toys, gadgets, decorations, books, toiletries, parts of the room, people, pets and small pests. Joking but familiar answers count (a monster under the bed). Things that would never be in a bedroom (a bus, a cow) don't.",
    },
    {
      kind: "connection",
      text: "Name something soft.",
      notes:
        "Anything soft to touch, bite or press: bedding, fabrics, fur and furry animals, soft foods, skin, snow, foam and soft metals or minerals. Everyday uses of soft count too: a soft voice, soft music, soft light, a soft landing, a soft spot. Things that are usually hard (a brick, a plate) don't.",
    },
    {
      kind: "connection",
      text: "Name something that comes in pairs.",
      notes:
        "Things that come, are sold or are used as two: shoes, socks, gloves, earrings, body parts we have two of, garments and tools called a pair (trousers, scissors), couples, twins and well-known duos (Romeo and Juliet), and things that go together as two (salt and pepper). The singular is fine (shoe, eye). Things that come singly or in larger sets don't count.",
    },
    { kind: "list", from: clothing.sets[0], prompt: 1 },
    {
      kind: "connection",
      text: "Name something with a handle.",
      notes:
        "Anything with a part made for holding, pulling or carrying: doors, drawers, pans, cups, bags, tools, brushes, bats, swords, prams and machines with a handle or lever. A username (a handle online) and love handles count. Things with no handle (a ball, a plate) don't.",
    },
    {
      kind: "two-way",
      text: "Name something in a home that uses electricity.",
      notes:
        "Anything found in or around a home that runs on mains power or batteries: kitchen appliances, lights, screens, chargers, heating and cooling, tools, toys, instruments, alarms, and the sockets and switches themselves. Things that need no electricity (a candle, a chair) and things not found at homes (a tram) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you'd find in a kitchen that isn't food.",
      notes:
        "Anything commonly in a kitchen that people don't eat: utensils, pans, crockery, appliances, furniture, cleaning things, containers, parts of the room, people, pets and pests. Water counts as not food. Food, drinks and ingredients (salt, oil, coffee) don't count.",
    },
  ],
});

const town = defineDay({
  slug: "theme-town",
  theme: "Around Town",
  seeds: townSeeds,
  prompts: [
    {
      kind: "trait",
      text: "Name something you might see on a street.",
      notes:
        "Anything people commonly see on or along a street somewhere in the world: vehicles, people and their jobs, animals, buildings, shops and stalls, signs, lights, street furniture, plants, litter, weather on the ground, and events like parades. Things never seen on a street (a whale, a submarine) don't count.",
    },
    {
      kind: "connection",
      text: "Name something people wait for.",
      notes:
        "Anything people wait for: transport, appointments, deliveries, food, results, messages, people, events, holidays, seasons and weather. Bigger or funnier waits count too (true love, a miracle, Godot, paint to dry), and so do short forms (paint, toast). Things nobody would say they wait for (a brick) don't.",
    },
    { kind: "list", from: cities.sets[0], prompt: 1 },
    {
      kind: "connection",
      text: "Name something you can climb.",
      notes:
        "Anything people or animals climb up, over or into: trees, mountains (named ones count), ladders, stairs, walls, ropes, towers, buildings, furniture, vehicles and riding animals. Everyday uses count too: the career ladder, the charts, the rankings. Flat or tiny things (a floor, a coin) don't.",
    },
    {
      kind: "connection",
      text: "Name something with a door.",
      notes:
        "Anything that has a door: buildings, rooms, vehicles, appliances, furniture, cages and containers, and famous or fictional doors (the Tardis, an advent calendar). A specific building or kind of building counts. Things with only a lid, flap or gap (a jar, a hole) don't.",
    },
    {
      kind: "two-way",
      text: "Name a place in town where you can buy something.",
      notes:
        "Any place in a town or city that sells goods, food, tickets or a service: every kind of shop, markets and stalls, cafes, restaurants and bars, stations, cinemas, salons, and well-known chains by name. Places that also sell things count (a museum with a gift shop, a hospital). Websites and places with nothing for sale don't.",
    },
    {
      kind: "two-way",
      text: "Name a job someone might do in a town or city.",
      notes:
        "Any real job people do in towns and cities, paid or voluntary: transport, shops, food, health, schools, offices, building, cleaning, arts, sport, police and government. Everyday and older job names count (binman, milkman). Jobs done only far from any town (a lighthouse keeper, a shepherd) and hobbies don't count.",
    },
  ],
});

export const themeDays: Category = {
  slug: "theme",
  name: "Theme days",
  sets: [wild, kitchen, garden, sky, party, moving, house, town],
  tags: {},
};
