import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-city";

const themeCity = defineDay({
  slug: "theme-city",
  theme: "City Break",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a city with a famous river running through it.",
      notes:
        "A city that a well-known river runs through: London (the Thames), Paris (the Seine), Cairo (the Nile), Budapest and Vienna (the Danube), Varanasi (the Ganges), New Orleans (the Mississippi), Baghdad (the Tigris), Rome (the Tiber), Shanghai (the Yangtze). Cities only on a coast or a lake don't count.",
    },
    {
      kind: "trait",
      text: "Name a famous building that isn't a church or a temple.",
      notes:
        "A famous building anywhere in the world that isn't a church, cathedral, temple, mosque or other place of worship: the Eiffel Tower counts as a structure, the Taj Mahal (a tomb), the White House, the Colosseum, Buckingham Palace, the Burj Khalifa, the Sydney Opera House, the Empire State Building, the Pentagon.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a city that you wouldn't find in a village.",
      notes:
        "Something commonly found in cities but not usually in villages: skyscrapers, an underground railway, an airport, a stadium, a cathedral, a university, a zoo, traffic jams, trams, a large hospital, shopping centres, theatres, an embassy.",
    },
    {
      kind: "connection",
      text: "Name something tall in a city that isn't a building.",
      notes:
        "Something tall in a city that isn't a building of any kind (towers and skyscrapers with rooms or offices don't count): a crane, a statue, a monument, a flagpole, a lamp post, a TV mast, a Ferris wheel, a bridge's tower, a tree, a chimney, an obelisk, a billboard.",
    },
    {
      kind: "trait",
      text: "Name a way to get around a city that doesn't have wheels.",
      notes:
        "A way people get around a city without anything with wheels: walking, running, boats, ferries, gondolas, cable cars, escalators, lifts, helicopters, horses, water taxis, travelators. Cars, buses, trains, trams, bikes, scooters and anything else with wheels don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you'd buy as a souvenir.",
      notes:
        "Something people commonly buy as a souvenir of a trip: a fridge magnet, a postcard, a keyring, a T-shirt, a mug, a snow globe, a model of a landmark, a tea towel, local sweets, a hat, a shot glass, a fan, jewellery.",
    },
    {
      kind: "two-way",
      text: "Name something that's always busy in a city.",
      notes:
        "A place or thing in a city that is usually crowded or busy: train stations, airports, shopping streets, markets, motorways, rush hour, coffee shops, the underground, hospitals, crossings, food courts, tourist sites.",
    },
  ],
});

export default themeCity;
