import { defineCategory } from "./build";
import tiers from "../tiers/vehicles";

// Tags: ln = land, wt = water, ar = air, sp = space, rl = runs on rails, mil = military,
// con = construction, em = emergency service, 2w = two-wheeled, hp = human-powered,
// an = pulled by animals, sail = powered by sails, pub = public transport, sn = travels on snow or ice
const data = `
@ ln
Car
pub: Bus
pub: Coach
pub: Minibus
pub: Trolleybus
pub: Taxi | Cab
Truck | Lorry
Van
Pickup Truck | Pickup | Ute
SUV
mil: Jeep
Limousine | Limo
Hearse
Camper Van | Campervan | Motorhome | RV
Caravan | Travel Trailer
Tractor
Forklift
Go-kart | Kart
Golf Cart | Golf Buggy
Quad Bike | ATV
Dune Buggy
Monster Truck
Tow Truck | Breakdown Truck
Garbage Truck | Bin Lorry | Dustcart
Tanker Truck | Fuel Truck
pub: Auto Rickshaw | Tuk-tuk | Auto
pub hp: Cycle Rickshaw | Pedicab
hp: Rickshaw
em: Ambulance
em: Fire Engine | Fire Truck
em: Police Car
2w: Motorcycle | Motorbike
2w: Dirt Bike
2w: Scooter
2w: Moped
2w: Segway
2w hp: Bicycle | Bike | Cycle
2w hp: Penny-farthing
2w hp: Tandem
hp: Tricycle | Trike
hp: Unicycle
hp: Skateboard
mil: Tank
mil: Humvee
mil: Armoured Car | Armored Car
mil: Armoured Personnel Carrier | APC
con: Bulldozer | Dozer
con: Excavator | Digger
con: Crane
con: Dump Truck | Tipper Truck
con: Cement Mixer | Concrete Mixer
con: Road Roller | Steamroller
con: Backhoe Loader | Backhoe | JCB
con: Wheel Loader | Front Loader
con: Grader
an: Carriage
an: Stagecoach
an: Chariot
an: Cart
an: Wagon | Covered Wagon
an: Tonga
an: Bullock Cart | Ox Cart
an: Hansom Cab
sn an: Sleigh
sn an: Dog Sled
sn: Sled | Sledge
sn: Toboggan
sn: Bobsleigh | Bobsled
sn: Snowmobile | Skidoo
sn: Snowcat
@ ln rl
pub: Train
pub: Tram | Streetcar | Trolley
pub: Subway | Metro | Underground | Tube
pub: Monorail
pub: Funicular
pub: Maglev
pub: Bullet Train | Shinkansen
pub: Cable Car
Locomotive | Steam Engine
Freight Train | Goods Train
Handcar
@ wt
Boat
Ship
hp: Canoe
hp: Kayak
hp: Rowing Boat | Rowboat
hp: Gondola
hp: Punt
hp: Paddleboard | Stand-up Paddleboard | SUP
hp: Pedalo | Paddle Boat
hp: Dragon Boat
hp: Coracle
Raft
Dinghy
pub: Ferry
Tugboat | Tug
Barge
Oil Tanker | Tanker
Container Ship
Cruise Ship | Cruise Liner
Ocean Liner | Liner
Speedboat | Motorboat
Jet Ski | Personal Watercraft
Houseboat
Narrowboat | Canal Boat
Trawler
sn: Icebreaker
Hydrofoil
Steamboat | Paddle Steamer
Yacht
em: Lifeboat
em: Fireboat
sail: Sailboat | Sailing Boat
sail: Catamaran
sail: Junk
sail: Dhow
sail: Schooner
sail: Galleon
sail: Clipper
sail: Sloop
sail: Ketch
sail: Brig
sail: Caravel
sail: Windsurfer | Sailboard
sail mil: Longship
mil hp: Trireme
mil: Submarine | Sub
mil: Aircraft Carrier
mil: Battleship
mil: Destroyer
mil: Frigate
mil: Corvette
mil: Cruiser
mil: Minesweeper
mil: Gunboat
mil sail: Man-of-war | Man o' War
ln wt: Hovercraft
ar wt: Seaplane | Floatplane
@ ar
Aeroplane | Airplane | Plane
Airliner | Jumbo Jet | Passenger Jet
Helicopter | Chopper
Hot Air Balloon | Balloon
Airship | Blimp | Zeppelin
Glider
Hang Glider
Paraglider
Biplane
Gyrocopter | Autogyro
Microlight | Ultralight
Private Jet | Business Jet
Cargo Plane
mil: Drone
mil: Fighter Jet | Fighter
mil: Bomber | Stealth Bomber
mil: Attack Helicopter | Gunship
mil: Spy Plane
em: Air Ambulance
@ sp
Rocket
Space Shuttle
Space Capsule
Lunar Module | Lunar Lander
ln: Lunar Rover | Moon Buggy
ln: Mars Rover
`;

export const vehicles = defineCategory({
  slug: "vehicles",
  name: "Vehicles",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a vehicle."],
      ["ln", "Name a land vehicle."],
      ["ln -2w", "Name a land vehicle that doesn't have two wheels."],
      ["mil,em,con", "Name a military, emergency or construction vehicle."],
      ["-wt", "Name a vehicle that doesn't travel on water."],
      ["con", "Name a construction vehicle."],
      ["an", "Name a vehicle pulled by animals."],
    ],
    [
      ["*", "Name a vehicle."],
      ["wt", "Name a watercraft."],
      ["wt,ar", "Name a watercraft or an aircraft."],
      ["hp,an,sail", "Name a vehicle powered by people, animals or sails."],
      ["-ln", "Name a vehicle that doesn't travel on land."],
      ["sail", "Name a vessel powered by sails."],
      ["sn", "Name a vehicle that travels on snow or ice."],
    ],
    [
      ["*", "Name a vehicle."],
      ["-ln", "Name a vehicle that doesn't travel on land."],
      ["ln", "Name a land vehicle."],
      ["mil,em,con", "Name a military, emergency or construction vehicle."],
      ["hp,an,sail", "Name a vehicle powered by people, animals or sails."],
      ["rl", "Name a vehicle that runs on rails or cables."],
      ["2w", "Name a two-wheeled vehicle."],
    ],
  ],
});
