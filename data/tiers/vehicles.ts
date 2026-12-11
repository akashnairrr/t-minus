// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[vehicles-1 #1] Name a vehicle.
uncommon: Truck | Hovercraft | Tractor | Oil Tanker | Ship | Seaplane | Segway | Gyrocopter | Catamaran | Trireme | Icebreaker | Boat | Snowcat | Clipper | Yacht | Excavator | Paraglider | Man-of-war | Locomotive | Sailboat | Van | Monorail | Dhow | Bomber | Attack Helicopter | Moped | Steamboat | Container Ship | Bulldozer | Trolleybus | Biplane | Hydrofoil | Sloop | Brig | Stagecoach | Ferry | Fire Engine | Barge | Longship | Ambulance | Hearse | Monster Truck | Rickshaw | Police Car | Tugboat | Forklift | Kayak | Airliner | Hansom Cab | Scooter | Dinghy | Taxi | Snowmobile | Gondola | Bobsleigh | Canoe | Minesweeper | Houseboat | Carriage | Gunboat | Dump Truck | Coracle | Narrowboat | Jet Ski | Skateboard
rare: Microlight | Toboggan | Hang Glider | Wagon | Coach | Dune Buggy | Ketch | Minibus | Cart | Go-kart | Handcar | Cycle Rickshaw | Sled | Garbage Truck | Camper Van | Dragon Boat | Lunar Rover | Freight Train | Unicycle | Backhoe Loader | Speedboat | Tricycle | Tow Truck | Windsurfer | Road Roller | Drone | Air Ambulance | Grader | Sleigh | Cement Mixer | Tandem | Raft | Caravan | Bullock Cart | Subway | Rowing Boat | Paddleboard | Bullet Train | Pedalo | Cable Car | Fireboat | Punt | Junk | Quad Bike | Glider | Lifeboat | Armoured Car | Trawler | Golf Cart | Tanker Truck | Dirt Bike | Crane | Wheel Loader | Dog Sled | Cargo Plane | Spy Plane | Space Capsule

