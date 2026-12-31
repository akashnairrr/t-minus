import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-party";

const themeParty = defineDay({
  slug: "theme-party",
  theme: "Party Time",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something you'd find at a birthday party.",
      notes:
        "Something commonly found at a birthday party: a cake, balloons, candles, presents, cards, party hats, banners, party bags, games, music, a pinata, streamers, sweets.",
    },
    {
      kind: "trait",
      text: "Name a party food you can eat in one bite.",
      notes:
        "A food often served at parties that is usually eaten in a single bite: sausage rolls (mini), crisps, olives, grapes, sweets, canapes, cocktail sausages, cheese cubes, mini quiches, pani puri, mini samosas, brigadeiros. Foods usually eaten over several bites (pizza slices, cake slices, burgers, sandwiches) don't count.",
    },
    {
      kind: "trait",
      text: "Name a present that comes in a box.",
      notes:
        "A present commonly given in a box: shoes, perfume, jewellery, a watch, a phone, chocolates, a board game, Lego, a mug, candles, headphones, a jigsaw, slippers, a tea set.",
    },
    {
      kind: "trait",
      text: "Name a dance you do with a partner.",
      notes:
        "A style of dance usually done as a couple or with a partner: waltz, tango, salsa, foxtrot, swing, rumba, ballroom, square dance, bachata, merengue, cumbia, dandiya, forró. Dances only ever done alone or in a line (macarena, breakdance, line dancing) don't count.",
    },
    {
      kind: "trait",
      text: "Name an animal that's very loud.",
      notes:
        "An animal well known for being loud: lions, elephants, howler monkeys, roosters, dogs, donkeys, peacocks, whales, wolves, cicadas, parrots, hyenas, sea lions, geese.",
    },
    {
      kind: "two-way",
      text: "Name a game you can play outside.",
      notes:
        "A game usually played outdoors: tag, hide and seek, hopscotch, football, cricket, rounders, frisbee, tug of war, skipping games, marbles, kick the can, capture the flag.",
    },
    {
      kind: "two-way",
      text: "Name a cold drink.",
      notes:
        "A drink usually served cold, with or without alcohol: lemonade, cola, orange juice, milkshakes, iced tea, smoothies, water, squash, beer, cider, punch, cocktails, lassi.",
    },
  ],
});

export default themeParty;
