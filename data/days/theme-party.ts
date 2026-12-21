import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-party";

const themeParty = defineDay({
  slug: "theme-party",
  theme: "Party Time",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something you can play that isn't a game, a sport or an instrument.",
      notes:
        "Something people \"play\" in an everyday sense that isn't a game, a sport or a musical instrument: music, a song, a part in a film, a joke, a trick, a record, a video, a card, the fool, a role. Games, sports and instruments of any kind don't count.",
    },
    {
      kind: "trait",
      text: "Name a party food you can eat in one bite.",
      notes:
        "A food often served at parties that is usually eaten in a single bite: sausage rolls (mini), crisps, olives, grapes, sweets, canapes, cocktail sausages, cheese cubes, mini quiches. Foods usually eaten over several bites (pizza slices, cake slices, burgers, sandwiches) don't count.",
    },
    {
      kind: "connection",
      text: "Name something that comes in a box but isn't food or a toy.",
      notes:
        "Something commonly sold or kept in a box that isn't food, drink or a toy: shoes, tissues, jewellery, matches, crayons, a new phone, perfume. Food, drinks, sweets and toys don't count.",
    },
    {
      kind: "trait",
      text: "Name a dance you do with a partner.",
      notes:
        "A style of dance usually done as a couple or with a partner: waltz, tango, salsa, foxtrot, swing, rumba, ballroom, square dance partners. Dances usually done alone or in a line (twist, macarena, breakdance, ballet as a style, line dancing) don't count.",
    },
    {
      kind: "connection",
      text: "Name something loud that isn't a machine or an instrument.",
      notes:
        "Something that is usually loud and isn't a machine, vehicle, alarm or musical instrument: thunder, a crowd, a baby crying, a lion's roar, fireworks, a volcano, a shout. Machines (drills, engines, jets), vehicles, alarms, sirens and instruments don't count.",
    },
    {
      kind: "two-way",
      text: "Name a game you can play outside without a ball.",
      notes:
        "A game, usually played outdoors, that needs no ball: tag, hide and seek, hopscotch, skipping games, frisbee, tug of war, conkers, sack race, capture the flag. Games played with any kind of ball don't count.",
    },
    {
      kind: "two-way",
      text: "Name a cold drink with no alcohol and no fizz.",
      notes:
        "A drink usually served cold that has no alcohol and isn't fizzy: water, milk, juice, iced tea, smoothies, milkshakes, lemonade (still), lassi. Fizzy drinks (cola, soda, sparkling water) and alcoholic drinks don't count.",
    },
  ],
});

export default themeParty;