[vehicles-1 #2] Name a land vehicle.
uncommon: Hovercraft | Tractor | Segway | Snowcat | Excavator | Locomotive | Van | Monorail | Moped | Bulldozer | Trolleybus | Stagecoach | Fire Engine | Ambulance | Hearse | Monster Truck | Rickshaw | Police Car | Forklift | Hansom Cab | Scooter | Taxi | Snowmobile | Bobsleigh | Carriage | Dump Truck | Skateboard | Toboggan | Wagon | Coach | Dune Buggy | Minibus | Cart | Go-kart
rare: Handcar | Cycle Rickshaw | Sled | Garbage Truck | Camper Van | Lunar Rover | Freight Train | Unicycle | Backhoe Loader | Tricycle | Tow Truck | Road Roller | Grader | Sleigh | Cement Mixer | Tandem | Caravan | Bullock Cart | Subway | Bullet Train | Cable Car | Quad Bike | Armoured Car | Golf Cart | Tanker Truck | Dirt Bike | Crane | Wheel Loader | Dog Sled

[vehicles-1 #3] Name a land vehicle that doesn't have two wheels.
uncommon: Tractor | Snowcat | Excavator | Locomotive | Van | Monorail | Bulldozer | Trolleybus | Stagecoach | Fire Engine | Ambulance | Hearse | Monster Truck | Rickshaw | Police Car | Forklift | Hansom Cab | Taxi | Snowmobile | Bobsleigh | Carriage | Dump Truck | Skateboard | Toboggan | Wagon | Coach | Dune Buggy | Minibus | Cart | Go-kart
rare: Handcar | Cycle Rickshaw | Sled | Garbage Truck | Camper Van | Lunar Rover | Freight Train | Unicycle | Backhoe Loader | Tricycle | Tow Truck | Road Roller | Grader | Sleigh | Cement Mixer | Caravan | Bullock Cart | Subway | Bullet Train | Cable Car | Quad Bike | Armoured Car | Golf Cart | Tanker Truck | Crane | Wheel Loader | Dog Sled

[vehicles-1 #4] Name a military, emergency or construction vehicle.
uncommon: Tank | Cruiser | Armoured Personnel Carrier | Trireme | Excavator | Man-of-war | Bomber | Attack Helicopter | Bulldozer | Fire Engine | Longship | Ambulance | Police Car | Minesweeper | Gunboat
rare: Dump Truck | Backhoe Loader | Road Roller | Drone | Air Ambulance | Grader | Cement Mixer | Fireboat | Lifeboat | Armoured Car | Crane | Wheel Loader | Spy Plane

[vehicles-1 #5] Name a vehicle that doesn't travel on water.
uncommon: Lunar Module | Pickup Truck | Truck | Tractor | Segway | Gyrocopter | Snowcat | Excavator | Paraglider | Locomotive | Van | Monorail | Bomber | Attack Helicopter | Moped | Bulldozer | Trolleybus | Biplane | Stagecoach | Fire Engine | Ambulance | Hearse | Monster Truck | Rickshaw | Police Car | Forklift | Airliner | Hansom Cab | Scooter | Taxi | Snowmobile | Bobsleigh | Carriage | Dump Truck | Skateboard | Microlight | Toboggan | Hang Glider | Wagon | Coach | Dune Buggy | Minibus
rare: Cart | Go-kart | Handcar | Cycle Rickshaw | Sled | Garbage Truck | Camper Van | Lunar Rover | Freight Train | Unicycle | Backhoe Loader | Tricycle | Tow Truck | Road Roller | Drone | Air Ambulance | Grader | Sleigh | Cement Mixer | Tandem | Caravan | Bullock Cart | Subway | Bullet Train | Cable Car | Quad Bike | Glider | Armoured Car | Golf Cart | Tanker Truck | Dirt Bike | Crane | Wheel Loader | Dog Sled | Cargo Plane | Spy Plane | Space Capsule

[vehicles-2 #1] Name a vehicle.
uncommon: Truck | Hovercraft | Tractor | Oil Tanker | Ship | Seaplane | Segway | Gyrocopter | Catamaran | Trireme | Icebreaker | Boat | Snowcat | Clipper | Yacht | Excavator | Paraglider | Man-of-war | Locomotive | Sailboat | Van | Monorail | Dhow | Bomber | Attack Helicopter | Moped | Steamboat | Container Ship | Bulldozer | Trolleybus | Biplane | Hydrofoil | Sloop | Brig | Stagecoach | Ferry | Fire Engine | Barge | Longship | Ambulance | Hearse | Monster Truck | Rickshaw | Police Car | Tugboat | Forklift | Kayak | Airliner | Hansom Cab | Scooter | Dinghy | Taxi | Snowmobile | Gondola | Bobsleigh | Canoe | Minesweeper | Houseboat | Carriage | Gunboat | Dump Truck | Coracle | Narrowboat | Jet Ski | Skateboard
rare: Microlight | Toboggan | Hang Glider | Wagon | Coach | Dune Buggy | Ketch | Minibus | Cart | Go-kart | Handcar | Cycle Rickshaw | Sled | Garbage Truck | Camper Van | Dragon Boat | Lunar Rover | Freight Train | Unicycle | Backhoe Loader | Speedboat | Tricycle | Tow Truck | Windsurfer | Road Roller | Drone | Air Ambulance | Grader | Sleigh | Cement Mixer | Tandem | Raft | Caravan | Bullock Cart | Subway | Rowing Boat | Paddleboard | Bullet Train | Pedalo | Cable Car | Fireboat | Punt | Junk | Quad Bike | Glider | Lifeboat | Armoured Car | Trawler | Golf Cart | Tanker Truck | Dirt Bike | Crane | Wheel Loader | Dog Sled | Cargo Plane | Spy Plane | Space Capsule

[vehicles-2 #2] Name a watercraft.
uncommon: Ship | Seaplane | Catamaran | Trireme | Icebreaker | Boat | Clipper | Yacht | Man-of-war | Sailboat | Dhow | Steamboat | Container Ship | Hydrofoil | Sloop | Brig | Ferry | Barge | Longship | Tugboat | Kayak | Dinghy | Gondola
rare: Canoe | Minesweeper | Houseboat | Gunboat | Coracle | Narrowboat | Jet Ski | Ketch | Dragon Boat | Speedboat | Windsurfer | Raft | Rowing Boat | Paddleboard | Pedalo | Fireboat | Punt | Junk | Lifeboat | Trawler

[vehicles-2 #3] Name a watercraft or an aircraft.
uncommon: Oil Tanker | Ship | Seaplane | Gyrocopter | Catamaran | Trireme | Icebreaker | Boat | Clipper | Yacht | Paraglider | Man-of-war | Sailboat | Dhow | Bomber | Attack Helicopter | Steamboat | Container Ship | Biplane | Hydrofoil | Sloop | Brig | Ferry | Barge | Longship | Tugboat | Kayak | Airliner | Dinghy | Gondola
rare: Canoe | Minesweeper | Houseboat | Gunboat | Coracle | Narrowboat | Jet Ski | Microlight | Hang Glider | Ketch | Dragon Boat | Speedboat | Windsurfer | Drone | Air Ambulance | Raft | Rowing Boat | Paddleboard | Pedalo | Fireboat | Punt | Junk | Glider | Lifeboat | Trawler | Cargo Plane | Spy Plane

[vehicles-2 #4] Name a vehicle powered by people, animals or sails.
uncommon: Sailboat | Dhow | Sloop | Brig | Stagecoach | Longship | Rickshaw | Kayak | Hansom Cab | Gondola | Canoe | Carriage | Coracle | Skateboard | Wagon | Ketch | Cart
rare: Cycle Rickshaw | Dragon Boat | Unicycle | Tricycle | Windsurfer | Sleigh | Tandem | Bullock Cart | Rowing Boat | Paddleboard | Pedalo | Punt | Junk | Dog Sled

[vehicles-2 #5] Name a vehicle that doesn't travel on land.
uncommon: Lunar Module | Oil Tanker | Ship | Seaplane | Gyrocopter | Catamaran | Trireme | Icebreaker | Boat | Clipper | Yacht | Paraglider | Man-of-war | Sailboat | Dhow | Bomber | Attack Helicopter | Steamboat | Container Ship | Biplane | Hydrofoil | Sloop | Brig | Ferry | Barge | Longship | Tugboat | Kayak | Airliner | Dinghy | Gondola | Canoe
rare: Minesweeper | Houseboat | Gunboat | Coracle | Narrowboat | Jet Ski | Microlight | Hang Glider | Ketch | Dragon Boat | Speedboat | Windsurfer | Drone | Air Ambulance | Raft | Rowing Boat | Paddleboard | Pedalo | Fireboat | Punt | Junk | Glider | Lifeboat | Trawler | Cargo Plane | Spy Plane | Space Capsule

[vehicles-3 #1] Name a vehicle.
uncommon: Truck | Hovercraft | Tractor | Oil Tanker | Ship | Seaplane | Segway | Gyrocopter | Catamaran | Trireme | Icebreaker | Boat | Snowcat | Clipper | Yacht | Excavator | Paraglider | Man-of-war | Locomotive | Sailboat | Van | Monorail | Dhow | Bomber | Attack Helicopter | Moped | Steamboat | Container Ship | Bulldozer | Trolleybus | Biplane | Hydrofoil | Sloop | Brig | Stagecoach | Ferry | Fire Engine | Barge | Longship | Ambulance | Hearse | Monster Truck | Rickshaw | Police Car | Tugboat | Forklift | Kayak | Airliner | Hansom Cab | Scooter | Dinghy | Taxi | Snowmobile | Gondola | Bobsleigh | Canoe | Minesweeper | Houseboat | Carriage | Gunboat | Dump Truck | Coracle | Narrowboat | Jet Ski | Skateboard
rare: Microlight | Toboggan | Hang Glider | Wagon | Coach | Dune Buggy | Ketch | Minibus | Cart | Go-kart | Handcar | Cycle Rickshaw | Sled | Garbage Truck | Camper Van | Dragon Boat | Lunar Rover | Freight Train | Unicycle | Backhoe Loader | Speedboat | Tricycle | Tow Truck | Windsurfer | Road Roller | Drone | Air Ambulance | Grader | Sleigh | Cement Mixer | Tandem | Raft | Caravan | Bullock Cart | Subway | Rowing Boat | Paddleboard | Bullet Train | Pedalo | Cable Car | Fireboat | Punt | Junk | Quad Bike | Glider | Lifeboat | Armoured Car | Trawler | Golf Cart | Tanker Truck | Dirt Bike | Crane | Wheel Loader | Dog Sled | Cargo Plane | Spy Plane | Space Capsule

[vehicles-3 #2] Name a vehicle that doesn't travel on land.
uncommon: Lunar Module | Oil Tanker | Ship | Seaplane | Gyrocopter | Catamaran | Trireme | Icebreaker | Boat | Clipper | Yacht | Paraglider | Man-of-war | Sailboat | Dhow | Bomber | Attack Helicopter | Steamboat | Container Ship | Biplane | Hydrofoil | Sloop | Brig | Ferry | Barge | Longship | Tugboat | Kayak | Airliner | Dinghy | Gondola | Canoe
rare: Minesweeper | Houseboat | Gunboat | Coracle | Narrowboat | Jet Ski | Microlight | Hang Glider | Ketch | Dragon Boat | Speedboat | Windsurfer | Drone | Air Ambulance | Raft | Rowing Boat | Paddleboard | Pedalo | Fireboat | Punt | Junk | Glider | Lifeboat | Trawler | Cargo Plane | Spy Plane | Space Capsule

[vehicles-3 #3] Name a land vehicle.
uncommon: Hovercraft | Tractor | Segway | Snowcat | Excavator | Locomotive | Van | Monorail | Moped | Bulldozer | Trolleybus | Stagecoach | Fire Engine | Ambulance | Hearse | Monster Truck | Rickshaw | Police Car | Forklift | Hansom Cab | Scooter | Taxi | Snowmobile | Bobsleigh | Carriage | Dump Truck | Skateboard | Toboggan | Wagon | Coach | Dune Buggy | Minibus | Cart | Go-kart
rare: Handcar | Cycle Rickshaw | Sled | Garbage Truck | Camper Van | Lunar Rover | Freight Train | Unicycle | Backhoe Loader | Tricycle | Tow Truck | Road Roller | Grader | Sleigh | Cement Mixer | Tandem | Caravan | Bullock Cart | Subway | Bullet Train | Cable Car | Quad Bike | Armoured Car | Golf Cart | Tanker Truck | Dirt Bike | Crane | Wheel Loader | Dog Sled

[vehicles-3 #4] Name a military, emergency or construction vehicle.
uncommon: Tank | Cruiser | Armoured Personnel Carrier | Trireme | Excavator | Man-of-war | Bomber | Attack Helicopter | Bulldozer | Fire Engine | Longship | Ambulance | Police Car | Minesweeper | Gunboat
rare: Dump Truck | Backhoe Loader | Road Roller | Drone | Air Ambulance | Grader | Cement Mixer | Fireboat | Lifeboat | Armoured Car | Crane | Wheel Loader | Spy Plane

[vehicles-3 #5] Name a vehicle powered by people, animals or sails.
uncommon: Sailboat | Dhow | Sloop | Brig | Stagecoach | Longship | Rickshaw | Kayak | Hansom Cab | Gondola | Canoe | Carriage | Coracle | Skateboard | Wagon | Ketch | Cart
rare: Cycle Rickshaw | Dragon Boat | Unicycle | Tricycle | Windsurfer | Sleigh | Tandem | Bullock Cart | Rowing Boat | Paddleboard | Pedalo | Punt | Junk | Dog Sled
`;
export default tiers;
