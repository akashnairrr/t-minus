import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-outdoors";

const themeOutdoors = defineDay({
  slug: "theme-outdoors",
  theme: "The Great Outdoors",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a famous mountain.",
      notes:
        "A mountain known by name around the world: Everest, Kilimanjaro, K2, Mont Blanc, Mount Fuji, the Matterhorn, Ben Nevis, Denali, Table Mountain, Olympus.",
    },
    {
      kind: "connection",
      text: "Name something you'd find at the top of a mountain.",
      notes:
        "Something commonly found at or near the top of a mountain: snow, a summit cairn, a flag, clouds, rocks, a cross, a weather station, climbers, a view, thin air, ice, goats, a cable car station, an observatory.",
    },
    {
      kind: "trait",
      text: "Name a famous river that isn't the Nile.",
      notes:
        "A river known by name around the world, other than the Nile: the Amazon, the Thames, the Ganges, the Mississippi, the Danube, the Yangtze, the Seine, the Rhine.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a river that isn't a fish.",
      notes:
        "Something commonly found in a river that isn't a fish: water, stones, boats, ducks, weeds, frogs, reeds, otters, bridges' pillars, mud, rapids, crocodiles, shopping trolleys, swans, kayakers.",
    },
    {
      kind: "connection",
      text: "Name something people do outdoors in winter.",
      notes:
        "An activity people do outdoors in winter: skiing, sledging, ice skating, building a snowman, snowball fights, snowboarding, ice fishing, winter walks, curling, carol singing. Winter differs around the world: in much of India it's the season for cricket, picnics and kite flying. Indoor activities don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you'd see on a walk in the countryside.",
      notes:
        "Something commonly seen on a country walk: fields, cows, sheep, hedges, stiles, gates, footpaths, trees, rivers, farmhouses, tractors, horses, birds, wildflowers, hills, barns.",
    },
    {
      kind: "two-way",
      text: "Name a place where you'd find fresh water.",
      notes:
        "A place where fresh (not salty) water is found: rivers, lakes, streams, ponds, waterfalls, springs, wells, glaciers, reservoirs, taps, puddles, rain barrels. The sea and other salty water don't count.",
    },
  ],
});

export default themeOutdoors;
