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
      text: "Name something an athlete wears.",
      notes:
        "Something athletes commonly wear while playing or racing: shirts, shorts, trainers, boots, helmets, goggles, gloves, gum shields, shin pads, medals, race numbers, sweatbands, swim caps.",
    },
    {
      kind: "trait",
      text: "Name a sport where you don't run.",
      notes:
        "A sport in which competitors don't run as part of it: swimming, cycling, archery, darts, snooker, bowling, golf (walking only), chess as a mind sport, shooting, rowing, sailing, horse racing for the rider, motor racing, diving, weightlifting, curling.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a gym.",
      notes:
        "Something commonly found in a gym: weights, dumbbells, barbells, treadmills, rowing machines, exercise bikes, mats, benches, mirrors, lockers, skipping ropes, kettlebells.",
    },
    {
      kind: "two-way",
      text: "Name a sport played on grass.",
      notes:
        "A sport usually played on grass: football, rugby, cricket, tennis (at Wimbledon), golf, hockey, croquet, lacrosse, bowls, polo, Gaelic football, hurling, American football, baseball.",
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
