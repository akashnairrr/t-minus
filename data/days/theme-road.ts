import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-road";

const themeRoad = defineDay({
  slug: "theme-road",
  theme: "On the Road",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a vehicle with more than four wheels.",
      notes:
        "A vehicle that usually has more than four wheels: lorries, buses, trains, trams, fire engines, coaches, cement mixers, articulated lorries, aeroplanes (counting landing gear), tanks. Cars, bikes and other vehicles with four wheels or fewer don't count.",
    },
    {
      kind: "connection",
      text: "Name something you'd see by the side of a road.",
      notes:
        "Something commonly found beside a road: road signs, lamp posts, trees, petrol stations, hedges, bus stops, fences, bins, speed cameras, roadkill, verges, crash barriers, milestones. Things only on the road itself (cars, lines, potholes) don't count.",
    },
    {
      kind: "trait",
      text: "Name a part of a car you can't see from outside.",
      notes:
        "A part of a car that can't usually be seen from outside with the doors and bonnet shut: the engine, battery, radiator, fuel tank, gearbox, airbags, spark plugs, alternator, pistons, clutch, fuse box. Parts you can see through the windows or from outside (seats, steering wheel, wheels, mirrors) don't count.",
    },
    {
      kind: "trait",
      text: "Name a vehicle that isn't a car and has an engine.",
      notes:
        "A vehicle that has an engine or motor and isn't a car: buses, lorries, motorbikes, planes, trains, boats with engines, tractors, helicopters, scooters with motors. Cars of any kind (SUVs, taxis, vans count as cars only when named as cars) don't count. Vehicles with no engine (bicycles, rowing boats, sailing ships) don't count.",
    },
    {
      kind: "connection",
      text: "Name something you need to drive a car that isn't the car itself.",
      notes:
        "Something a person needs to drive a car legally or practically, other than the car: a licence, keys, fuel, insurance, a road, tax, a driving test, an MOT or road test, glasses if needed. Parts of the car don't count.",
    },
    {
      kind: "two-way",
      text: "Name a vehicle that carries lots of people at once.",
      notes:
        "A vehicle that usually carries many people at once: buses, trains, planes, ferries, coaches, trams, cruise ships, double-decker buses, underground trains, minibuses. Vehicles that carry only a few people (cars, motorbikes, taxis) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a vehicle that has two wheels.",
      notes:
        "A vehicle that usually has two wheels: bicycles, motorbikes, scooters, mopeds, Segways, penny-farthings, tandems, BMXs, chariots, two-wheeled rickshaws and carts. Unicycles and vehicles with three or more wheels don't count.",
    },
  ],
});

export default themeRoad;
