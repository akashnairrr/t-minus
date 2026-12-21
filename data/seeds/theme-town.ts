// Seed answers for the open prompts of theme-town (see defineDay in data/puzzles/build.ts).
// Drafted offline by a model and pruned by hand; tiers on the scored prompts are model estimates.
const seeds = `
[#1] Name something you might see on a street.
Car
Bus
Bicycle | Bike
People | Person | Pedestrian
Dog
Traffic Light | Traffic Lights
Streetlight | Street Lamp | Lamp Post
Tree
Shop | Store
House
Road Sign | Sign | Street Sign
Pavement | Sidewalk | Footpath
Zebra Crossing | Pedestrian Crossing | Crosswalk
Bin | Rubbish Bin | Trash Can
Bench
Motorbike | Motorcycle
Taxi | Cab
Truck | Lorry
Police Car
Bus Stop
Cat
Pigeon
Postbox | Mailbox
Litter | Rubbish | Trash
Cyclist
@ uncommon
Van
Ambulance
Fire Engine | Fire Truck
Tram
Scooter
Auto Rickshaw | Tuk-tuk | Auto
Rickshaw
Skateboarder
Jogger | Runner
Police Officer | Policeman | Traffic Police
Busker | Street Performer
Beggar | Homeless Person
Tourist
Child | Children
Street Food Stall | Food Stall | Food Cart
Food Truck
Ice Cream Van
Market
Market Stall
Cafe
Restaurant
Bank
Pharmacy
Chemist
Supermarket
Hotel
Office
Office Building
Flats | Apartment Building | Apartment Block
Skyscraper
School
Church
Mosque
Temple
Statue
Fountain
Graffiti
Mural
Billboard | Advert
Poster
Pothole
Puddle
Manhole Cover | Manhole
Drain
Kerb | Curb
Roundabout
Traffic Jam | Traffic
Traffic Cone | Cone
Roadworks | Road Works
Speed Bump | Speed Breaker
Parking Meter
Parked Car
Fire Hydrant
Telephone Box | Phone Booth
Newsstand | Kiosk
Vending Machine
Cash Machine | ATM
Power Line | Telephone Wire
Fence
Wall
Hedge
Flower Pot
Flower
Leaf | Leaves
Cow
Rat
Crow
Squirrel
Bird
Pushchair | Stroller | Pram
Wheelchair
Umbrella
Queue
School Bus
Road Markings | Yellow Lines
Snow
@ rare
Fox
Monkey
Goat
Horse
Chicken
Camel
Elephant
Stray Dog
Dog Poo | Dog Poop
Chewing Gum
Cigarette Butt
Lost Glove
Sweet Wrapper
Plastic Bag
Shopping Trolley
Skip | Dumpster
Scaffolding
Crane
Digger
Road Sweeper
Street Cleaner
Garbage Truck | Bin Lorry
Bin Collector
Postman | Mail Carrier | Postwoman
Courier | Delivery Rider
Milk Float
Lollipop Lady | Crossing Guard
Traffic Warden
Taxi Rank
Bike Rack
Bike Lane
Charging Point | EV Charger
Speed Camera
CCTV Camera | Security Camera
Bollard
Barrier
Bridge
Metro Station | Subway Entrance
Tram Tracks
Alley
Junction | Crossroads | Intersection
Stop Sign
Cul-de-sac
Cobblestones | Cobbles
Blue Plaque
War Memorial | Memorial
Clock Tower
Shrine
Parade
Protest | Demonstration
Marathon
Wedding Procession
Funeral Procession
Hearse
Street Party
Festival
Carnival
Bunting
Christmas Lights
Hopscotch
Chalk Drawing
Street Artist
Living Statue
Shoe Shiner
Newspaper Seller
Fruit Seller
Balloon Seller
Flower Seller
Window Cleaner
Shop Window
Awning
Shopper
Limousine
Hot Dog Stand
Satellite Dish
Shoes on a Wire
Weeds
Moss
Shadow
Reflection
Sinkhole
# Added by pnpm prewarm
uncommon: Drone
uncommon: Balloon
rare: Kite
rare: Cloud
uncommon: Rain
uncommon: Ice
rare: Fog
rare: Dust
rare: Mud
uncommon: Grass
uncommon: Bush
rare: Brick
uncommon: Glass
uncommon: Broken Glass
uncommon: Bottle
uncommon: Tin Can | Can
uncommon: Beer Can
rare: Crisp Packet
uncommon: Coffee Cup
uncommon: Newspaper
rare: Coin
rare: Wallet
rare: Sock
rare: Shoe
uncommon: Face Mask
uncommon: Cigarette
rare: Chewing Gum | Gum
rare: Bird Poo
rare: Tarmac
rare: Asphalt
uncommon: Gutter
uncommon: Recycling Bin
uncommon: Bin Bag
rare: Mattress
uncommon: Scooter | Electric Scooter
uncommon: E-Scooter
uncommon: Moped
uncommon: Skateboard
rare: Horse and Cart
rare: Donkey
rare: Sheep
rare: Pig
rare: Hedgehog
rare: Snail
rare: Ant
rare: Butterfly
rare: Seagull
rare: Sparrow
rare: Magpie
rare: Duck
rare: Kangaroo
rare: Deer
rare: Raccoon
rare: Bull
rare: Buffalo
uncommon: Bus Driver
uncommon: Taxi Driver
uncommon: Soldier
uncommon: Security Guard
uncommon: Builder | Construction Worker
rare: Street Cleaner
uncommon: Dog Walker
uncommon: Musician
rare: Magician
uncommon: Clown
uncommon: Artist
uncommon: Photographer
rare: Celebrity
uncommon: Old Lady
obvious: Woman
uncommon: Man
uncommon: Baby
uncommon: Student
uncommon: Couple
uncommon: Crowd
rare: Thief
uncommon: Accident
uncommon: Car Crash
rare: Arrest
rare: Fireworks
rare: Snowman
rare: Pumpkin
uncommon: Santa
uncommon: Christmas Tree
uncommon: Flag
uncommon: Banner
uncommon: Neon Sign
uncommon: Shop Sign
uncommon: Door
uncommon: Window
uncommon: Balcony
uncommon: Stairs | Steps
uncommon: Gate
uncommon: Driveway
uncommon: Garage
uncommon: Garden
uncommon: Railings
uncommon: Speed Limit Sign
uncommon: Bus Lane
uncommon: Bus Shelter
uncommon: Parking Space
uncommon: Road Markings | Road Marking | White Lines
rare: Cat's Eye
uncommon: Tunnel
uncommon: Underpass
uncommon: Flyover
rare: Canal
uncommon: Park
uncommon: Parking Garage | Car Park
uncommon: Petrol Station
uncommon: Pub | Bar
uncommon: Baker | Bakery
uncommon: Butcher
uncommon: Bookshop
uncommon: Hairdresser | Salon
uncommon: Barber
uncommon: Library
uncommon: Museum
uncommon: Cinema
uncommon: Hospital
uncommon: Police Station
uncommon: Post Office
uncommon: Town Hall
rare: Castle
uncommon: Monument
uncommon: Smoke
rare: Flood

[#2] Name something people wait for.
Bus
Train
Taxi | Cab
Christmas
Birthday
Food
Doctor
Results | Exam Results | Test Results
Holiday | Vacation
Friend
Weekend
Lift | Elevator
Plane | Flight
Delivery | Parcel | Package
Summer
Pizza
Phone Call | Call
Payday | Salary | Wages
Baby
Traffic Light | Green Light
Dentist
Letter | Post | Mail
Coffee
Toilet
Bathroom
Love
@ uncommon
Haircut
Table | Restaurant Table
Bill
Waiter
Text | Text Message | Message
Email
Reply | Answer
News
Job Offer | Job
Interview
Promotion
Spring
Snow
Rain
Sunshine
Rainbow
Sunrise
Sunset
Monday Morning | Friday
Lunch
Dinner
Breakfast
Dessert
Tea
Kettle
Toast
Cake
Washing Machine | Laundry
Microwave
Paint
Nails
Ice Cream
Concert
Film | Movie
Show | TV Show
New Episode
New Season
Video Game | Game Release
New Phone
Album
Book
Football Match | Match | Game
World Cup
Olympics
Kick-off
Half-time
Final Whistle
Rollercoaster | Ride
Fireworks
New Year | New Year's Eve
Eid
Diwali
Easter
Halloween
Santa | Father Christmas | Santa Claus
Tooth Fairy
Wedding
Honeymoon
Boyfriend | Girlfriend | Partner
Date
Proposal
Kiss
Apology
Sale | Sales
Shop to Open | Opening Time
Queue
Checkout
Cash Machine | ATM
Passport
Visa
Luggage | Baggage | Suitcase
Boarding
Ferry
Boat
Tram
Ambulance
Nurse
Vet
Surgery | Operation
Medicine | Prescription
Vaccine
Exam
Graduation
School Holidays | End of Term
Home Time
Bell
Download
Website
Wi-Fi | Internet
Update
Computer
Retirement
Pension
Refund
Loan
Lottery Numbers | Lottery Results
Judge
Verdict
Election Results | Election
Harvest
Tide
Wave
Bedtime
Sleep
Morning
@ rare
Godot
Right Moment | Perfect Moment
Mr Right | Prince Charming | Soulmate
Miracle
Second Chance
Revenge
Justice
Peace
Freedom
Change
Apocalypse | End of the World
Aliens
Judgement Day
Messiah
Bake | Bread to Rise
Bread | Dough
Wine
Cheese
Fruit | Fruit to Ripen
Avocado
Seeds | Seeds to Grow
Flowers | Cherry Blossom
Butterfly
Fish | Fish to Bite
Egg | Egg to Hatch
Puppy
Monsoon
Low Tide
Eclipse | Solar Eclipse
Northern Lights
Comet | Halley's Comet
Shooting Star
Full Moon
Eureka Moment | Inspiration
Punchline
Echo
Thunder
Applause
Encore
Curtain | Curtain Call
Cue
Starting Pistol | Start Gun
Pit Stop
Penalty
Referee | VAR
Autograph
Celebrity
Driving Test
Driving Licence
Plumber
Electrician
Builder
Mechanic
Bridge
Parking Space
Petrol
Trains to Pass | Level Crossing
School Bus
Report Card
University Offer
Transplant | Organ Donor
Parole
Inheritance
Discount
Black Friday
Restock
Bus Driver
Tour Guide
Sauna
Hot Water
Shower
Oven
Jelly
Glue
Hair Dye
Photo
Bubble Tea
# Added by pnpm prewarm
obvious: Bus
obvious: Coach
uncommon: Uber
obvious: Metro
obvious: Subway
obvious: Underground Train | Tube
uncommon: New Car
uncommon: Cruise
uncommon: Trip
uncommon: Bank Holiday
uncommon: Snow Day
uncommon: Winter
uncommon: Sun
uncommon: Good Weather
uncommon: Storm
uncommon: Rain | Rain to Stop
uncommon: Mango Season
uncommon: Football Season
uncommon: Season Finale
uncommon: Next Episode
uncommon: Trailer
uncommon: Premiere
uncommon: Sequel
uncommon: Next Book
rare: GTA 6
uncommon: iPhone | New iPhone
uncommon: Concert Tickets
uncommon: Ticket
rare: Taylor Swift
uncommon: Band
uncommon: Interval
uncommon: Popcorn
uncommon: Loading Screen
uncommon: Page Load | Page to Load
uncommon: Phone Charge | Phone to Charge
uncommon: Battery
uncommon: Signal
uncommon: Customer Service
uncommon: Call Back
uncommon: Text | Message | WhatsApp Message
uncommon: Reply | Email Reply
uncommon: Acceptance Letter
obvious: Results | Blood Test Results
uncommon: Pregnancy Test
uncommon: Due Date
uncommon: Birth
uncommon: Grandchild
uncommon: Birthday Party
uncommon: Birthday Cake
uncommon: Party
uncommon: Presents
uncommon: Christmas Present
obvious: Christmas | Christmas Day
obvious: Thanksgiving
uncommon: Lunar New Year
uncommon: Holi
rare: Iftar
uncommon: Hanukkah
obvious: Valentine's Day
uncommon: Midnight
uncommon: Night
rare: Tomorrow
rare: Future
uncommon: Monday
uncommon: Saturday
uncommon: End Of Work
uncommon: Break Time
uncommon: Lunch Break
uncommon: Beer
uncommon: Drink
uncommon: Takeaway
uncommon: Curry
uncommon: Burger
uncommon: Chips
uncommon: Water To Boil
uncommon: Rice
uncommon: Turkey
uncommon: Barbecue
uncommon: Cookies
uncommon: Cake | Cake to Bake
uncommon: Kettle | Kettle to Boil
rare: Paint to Dry
uncommon: Nails | Nails to Dry
uncommon: Bath
uncommon: Seat
uncommon: Parking Spot
uncommon: Traffic Jam | Traffic
uncommon: Ship
uncommon: Rescue
uncommon: Fire Engine
uncommon: Police
uncommon: Help
rare: Hero
rare: Batman
uncommon: Cure
obvious: Appointment
obvious: Doctor | Doctor's Appointment
rare: Heart Transplant
rare: Death
rare: Heaven
rare: Jesus
rare: God
rare: World Peace
uncommon: Idea
rare: Opportunity
rare: Second Chance | Chance
uncommon: Turn
uncommon: My Turn
uncommon: Luck
uncommon: Good News
uncommon: Lottery Win
uncommon: Money
uncommon: Pay Rise
uncommon: Bonus
uncommon: House
uncommon: Trial
rare: Divorce
uncommon: Engagement
uncommon: Ring
uncommon: Wife
uncommon: Husband
uncommon: Child | Children
uncommon: Mum
uncommon: Dad
uncommon: Dog
uncommon: Cat
uncommon: Baby to Sleep
rare: First Word
uncommon: Teacher
uncommon: Boss
uncommon: Bell | Bell to Ring
uncommon: School
uncommon: Grades
uncommon: Degree
uncommon: Bite
uncommon: Star
uncommon: Meteor Shower
uncommon: Moon
uncommon: Bride
rare: Hair To Grow
uncommon: Plant | Plants to Grow

[#4] Name something you can climb.
Tree
Mountain
Ladder
Stairs | Staircase | Steps
Wall
Rope
Hill
Climbing Frame | Jungle Gym | Monkey Bars
Fence
Mount Everest | Everest
Rock
Cliff
Tower
Roof
Rock Wall | Climbing Wall
Gate
Pole
Building
Volcano
Slide
Stepladder
@ uncommon
Skyscraper
Eiffel Tower
Kilimanjaro | Mount Kilimanjaro
Mount Fuji
K2
Mont Blanc
Matterhorn
Ben Nevis
Snowdon | Yr Wyddfa
Table Mountain
Denali
Uluru
Glacier
Iceberg
Ice Wall | Frozen Waterfall
Boulder
Sand Dune | Dune
Bridge
Sydney Harbour Bridge
Pyramid
Statue
Statue of Liberty
Lighthouse
Bell Tower | Church Tower
Leaning Tower of Pisa | Tower of Pisa
Big Ben
Scaffolding
Crane
Balcony
Drainpipe
Chimney
Fire Escape
Escalator
Hedge
Palm Tree | Coconut Tree
Oak Tree
Apple Tree
Branch
Vine
Beanstalk
Greased Pole
Flagpole
Lamp Post
Telephone Pole
Bunk Bed
Bed
Sofa | Couch
Chair
Table
Cupboard
Wardrobe
Bookshelf
Shelf
Kitchen Counter
Cot | Crib
High Chair
Rope Ladder
Cargo Net | Net
Treehouse
Loft | Attic
Career Ladder | Corporate Ladder
Social Ladder
Property Ladder
Rankings | League Table
Charts | Music Charts
Haystack | Hay Bale
Truck
Bus
Tractor
Car
Tank
Horse
Elephant
Camel
Dad | Parent
Shoulders
@ rare
Aconcagua
Annapurna
Kangchenjunga
Lhotse
Nanga Parbat
Mount Elbrus
Mount Cook | Aoraki
Mount Kenya
Mount Sinai
Mount Olympus
Mount Etna
Vesuvius
Mount Rainier
Mount Whitney
Half Dome
El Capitan
Eiger
Sugarloaf Mountain
Adam's Peak
Machu Picchu
Great Wall of China
Burj Khalifa
Empire State Building
Mayan Temple
Angkor Wat
Pillar
Obelisk
Monument
Windmill
Wind Turbine
Water Tower
Pylon
Radio Mast
Mast | Ship's Mast
Rigging
Crow's Nest
Ship
Silo
Dam
Diving Board
Human Pyramid
Mallakhamb
Totem Pole
Maypole
Pommel Horse
Parallel Bars
Doorway | Door Frame
Curtain
Christmas Tree
Cat Tree | Cat Tower
Giant Sequoia | Redwood
Banyan Tree
Ivy
Trellis
Slope
Ravine
Canyon
Crevasse
Via Ferrata
Ridge
Summit | Peak
Snowdrift
Snowbank
Anthill
Rubble
Scrap Heap | Rubbish Heap
Barricade
Embankment
Turnstile
Goalpost
Basketball Hoop
Bleachers
Stage
Pulpit
Ziggurat
Castle
Battlements
Rapunzel's Hair
Spider Web
Stairway to Heaven
# Added by pnpm prewarm
uncommon: Cactus
uncommon: Bamboo
obvious: Tree | Pine Tree | Cherry Tree | Tree Trunk
uncommon: Mango Tree
uncommon: Log
uncommon: Box
uncommon: Crate
uncommon: Van
uncommon: Fire Engine
uncommon: Train
uncommon: Plane | Airplane
uncommon: Boat
uncommon: Motorbike
uncommon: Dog
uncommon: Donkey
uncommon: Giraffe
uncommon: Gorilla
uncommon: Back
uncommon: Bookcase
uncommon: Chest of Drawers
rare: Desk
uncommon: Stool
uncommon: Bench
uncommon: Window
uncommon: Ledge
uncommon: Garage
uncommon: Shed
uncommon: House
uncommon: Church
uncommon: Cathedral
rare: Minaret
uncommon: Temple
uncommon: Fort
uncommon: Palace
uncommon: Turret
uncommon: Golden Gate Bridge
uncommon: Ferris Wheel
uncommon: Bouncy Castle
uncommon: Assault Course
obvious: Rope | Gym Rope
rare: Cable
uncommon: Electricity Pole
uncommon: Radio Tower
uncommon: Tokyo Tower
uncommon: CN Tower
uncommon: The Shard
rare: Taipei 101
rare: Petronas Towers
uncommon: Chrysler Building
rare: Space Needle
uncommon: Arc de Triomphe
rare: Taj Mahal
uncommon: Great Pyramid of Giza | Great Pyramid
rare: Christ the Redeemer
obvious: Wall | Castle Wall | Garden Wall | Brick Wall
uncommon: Pipe
rare: Scafell Pike
rare: Arthur's Seat
uncommon: Alps
uncommon: Himalayas
uncommon: Andes
uncommon: Rocky Mountains | Rockies
uncommon: Dolomites
rare: Mount Ararat
rare: Mount Kinabalu
rare: Mount Kosciuszko
rare: Mauna Kea
rare: Makalu
rare: Cho Oyu
rare: Chimborazo
rare: Cotopaxi
rare: Popocatepetl
rare: Krakatoa
uncommon: Ayers Rock
uncommon: Rock Face
rare: Waterfall
uncommon: Mound
uncommon: Terrace
uncommon: Career Ladder | Career
uncommon: Leaderboard
uncommon: Podium
uncommon: Cannon
uncommon: Stair Climber | Stairmaster | Stair Machine

[#5] Name something with a door.
House
Car
Fridge | Refrigerator
Room
Oven
Wardrobe | Closet
Cupboard | Cabinet
Shop | Store
School
Bus
Train
Microwave
Washing Machine
Lift | Elevator
Building
Garage
Shed
Bank
Office
Hotel
Aeroplane | Airplane | Plane
Church
Bathroom
Bedroom
Kitchen
Shower
Toilet
@ uncommon
Flat | Apartment
Castle
Palace
Hospital
Library
Museum
Restaurant
Cafe
Pub | Bar
Supermarket
Cinema
Theatre | Theater
Mosque
Temple
Barn
Stable
Greenhouse
Cabin
Cottage
Bungalow
Mansion
Villa
Hut
Igloo
Caravan
Camper Van | Campervan | Motorhome
Tent
Treehouse
Doll's House | Dollhouse
Playhouse
Kennel | Doghouse
Cage | Birdcage
Rabbit Hutch
Chicken Coop | Henhouse
Freezer
Dishwasher
Tumble Dryer
Safe
Vault
Locker
Van
Taxi | Cab
Truck | Lorry
Police Car
Ambulance
Limousine
Helicopter
Ship
Submarine
Tram
Underground Train | Tube | Subway Train
Prison Cell | Cell
Prison | Jail
Police Station
Fire Station
Airport
Train Station
Shopping Centre | Mall
Factory
Warehouse
Skyscraper
Phone Box | Phone Booth
Portable Toilet | Portaloo
Changing Room
Classroom
Corridor
Basement | Cellar
Attic
Pantry | Larder
Conservatory
Balcony
Garden
Courtyard
Fireplace
Wood Burner | Stove
Advent Calendar
Bookcase
Medicine Cabinet
Gym
Stadium
@ rare
Tardis
Narnia
Hobbit Hole
Space Shuttle | Spaceship
International Space Station
Cable Car
Ski Lodge
Lighthouse
Windmill
Yurt
Teepee
Bunker
Bank Vault
Panic Room
Nuclear Shelter
Tomb
Mausoleum
Crypt
Pyramid
Saloon
Barber | Barber Shop
Baker | Bakery
Butcher
Pharmacy
Launderette | Laundromat
Embassy
Courthouse
Town Hall
Parliament
White House
10 Downing Street | Downing Street
Monastery
Synagogue
Gurdwara
Pagoda
Cathedral
Observatory
Planetarium
Aquarium
Horsebox | Horse Trailer
Cuckoo Clock
Grandfather Clock
Filing Cabinet
Display Case
Vending Machine
Pizza Oven
Kiln
Furnace
Boiler
Incubator
Sauna
Steam Room
Telephone Exchange
Recording Studio
Photo Booth
Confessional | Confession Box
Voting Booth
Ticket Booth
Hamster Cage
Cat Carrier
Aviary
Beehive
Catacombs
Dungeon
Secret Passage
Escape Room
Haunted House
Gingerbread House
Lego House
Car Wash
Garden Gate
Refrigerated Truck
Tank
Racing Car
Fire Engine | Fire Truck
Hearse
School Bus
Double-decker Bus
Ferry
Yacht
Houseboat
Riad
Haveli
Log Cabin
Stage Set
Game Show
Opportunity
Wine Cooler | Wine Fridge
Fuse Box
Electricity Meter
# Added by pnpm prewarm
uncommon: Chest
uncommon: Drawer
uncommon: Sideboard
uncommon: TV Cabinet
uncommon: Bathroom Cabinet
uncommon: Wine Cabinet
obvious: Cupboard | Airing Cupboard
obvious: Wardrobe | Walk-in Wardrobe
obvious: Room | Utility Room | Living Room | Dining Room | Guest Room
uncommon: Lounge
uncommon: Hallway
uncommon: Study
uncommon: Home Office
uncommon: Nursery
rare: En Suite
uncommon: Porch
uncommon: Summer House
uncommon: Workshop
uncommon: Studio
uncommon: Penthouse
uncommon: Townhouse
uncommon: Farmhouse
uncommon: Farm
uncommon: Manor House
uncommon: Beach Hut
uncommon: Lodge
uncommon: Chalet
uncommon: Hostel
uncommon: Motel
uncommon: Inn
uncommon: Spa
uncommon: Arena
uncommon: Concert Hall
uncommon: Nightclub
uncommon: Casino
uncommon: Arcade
uncommon: Zoo
uncommon: Stable | Horse Stable
uncommon: Horse Box
uncommon: Cage | Animal Cage
obvious: Oven | Microwave Oven
obvious: Fridge | Mini Fridge
uncommon: Washer
uncommon: Dryer
uncommon: Printer
uncommon: Jet
uncommon: Rocket
rare: Spacecraft
rare: UFO
uncommon: Coach
obvious: Bus | Minibus
uncommon: Cruise Ship
uncommon: Lifeboat
uncommon: Subway
uncommon: Metro
uncommon: Bullet Train
uncommon: Monorail
uncommon: Gondola
rare: Ferris Wheel
uncommon: Tractor
uncommon: Excavator
uncommon: Ice Cream Van
uncommon: Food Truck
uncommon: Jeep
uncommon: Suv
uncommon: Carriage
rare: Batmobile
rare: DeLorean
rare: Doctor Who
rare: Hogwarts
rare: Death Star
rare: Millennium Falcon
rare: Monsters Inc
uncommon: Palace | Buckingham Palace
rare: Taj Mahal
rare: Vatican
uncommon: Notre-Dame
uncommon: Pentagon
uncommon: Empire State Building
uncommon: Louvre
rare: Tower of London
uncommon: Cave
uncommon: Jail Cell
uncommon: Doctor's Surgery
uncommon: Dentist
uncommon: Clinic
uncommon: Veterinary Clinic
uncommon: Operating Theatre
uncommon: Morgue
uncommon: Abbey
uncommon: Chapel
uncommon: Shrine
uncommon: University
uncommon: College
uncommon: Post Office
uncommon: Hairdresser | Salon
uncommon: Bookshop
uncommon: Fitting Room
uncommon: Petrol Station
uncommon: Bus Station
uncommon: Train Carriage
uncommon: Fence
uncommon: Gate
rare: Secret Garden
rare: Barbie House
rare: Wendy House
uncommon: Birdhouse | Bird House
rare: Hell

[#6] Name a place in town where you can buy something.
Supermarket | Grocery Store | Grocer
Shop | Store
Market | Street Market
Shopping Centre | Mall | Shopping Mall
Bakery | Baker
Butcher | Butcher Shop
Greengrocer | Fruit Shop | Vegetable Shop
Fishmonger | Fish Market
Pharmacy | Drugstore
Chemist
Bookshop | Bookstore
Newsagent
Newsstand | Kiosk
Corner Shop | Convenience Store | Bodega
Kirana Store | Kirana
Off-licence | Liquor Store | Bottle Shop
Department Store
Clothes Shop | Clothing Store | Boutique
Shoe Shop | Shoe Store
Jeweller | Jewellery Shop | Jewelry Store
Toy Shop | Toy Store
Sports Shop | Sporting Goods Store
Electronics Shop | Electronics Store
Phone Shop
Computer Shop
Hardware Store | Hardware Shop
DIY Store | Home Improvement Store
Furniture Shop | Furniture Store
Garden Centre
Florist | Flower Shop
Pet Shop | Pet Store
Gift Shop | Souvenir Shop
Card Shop
Stationery Shop | Stationer
Art Shop | Art Supply Store
Art Gallery | Gallery
Antique Shop
Charity Shop | Thrift Store | Thrift Shop | Op Shop
Second-hand Shop | Vintage Shop
Pawnbroker | Pawn Shop
Flea Market
Car Boot Sale | Garage Sale | Yard Sale
Auction House | Auction
Farmers' Market
Christmas Market
Night Market
Bazaar | Souk
Music Shop | Record Shop | Record Store
Instrument Shop
Video Game Shop | Game Shop
Comic Shop
Bike Shop | Bicycle Shop
Car Dealership | Car Showroom | Car Dealer
Petrol Station | Gas Station | Petrol Pump
Garage
Optician
Perfume Shop
Beauty Shop | Cosmetics Shop
Hairdresser | Hair Salon | Salon
Barber | Barber Shop
Nail Salon | Nail Bar
Spa
Tattoo Parlour | Tattoo Studio
Cafe | Coffee Shop
Tea Shop | Tea Room | Tea Stall
Restaurant
Fast Food Restaurant
Takeaway
Food Court
Canteen | Cafeteria
Diner
Bistro
Brasserie
Steakhouse
Buffet
Pub
Bar
Wine Bar
Nightclub | Club
Brewery
Winery
Fish and Chip Shop | Chippy | Chip Shop
Pizzeria | Pizza Place
Burger Bar | Burger Joint
Kebab Shop
Sandwich Shop | Sandwich Bar
Noodle Bar | Ramen Shop
Sushi Bar | Sushi Restaurant
Curry House | Indian Restaurant
Chinese Restaurant
Taqueria | Taco Stand
Tapas Bar
Ice Cream Shop | Ice Cream Parlour | Gelateria
Ice Cream Van | Ice Cream Truck
Juice Bar
Bubble Tea Shop
Sweet Shop | Candy Store
Chocolate Shop
Cake Shop | Patisserie
Doughnut Shop | Donut Shop
Bagel Shop
Delicatessen | Deli
Cheese Shop | Cheesemonger
Spice Shop
Health Food Shop
Food Truck
Food Stall | Street Food Stall
Hot Dog Stand
Vending Machine
Cinema | Movie Theatre
Theatre | Theater
Concert Hall
Museum
Zoo
Stadium
Swimming Pool
Gym
Bowling Alley
Arcade
Train Station | Railway Station
Bus Station
Metro Station | Subway Station
Airport
Port | Ferry Terminal
Ticket Office
Post Office
Bank
Travel Agent | Travel Agency
Estate Agent | Real Estate Agency
Currency Exchange | Bureau de Change
Betting Shop
Casino
Hotel
Hostel
Launderette | Laundromat
Dry Cleaner
Tailor
Cobbler | Shoe Repair Shop
Locksmith
Print Shop | Copy Shop
Photo Shop | Photography Studio
Fabric Shop | Haberdashery
Wool Shop | Craft Shop
Wedding Shop | Bridal Shop
Hat Shop
Sock Shop
Bag Shop
Lingerie Shop
Baby Shop
Party Shop
Costume Shop | Fancy Dress Shop
Lighting Shop
Kitchen Shop
Carpet Shop
Bed Shop
Appliance Store
Paint Shop
Timber Yard
Builders' Merchant
Pound Shop | Dollar Store
Discount Store
Duty Free Shop | Duty Free
Outlet Store | Factory Outlet
Wholesaler | Cash and Carry
Superstore | Hypermarket
Tobacconist
Vape Shop
Hospital
Clinic
Vet
Dentist
School
Library
Farm Shop
Workshop
Hammam
Karaoke Bar
Internet Cafe
Escape Room
Funfair | Fair
Theme Park | Amusement Park
Aquarium
Festival
Food Market
Antiques Market
Skate Shop
Surf Shop
Ski Shop
Fishing Shop | Tackle Shop
Camping Shop | Outdoor Shop
Uniform Shop
Religious Shop
Magic Shop
Trophy Shop
Model Shop
Gun Shop
Plant Shop
IKEA
McDonald's
Starbucks
KFC
Subway
Burger King
Pizza Hut
Domino's
Walmart
Tesco
Aldi
Lidl
Carrefour
7-Eleven
Costco
H&M
Zara
Uniqlo
Primark
Decathlon
Apple Store
Lego Store
Town Square
Shopping Street | High Street
Parking Garage | Car Park
Toll Booth
Souvenir Stand
Lemonade Stand
# Added by pnpm prewarm
Warehouse
Tuck Shop
General Store
Mini Market
Minimart
Supermarket | Grocery Store | Grocery | Chinese Supermarket
Grocery Shop
Organic Shop
Asian Supermarket
Butcher | Halal Butcher
Wet Market
Seafood Market
Flower Market
Market | Sunday Market
Craft Fair
Book Fair
Jumble Sale
Second-Hand Bookshop
Museum Shop
Hotel Bar
Pub | Bar | Rooftop Bar
Cocktail Bar
Sports Bar
Beer Garden
Distillery
Inn
Tavern
Service Station
Salad Bar
Smoothie Bar
Milk Bar
Dessert Parlour
Creperie
Pie Shop
Baker | Bakery | Bread Shop
Sweet Stall
Paan Shop
Dhaba
Izakaya
Thai Restaurant
Restaurant | Italian Restaurant | Mexican Restaurant
Pizza Shop
Chicken Shop
Burger Van
Coffee Van
Coffee Stand
Tea House
Cat Cafe
Bike Rental
Car Rental
Car Wash
Tyre Shop
Mechanic
Army Surplus Store
Hobby Shop
Board Game Cafe
Joke Shop
Fireworks Shop
Candle Shop
Soap Shop
Pottery Shop
Curtain Shop
Tile Shop
Electrical Shop
Camera Shop
Repair Shop
Watch Shop
Gold Shop
Piercing Studio
Tanning Salon
Massage Parlour
Beauty Salon
Wig Shop
Herbalist
Magazine Stand
Lottery Shop
Bingo Hall
Bookmaker | Bookies
Ticket Machine
Ticket Booth
Box Office
Taxi Rank
Tourist Office
Pier
Times Square
Harrods
Macy's
Marks and Spencer
John Lewis
Boots
CVS
Walgreens
Target
Best Buy
Home Depot
Argos
Sainsbury's
Asda
Morrisons
Waitrose
Co-op
Spar
Trader Joe's
Whole Foods
Coles
Woolworths
Shoprite
Big Bazaar
D-Mart
Familymart
Lawson
Muji
Daiso
Sephora
Lush
Nike Store
Foot Locker
Gap
Next
Gucci
Waterstones
Barnes and Noble
Gamestop
Greggs
Costa Coffee | Costa
Nando's
Wendy's
Taco Bell
Dunkin' Donuts
Tim Hortons
Five Guys
Chipotle
Jollibee

[#7] Name a job someone might do in a town or city.
Teacher
Doctor
Nurse
Police Officer | Policeman | Policewoman | Cop
Firefighter | Fireman
Bus Driver
Taxi Driver | Cab Driver
Train Driver
Tram Driver
Lorry Driver | Truck Driver
Delivery Driver | Courier | Delivery Person
Shopkeeper
Shop Assistant | Sales Assistant | Salesperson
Cashier
Shelf Stacker
Waiter | Waitress | Server
Chef | Cook
Barista
Bartender | Barman
Baker
Butcher
Fishmonger
Greengrocer
Florist
Pharmacist
Chemist
Hairdresser | Hairstylist
Barber
Beautician
Nail Technician
Tattoo Artist
Postman | Mailman | Postal Worker | Postwoman
Street Cleaner | Street Sweeper
Bin Collector | Binman | Garbage Collector | Refuse Collector
Cleaner | Janitor
Caretaker
Window Cleaner
Builder | Construction Worker
Bricklayer | Mason
Carpenter | Joiner
Plumber
Electrician
Painter | Decorator | House Painter
Roofer
Plasterer
Tiler
Welder
Crane Operator
Architect
Engineer | Civil Engineer
Surveyor
Town Planner | Urban Planner | City Planner
Mechanic
Factory Worker
Office Worker
Secretary | Receptionist
Accountant
Banker | Bank Teller
Lawyer | Solicitor | Attorney
Barrister
Judge
Paralegal
Politician
Mayor
Councillor
Civil Servant
Social Worker
Librarian
Museum Guide | Tour Guide
Curator
Journalist | Reporter
Editor
Photographer
Newsreader | News Anchor
Radio Presenter | Radio Host | DJ
Actor | Actress
Musician
Singer
Dancer
Artist
Writer | Author
Busker | Street Performer
Clown
Magician
Comedian
Film Director | Director
Designer | Graphic Designer
Fashion Designer
Interior Designer
Tailor | Seamstress
Cobbler | Shoemaker
Jeweller
Optician | Optometrist
Dentist
Surgeon
Vet | Veterinarian
Paramedic | Ambulance Driver
Midwife
Physiotherapist
Psychologist | Therapist
Psychiatrist
Counsellor
Carer | Caregiver
Childminder | Nanny | Babysitter
Nursery Worker
Teaching Assistant
Headteacher | Principal
Professor | Lecturer
Tutor
Driving Instructor
Swimming Teacher | Swimming Instructor
Lifeguard
Fitness Instructor | Personal Trainer
Yoga Teacher
Sports Coach
Coach
Footballer | Soccer Player
Referee
Security Guard
Bouncer | Doorman
Traffic Warden | Parking Attendant
Lollipop Lady | Crossing Guard
Detective
Prison Officer | Prison Guard
Soldier
Estate Agent | Real Estate Agent
Travel Agent
Insurance Agent
Stockbroker | Trader
Economist
Consultant
Manager
Chief Executive | CEO
Entrepreneur
Human Resources Manager | Recruiter
Salesman
Marketing Manager
Software Engineer | Programmer | Software Developer | Developer | Coder
Web Designer | Web Developer
Data Scientist | Data Analyst
IT Technician
Scientist
Lab Technician
Researcher
Translator
Interpreter
Hotel Manager
Hotel Porter | Porter
Housekeeper | Maid
Concierge
Dishwasher | Kitchen Porter
Pizza Delivery Driver
Street Food Vendor | Street Vendor
Market Trader | Stallholder
Ice Cream Seller | Ice Cream Man
Newspaper Seller
Fruit Seller
Milkman
Rickshaw Driver | Auto Driver
Chauffeur
Pilot
Flight Attendant | Air Hostess | Cabin Crew
Air Traffic Controller
Ticket Inspector | Conductor
Station Master
Bike Messenger
Uber Driver
Gardener | Landscaper
Park Ranger | Park Keeper
Tree Surgeon
Dog Walker
Dog Groomer
Zookeeper
Pest Controller | Exterminator
Locksmith
Chimney Sweep
Undertaker | Funeral Director
Priest | Vicar | Pastor
Imam
Rabbi
Monk
Nun
Charity Worker
Volunteer
Call Centre Worker | Call Center Agent
Telemarketer
Warehouse Worker
Forklift Driver
Removal Man | Mover
Dry Cleaner
Laundry Worker
Upholsterer
Glazier
Gas Engineer
Road Worker
Sewage Worker
Meter Reader
Petrol Station Attendant
Car Salesman
Car Washer
Valet
Shoe Shiner
Events Planner | Event Planner | Wedding Planner
Makeup Artist
Model
Influencer
YouTuber
Blogger
Animator
Illustrator
Sound Engineer
Stagehand
Usher
Projectionist
Casino Dealer | Croupier
Spy
Diplomat | Ambassador
Statistician
Radiographer
Dietitian | Nutritionist
Dermatologist
Paediatrician | Pediatrician
General Practitioner | GP
Pathologist
Auctioneer
Pawnbroker
Antiques Dealer
Bookseller
Tobacconist
Brewer
Butler
Cartoonist
Coroner
Notary
Customs Officer
Tax Inspector | Tax Collector
Health Inspector
# Added by pnpm prewarm
President
Prime Minister
Governor
Member of Parliament | MP
Minister
Bishop
Blacksmith
Watchmaker
Goldsmith
Potter
Sculptor
Dressmaker
Printer
Poet
Playwright
Screenwriter
Novelist
Copywriter
Publisher
Critic
Television Presenter | TV Presenter
Weatherman
Meteorologist
Cameraman
Film Producer
Producer
Choreographer
Ballet Dancer
Opera Singer
Composer
Pianist
Guitarist
Drummer
Music Teacher
Dance Teacher
Teacher | Art Teacher | PE Teacher | Maths Teacher | English Teacher | Primary School Teacher
School Nurse
Dinner Lady
Life Coach
Speech Therapist
Occupational Therapist
Massage Therapist
Chiropractor
Podiatrist
Orthodontist
Dental Hygienist
Anaesthetist
Cardiologist
Neurologist
Gynaecologist
Brain Surgeon
Hospital Porter
Healthcare Assistant
Care Worker
Support Worker
Youth Worker
Probation Officer
Private Investigator
Forensic Scientist
Sheriff
Traffic Officer
Border Guard
Archivist
Archaeologist
Historian
Biologist
Physicist
Mathematician
Landscape Gardener
Landscape Architect
Bus Conductor
Train Guard
Ticket Seller
Van Driver
Bin Collector | Binman | Bin Man | Garbage Collector | Garbage Man
Dustman
Road Sweeper
Sanitation Worker
Handyman
Apprentice
Intern
Labourer
Scaffolder
Digger Driver
Foreman
Project Manager
Property Developer
Landlord
Letting Agent
Bank Manager
Financial Advisor
Auditor
Bookkeeper
Investment Banker
Business Owner
Businessman
Office Manager
Personal Assistant
Clerk
Administrator
HR Officer
Store Manager
Shopkeeper | Shop Owner
Checkout Assistant
Paperboy
Courier | Delivery Rider | Deliveroo Rider
Pizza Chef
Sushi Chef
Pastry Chef
Chocolatier
Sommelier
Publican
Restaurant Owner
Restaurant Manager
Fast Food Worker
Chai Wallah
Dabbawala
Dhobi
Rickshaw Puller
Vegetable Seller
Fortune Teller
Astrologer
Street Artist
Juggler
Mime Artist
Puppeteer
Football Manager
Boxer
Wrestler
Athlete
Cricketer
Basketball Player
Racing Driver
Gym Instructor
Personal Shopper
Stylist
Tattooist
Make-Up Artist
Fashion Model
Magistrate
Bailiff
Game Designer
App Developer
UX Designer
Network Engineer
Hacker
IT Support Technician | IT Support
AI Engineer
Product Manager
Social Media Manager
Content Creator
Streamer
Podcaster
Wedding Photographer
Caterer
Children's Entertainer
Telephone Engineer
Car Mechanic
Bike Mechanic
Tow Truck Driver
Parking Inspector
Dog Trainer
Veterinary Nurse | Vet Nurse
Baggage Handler
Bodyguard
Gravedigger
`;
export default seeds;
