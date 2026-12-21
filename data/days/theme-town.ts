import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-town";

const themeTown = defineDay({
  slug: "theme-town",
  theme: "Around Town",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a building you'd find in a town centre.",
      notes:
        "A kind of building commonly found in a town or city centre: a bank, a church, a library, a post office, a town hall, a cinema, a supermarket, a hotel, a pub, a cafe, a museum. Buildings usually found only outside towns (a barn, a lighthouse) don't count.",
    },
    {
      kind: "trait",
      text: "Name a vehicle you'd see on a town street that isn't a car.",
      notes:
        "A vehicle commonly seen on town streets, other than cars (taxis and police cars count as cars here): buses, bikes, lorries, vans, motorbikes, scooters, trams, ambulances, fire engines, bin lorries.",
    },
    {
      kind: "trait",
      text: "Name a place in town that's open all night.",
      notes:
        "A kind of place in a town or city that is usually open through the night, or a well-known kind that often is: hospitals, police stations, some petrol stations, all-night shops, nightclubs, hotels. Places that only sometimes stay late for an event don't count, and neither does anywhere that closes at night as a rule (a school, a bank, a library).",
    },
    {
      kind: "trait",
      text: "Name a piece of play equipment you'd find in a park.",
      notes:
        "A piece of play equipment commonly found in a children's playground or park: swings, slides, seesaws, roundabouts, climbing frames, monkey bars, sandpits, zip wires, springy rockers.",
    },
    {
      kind: "trait",
      text: "Name a kitchen appliance with a door.",
      notes:
        "A kitchen appliance that has a door: fridges, ovens, microwaves, dishwashers, washing machines (often in the kitchen), freezers, tumble dryers, range cookers. Appliances with only a lid or a drawer (kettles, air fryers) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a shop that sells things to wear.",
      notes:
        "A kind of shop whose main stock is things people wear: clothes shops, shoe shops, jewellers, hat shops, sports shops, department stores, charity shops, opticians (glasses), boutiques, tailors.",
    },
    {
      kind: "two-way",
      text: "Name a job where people wear a uniform.",
      notes:
        "A job done in towns and cities in which people usually wear a uniform for the job itself: police officer, firefighter, nurse, bus driver, postman, soldier, security guard, chef. Jobs where people wear only their own clothes (a lawyer, a writer, a shopkeeper) don't count; a suit or a name badge alone isn't a uniform.",
    },
  ],
});

export default themeTown;
