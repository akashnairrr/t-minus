import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-weather";

const themeWeather = defineDay({
  slug: "theme-weather",
  theme: "Stormy Weather",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something that falls from the sky that isn't rain or snow.",
      notes:
        "Something that falls or comes down from the sky, other than rain and snow: hail, sleet, meteorites, shooting stars, lightning, bird droppings, volcanic ash, parachutists, frogs in freak storms. Things that only fall from trees or buildings (leaves, icicles) and things that don't fall (fog, dew) don't count.",
    },
    {
      kind: "connection",
      text: "Name something people use in bad weather that isn't an umbrella or a coat.",
      notes:
        "Something people use, wear or carry in bad weather other than umbrellas and coats (raincoats, anoraks and jackets count as coats): wellies, gloves, scarves, hats, hoods, sandbags, snow shovels, grit, de-icer, windscreen wipers, sledges.",
    },
    {
      kind: "trait",
      text: "Name a natural disaster that isn't a flood or an earthquake.",
      notes:
        "A kind of natural disaster other than floods and earthquakes: hurricanes, tornadoes, tsunamis, volcanic eruptions, wildfires, droughts, avalanches, landslides, blizzards, heatwaves. Floods of every kind and earthquakes don't count.",
    },
    {
      kind: "connection",
      text: "Name something that's blown around by the wind.",
      notes:
        "Something that is commonly blown around by the wind: leaves, kites, litter, umbrellas, washing on a line, sand, seeds, clouds, flags, hats, balloons, tumbleweed, dandelion seeds. Things too heavy to be blown around don't count.",
    },
    {
      kind: "trait",
      text: "Name a kind of cloud or something that looks like one.",
      notes:
        "A kind of cloud (cumulus, cirrus, storm clouds, fog) or something that looks like a cloud: cotton wool, candyfloss, smoke, steam, sheep, a puff of breath, meringue, foam, a mushroom cloud. Things that don't look cloudy don't count.",
    },
    {
      kind: "two-way",
      text: "Name something that melts in the sun.",
      notes:
        "Something that melts when left in hot sun: ice, ice cream, snow, chocolate, butter, candles, crayons, lollipops, tarmac on very hot days, glaciers, icicles, cheese. Things that don't melt (wood, stone, glass at sun heat) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you can do on a rainy day indoors.",
      notes:
        "An activity people do indoors on a rainy day: reading, watching a film, board games, baking, video games, puzzles, painting, napping, cleaning, cooking, crafts, yoga, writing. Outdoor activities don't count.",
    },
  ],
});

export default themeWeather;
