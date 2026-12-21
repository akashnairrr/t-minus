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
      kind: "trait",
      text: "Name a household item that comes in pairs.",
      notes:
        "A household item usually used, sold or kept as a pair: chopsticks, scissors (a pair of), curtains, speakers, salt and pepper, pillows, knitting needles, socks, slippers, gloves, earrings, bookends.",
    },
    {
      kind: "connection",
      text: "Name something you wear on your head.",
      notes:
        "Something worn on the head: hats and caps of every kind, helmets, crowns, headbands, hoods, headphones, wigs, scarves, tiaras, turbans.",
    },
    {
      kind: "trait",
      text: "Name a tool with a handle.",
      notes:
        "A tool that has a handle: hammers, screwdrivers, saws, spanners, brooms, spades, axes, paintbrushes, rakes, mops, trowels.",
    },
    {
      kind: "two-way",
      text: "Name something at home that plugs into the wall.",
      notes:
        "Something in a home that plugs into a wall socket: lamps, kettles, fridges, toasters, TVs, computers, phone chargers, fans, heaters, hair dryers, washing machines, vacuum cleaners.",
    },
    {
      kind: "two-way",
      text: "Name something in a kitchen that's made of wood.",
      notes:
        "Something commonly found in a kitchen that's made of wood: wooden spoons, chopping boards, rolling pins, tables, chairs, cupboards, worktops, spatulas, salad bowls, knife blocks.",
    },
  ],
});

export default themeHouse;
