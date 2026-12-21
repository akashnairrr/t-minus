import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-sports";

const themeSports = defineDay({
  slug: "theme-sports",
  theme: "Sports Day",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a sport played with a ball that isn't football.",
      notes:
        "A sport played with a ball, other than football in every sense (soccer, American football, Australian rules and rugby football count as football here, so none of them count): basketball, tennis, cricket, golf, baseball, volleyball, hockey, netball, table tennis, bowling.",
    },
    {
      kind: "trait",
      text: "Name a sport you can do on your own.",
      notes:
        "A sport a person can take part in alone, without a team-mate or an opponent there: running, swimming, cycling, golf, skiing, surfing, gymnastics, archery, skateboarding, weightlifting, climbing. Sports that need another player or a team (tennis, football, boxing) don't count.",
    },
    {
      kind: "connection",
      text: "Name something an athlete wears that isn't clothing.",
      notes:
        "Something athletes commonly wear while playing that isn't clothing (shirts, shorts, socks, shoes, tracksuits don't count): helmets, goggles, protective gloves (boxing gloves, goalkeeper gloves), gum shields, shin pads, medals, a race number, a watch, sweatbands, sunglasses.",
    },
    {
      kind: "trait",
      text: "Name a sport where you don't run.",
      notes:
        "A sport in which competitors don't run as part of it: swimming, cycling, archery, darts, snooker, bowling, golf (walking only), chess as a mind sport, shooting, rowing, sailing, horse racing for the rider, motor racing, diving, weightlifting, curling.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a gym that isn't a weight.",
      notes:
        "Something commonly found in a gym that isn't a weight (dumbbells, barbells, kettlebells and weight plates don't count): treadmills, exercise bikes, mats, mirrors, rowing machines, benches, lockers, skipping ropes, punchbags.",
    },
    {
      kind: "two-way",
      text: "Name a sport played on grass that isn't football or rugby.",
      notes:
        "A sport usually played on grass, other than football and rugby of every kind: cricket, golf, tennis (on grass courts), hockey, croquet, lawn bowls, polo, baseball, rounders, lacrosse, hurling, frisbee games. Sports usually played on other surfaces don't count.",
    },
    {
      kind: "two-way",
      text: "Name a sport played in water.",
      notes:
        "A sport done in or on water: swimming, diving, water polo, surfing, rowing, sailing, kayaking, water skiing, synchronised swimming, canoeing. Sports on ice or snow don't count.",
    },
  ],
});

export default themeSports;
