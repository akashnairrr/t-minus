import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-town";

const themeTown = defineDay({
  slug: "theme-town",
  theme: "Around Town",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something on a street that's taller than a person.",
      notes:
        "Something usually found on or beside a street whose usual height is clearly more than an adult's: lamp posts, trees, buses, buildings, traffic lights, billboards. Things usually shorter than a person (bins, benches, bollards, parking meters, post boxes, cars) don't count, and neither does a tall person.",
    },
    {
      kind: "connection",
      text: "Name something people wait for that isn't transport or food.",
      notes:
        "Something people commonly wait for, in a queue or over time, that isn't a vehicle, a journey, a meal or something to eat or drink: a doctor, test results, a parcel, a birthday, a reply, an appointment. Buses, trains, taxis, flights, lifts as transport, takeaways and meals don't count.",
    },
    {
      kind: "trait",
      text: "Name a place in town that's open all night.",
      notes:
        "A kind of place in a town or city that is usually open through the night, or a well-known kind that often is: hospitals, police stations, some petrol stations, all-night shops, nightclubs, hotels. Places that only sometimes stay late for an event don't count, and neither does anywhere that closes at night as a rule (a school, a bank, a library).",
    },
    {
      kind: "connection",
      text: "Name something you can climb indoors.",
      notes:
        "Something people actually climb inside a building: stairs, ladders, climbing walls, ropes, bunk beds, furniture. It must be climbed as itself, indoors in the usual case. Mountains, trees, outdoor walls and figures of speech (the career ladder, the charts) don't count.",
    },
    {
      kind: "connection",
      text: "Name something with a door that you can't walk into.",
      notes:
        "Something that has a door, or doors, too small or not meant for a person to walk through: ovens, fridges, cupboards, cars (you climb in, not walk in), washing machines, cuckoo clocks, birdhouses. Rooms, buildings, lifts and walk-in things (a walk-in wardrobe or fridge) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a shop where you can't eat or drink anything.",
      notes:
        "A kind of shop whose usual stock has nothing to eat or drink: hardware shops, clothes shops, bookshops, florists, shoe shops. Shops that usually sell any food, sweets or drinks (supermarkets, newsagents, chemists, petrol stations, cafes) don't count. Shops named by brand count if they plainly sell no food.",
    },
    {
      kind: "two-way",
      text: "Name a job in town where people wear a uniform.",
      notes:
        "A job done in towns and cities in which people usually wear a uniform for the job itself: police officer, firefighter, nurse, bus driver, postman, soldier, security guard, chef. Jobs where people wear only their own clothes (a lawyer, a writer, a shopkeeper) don't count; a suit or a name badge alone isn't a uniform.",
    },
  ],
});

export default themeTown;
