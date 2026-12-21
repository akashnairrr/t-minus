import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-house";

const themeHouse = defineDay({
  slug: "theme-house",
  theme: "Around the House",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something in a bedroom that runs on batteries.",
      notes:
        "Something often kept or used in a bedroom that usually runs on batteries, disposable or rechargeable: alarm clocks, phones, remote controls, torches, smoke alarms, toys, electric toothbrushes. Things that usually plug in to work (a lamp, a TV, a hair dryer) don't count.",
    },
    {
      kind: "connection",
      text: "Name something soft that comes from an animal.",
      notes:
        "A soft material or thing that comes from an animal, living or not: wool, fur, feathers, silk, leather like suede, cashmere, down, a sheepskin rug. The animal itself doesn't count, and neither do foods (butter, cheese) or hard things (bone, horn, shell).",
    },
    {
      kind: "connection",
      text: "Name something that comes in pairs but isn't worn.",
      notes:
        "Something usually used, sold or found as a pair that isn't clothing, shoes, jewellery or anything else people wear: chopsticks, scissors (a pair of), dice, twins, curtains, speakers, salt and pepper. Socks, shoes, gloves, earrings, glasses and other worn things don't count.",
    },
    {
      kind: "connection",
      text: "Name something you wear on your head that isn't a hat.",
      notes:
        "Something worn on the head that isn't a hat or cap of any kind: helmets, crowns, headbands, hoods, headphones, wigs, scarves, tiaras, sunglasses pushed up. Hats, caps, berets, beanies and other hats don't count.",
    },
    {
      kind: "connection",
      text: "Name something with a handle that isn't in a kitchen.",
      notes:
        "Something with a handle that usually belongs outside the kitchen: doors, suitcases, umbrellas, bags, tools, bikes, prams, toilets. Pans, mugs, knives, kettles and other kitchen things don't count.",
    },
    {
      kind: "two-way",
      text: "Name something at home that uses electricity but has no screen.",
      notes:
        "Something found in a home that runs on mains electricity or batteries and has no screen or display: lamps, kettles, fridges, toasters, fans, hair dryers, washing machines (if the player names a basic one). Phones, TVs, computers, tablets and anything whose main feature is a screen don't count.",
    },
    {
      kind: "two-way",
      text: "Name something in a kitchen that isn't food and isn't made of metal.",
      notes:
        "Something usually found in a kitchen that is neither food nor drink nor made mainly of metal: chopping boards, wooden spoons, plates, mugs, tea towels, plastic tubs, oven gloves, sponges. Food, drinks, pans, cutlery and other metal things don't count.",
    },
  ],
});

export default themeHouse;
