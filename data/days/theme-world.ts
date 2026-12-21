import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-world";

const themeWorld = defineDay({
  slug: "theme-world",
  theme: "Around the World",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a country that's famous for a food or a drink.",
      notes:
        "A country well known around the world for a particular food or drink: Italy (pizza, pasta), Japan (sushi), Mexico (tacos), India (curry), France (cheese, wine), Belgium (chocolate, waffles), Switzerland (chocolate), Greece (feta), Brazil (coffee), Scotland (whisky), China (dumplings).",
    },
    {
      kind: "trait",
      text: "Name a country that's hot all year round.",
      notes:
        "A country where the weather is usually hot or warm through the whole year: countries near the equator or in deserts, like Singapore, Thailand, Brazil, Kenya, Egypt, Indonesia, Jamaica, the Maldives, Nigeria, the UAE, Sri Lanka, Cuba. Countries with a cold winter don't count.",
    },
    {
      kind: "trait",
      text: "Name a country that gets a lot of snow in winter.",
      notes:
        "A country where much of the land usually gets heavy snow in winter: Canada, Russia, Norway, Sweden, Finland, Iceland, Switzerland, Austria, Japan (the north and mountains), Mongolia, Nepal, Kazakhstan, the USA (the north). Countries where snow is rare don't count.",
    },
    {
      kind: "trait",
      text: "Name a country that's an island or a group of islands.",
      notes:
        "A country made up entirely of one island or a group of islands: Japan, the UK, Ireland, Iceland, New Zealand, the Philippines, Indonesia, Madagascar, Sri Lanka, Cuba, Jamaica, Malta, Fiji, the Maldives.",
    },
    {
      kind: "trait",
      text: "Name a language spoken in more than one country.",
      notes:
        "A language spoken as a main or official language in more than one country: English, Spanish, French, Arabic, Portuguese, German, Russian, Swahili, Hindi, Tamil, Bengali, Malay, Dutch, Chinese.",
    },
    {
      kind: "two-way",
      text: "Name something a traveller needs that isn't a passport or a ticket.",
      notes:
        "Something people commonly need or take when travelling abroad, other than a passport and tickets of any kind: luggage, money, a visa, a phone charger, a plug adaptor, travel insurance, sun cream, a map, a guidebook, a toothbrush, a pillow.",
    },
    {
      kind: "two-way",
      text: "Name a famous landmark that's outdoors.",
      notes:
        "A famous landmark around the world that people visit outdoors: Stonehenge, the Grand Canyon, the Great Wall of China, Niagara Falls, Machu Picchu, Uluru, Mount Rushmore, the Pyramids, Victoria Falls, the Statue of Liberty, Christ the Redeemer, Table Mountain.",
    },
  ],
});

export default themeWorld;
