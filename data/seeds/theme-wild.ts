// Seed answers for the open prompts of theme-wild (see defineDay in data/puzzles/build.ts).
// Drafted offline by a model and pruned by hand; tiers on the scored prompts are model estimates.
const seeds = `
[#1] Name an animal with spots or stripes.
Zebra
Tiger
Leopard
Cheetah
Giraffe
Jaguar
Ladybug
Dalmatian
Bee
Wasp
Bumblebee
Hornet
Hyena
Skunk
Clownfish
Tabby Cat | Tabby
Snow Leopard
Badger
Raccoon
Cow
Fawn
Chipmunk
Okapi
Tiger Shark
Whale Shark
Lionfish
@ uncommon
Spotted Hyena
Striped Hyena
Ocelot
Serval
Margay
Bengal Cat
Leopard Cat
Clouded Leopard
Bengal Tiger
Siberian Tiger
Sumatran Tiger
Leopard Gecko
Leopard Seal
Leopard Shark
Zebra Shark
Spotted Eagle Ray
Angelfish
Butterflyfish
Moorish Idol
Zebrafish | Zebra Danio
Tiger Barb
Pufferfish
Brown Trout
Rainbow Trout
Mackerel
Striped Bass
Tiger Snake
Garter Snake
Coral Snake
Banded Krait
Corn Snake
Gila Monster
Fire Salamander
Poison Dart Frog
Leopard Frog
Spotted Salamander
Tiger Salamander
Monarch
Swallowtail
Tiger Moth
Leopard Moth
Zebra Longwing
Yellowjacket
Hoverfly
Red Admiral
Peacock Butterfly
Holstein Cow | Holstein
Appaloosa
Pinto Horse | Pinto
Chital | Spotted Deer | Axis Deer
Sika Deer
Bongo
Kudu
Nyala
Genet
Civet
African Wild Dog
Ring-tailed Lemur
Thylacine | Tasmanian Tiger
Numbat
Quoll | Spotted Quoll
Zebra Finch
Guineafowl
Great Spotted Woodpecker
Starling
Snowy Owl
Barred Owl
Song Thrush
Hoopoe
Tiger Beetle
Tiger Prawn | Tiger Shrimp
Moray Eel
Leopard Tortoise
Grevy's Zebra
@ rare
Kodkod
Oncilla
Geoffroy's Cat
Marbled Cat
Rusty-spotted Cat
Fishing Cat
Aardwolf
Banded Mongoose
Zorilla | Striped Polecat
Striped Possum
Banded Linsang | Linsang
Spotted Linsang
Tiger Quoll
Zebra Duiker
Quagga
Mountain Zebra
Spotted Skunk
Tapir
Zebra Mussel
Mandarinfish | Mandarin Dragonet
Harlequin Shrimp
Spotted Boxfish
Clown Triggerfish
Zebra Moray
Atlantic Spotted Dolphin | Spotted Dolphin
Striped Dolphin
Tokay Gecko
Milk Snake
Kingsnake
Sea Krait | Banded Sea Krait
Wobbegong
Spotted Ratfish
Leopard Pleco
Spotted Gar
Spotted Owlet
Spotted Sandpiper
Spotted Flycatcher
Zebra Dove
Spotted Dove
Tiger Heron
Leopard Slug
Tiger Swallowtail
Painted Lady
Owl Butterfly
Seven-spot Ladybird
Spotted Lanternfly
Cinnabar Moth
Burnet Moth | Six-spot Burnet
Zebra Spider
Wasp Spider
Fire-bellied Toad
Colorado Potato Beetle
# Added by pnpm prewarm
uncommon: Snake
uncommon: Frog
uncommon: Butterfly
uncommon: Moth
obvious: Cat
uncommon: Spider
uncommon: Beetle
uncommon: Lizard
uncommon: Stingray | Ray
uncommon: Woodpecker
uncommon: Trout
obvious: Jaguar | Jaguar Cat
obvious: Tabby Cat | Striped Cat
uncommon: Ginger Cat
uncommon: Calico Cat
uncommon: Zebrafish | Zebra Fish
rare: Sergeant Major
uncommon: Angelfish | Angel Fish
uncommon: Tiger Fish
rare: Zebroid
rare: Zonkey
rare: Tigon
rare: Leopon
obvious: Ladybug | Lady Bug
obvious: Bee
uncommon: Caterpillar
rare: Mackerel Tabby
obvious: Okapi | Okapi Calf
obvious: Giraffe | Giraffe Calf
obvious: Fawn | Baby Deer
uncommon: Pinto Horse | Pinto Pony
uncommon: Paint Horse
uncommon: Appaloosa Horse
uncommon: Holstein Friesian
uncommon: Friesian Cow
uncommon: Dairy Cow
uncommon: Spotted Owl
uncommon: Barn Owl
rare: Spotted Turtle
uncommon: Box Turtle
uncommon: Moray Eel | Moray
uncommon: Seal
uncommon: Harbor Seal
obvious: Clownfish | Clown Fish | Nemo
uncommon: Cuttlefish
uncommon: Gecko
uncommon: Chameleon
uncommon: Salamander
uncommon: Newt
rare: Python
rare: Boa | Boa Constrictor
uncommon: Rattlesnake
uncommon: Viper
rare: Adder
uncommon: Tiger Butterfly
uncommon: Leopard Butterfly
obvious: Cheetah | Cheetah Cub
obvious: Tiger | Tiger Cub
rare: Bongo Antelope
rare: Wildebeest
uncommon: Thomson's Gazelle

[#2] Name something that has a shell.
Turtle
Tortoise
Snail
Crab
Egg
Lobster
Oyster
Clam
Mussel
Coconut
Walnut
Peanut
Shrimp
Prawn
Hermit Crab
Scallop
Armadillo
Nut
Taco
Seashell
Sea Turtle
@ rare
Nautilus
Cuttlefish
Ammonite
Trilobite
Argonaut
Leatherback Turtle | Leatherback
Pine Nut
Lychee
Durian
Vol-au-vent
Bash | Bash Shell
PowerShell
Mortar Shell
Tortoiseshell
Easter Egg
Snapping Turtle
Box Turtle
Pill Bug
Brazil Nut
Macadamia
Sunflower Seed
Pumpkin Seed
Cowrie
Horseshoe Crab
Langoustine
Sea Urchin
Escargot
Terrapin
Giant Tortoise | Galapagos Tortoise
Cannoli
Pastry Shell | Pie Shell
Shotgun Shell | Cartridge
Artillery Shell
@ uncommon
Pistachio
Almond
Hazelnut
Cashew
Pecan
Chestnut
Acorn
Pea
Crayfish | Crawfish
Beetle
Bullet
Mollusc | Mollusk
Crustacean
Sea Snail
Garden Snail
Quail Egg
Ostrich Egg
Duck Egg
Hard Taco
Seed
@ rare
Triton | Triton's Trumpet
Murex
Olive Shell
Tusk Shell
Chiton
Geoduck
Quahog
Pen Shell
Venus Clam
Pearl Oyster
Green-lipped Mussel
Freshwater Mussel
Zebra Mussel
Fiddler Crab
Ghost Crab
Mud Crab
Stone Crab
Christmas Island Red Crab | Red Crab
Slipper Lobster
Pistol Shrimp
Brine Shrimp | Sea Monkey
Cleaner Shrimp
Alligator Snapping Turtle
Softshell Turtle
Musk Turtle
Mud Turtle
Aldabra Giant Tortoise
Sulcata Tortoise | African Spurred Tortoise
Hermann's Tortoise
Radiated Tortoise
Pink Fairy Armadillo
Three-banded Armadillo
Betel Nut | Areca Nut
Lotus Seed
Edamame
Century Egg
Dinosaur Egg
Pani Puri | Golgappa | Puchka
Macaron
Pasta Shells | Conchiglie | Shell Pasta
Rambutan
Longan
Mangosteen
Rowing Shell | Racing Shell
Shell Jacket
Shell Company
Atom
Ninja Turtle | Teenage Mutant Ninja Turtle
@ uncommon
Apple Snail
Giant African Snail
Roman Snail
Moon Snail
Razor Clam
Snow Crab
Dungeness Crab
Soft-shell Crab
Rock Lobster
Green Sea Turtle
Loggerhead Turtle
Hawksbill Turtle
Painted Turtle
Red-eared Slider
Nine-banded Armadillo
Turtle Egg
Crocodile Egg
Goose Egg
Emu Egg
Watermelon Seed
Hickory Nut
Pie
< sea-creatures mo,cr
! Sea Slug
! Sea Hare
# Added by pnpm prewarm
obvious: Egg | Egg Shell | Chocolate Egg
rare: Sand Dollar
uncommon: Ladybug
uncommon: Bean
obvious: Taco | Taco Shell
uncommon: Tart
rare: Pastry Shell | Pastry
uncommon: Phone Case
uncommon: Computer Shell | Computer
uncommon: Laptop
uncommon: Conch | Conch Shell
rare: Cowrie | Cowrie Shell
obvious: Snail | Snail Shell
obvious: Turtle | Turtle Shell
obvious: Tortoise | Tortoise Shell
uncommon: Kinder Egg
rare: Nautilus | Nautilus Shell
uncommon: Abalone | Abalone Shell
obvious: Seashell | Sea Shell
uncommon: Crayfish | Crawdad | Yabby

[#4] Name something that can sting or bite.
Mosquito
Bee
Wasp
Snake
Shark
Dog
Spider
Scorpion
Jellyfish
Stinging Nettle | Nettle
Hornet
Ant
Crocodile
Alligator
Lion
Tiger
Wolf
Bed Bug
Flea
Tick
Horsefly
Piranha
Bumblebee
Fire Ant
Cat
Rat
@ rare
Gympie-Gympie | Stinging Tree
Shampoo
Antiseptic
Iodine
Sunburn
Smoke
Insult
Criticism
Slap
Salt Water
Cheddar
Whisky
Shrew
Slow Loris
Platypus
Solenodon
Weever Fish | Weever
Catfish
Scorpionfish
Irukandji Jellyfish | Irukandji
Saddleback Caterpillar
Puss Caterpillar
Assassin Bug
Kissing Bug
Giant Water Bug
Sea Wasp
Chigger
Tasmanian Devil
Honey Badger
Wolverine
Cone Snail
Blue-ringed Octopus
Funnel-web Spider
Velvet Ant
Tarantula Hawk
Bullet Ant
@ uncommon
Frost
Cold Wind
Hot Sauce
Mustard
Wasabi
Horseradish
Chili Pepper
Onion
Box Jellyfish
Portuguese Man o' War | Man o' War
Stingray
Lionfish
Stonefish
Sea Anemone
Fire Coral
Komodo Dragon
Hippopotamus
Bear
Hyena
Leopard
Barracuda
Moray Eel
Great White Shark
Bull Shark
Killer Bee
Yellowjacket
Asian Giant Hornet
Midge
Sandfly
Black Fly
Tsetse Fly
Horse
Camel
Goose
Parrot
Monkey
Ferret
Hamster
Snapping Turtle
Gila Monster
Black Widow
Brown Recluse
Tarantula
Centipede
Leech
Louse | Lice
Caterpillar
Vampire Bat
Bat
Fox
Raccoon
Squirrel
Badger
Mouse
< animals sn
# Added by pnpm prewarm
obvious: Crocodile | Crocs | Crocodile Bite
obvious: Alligator | Gators
obvious: Wolf | Wolves
uncommon: Mouse | Mice
uncommon: Human
rare: Toddler
uncommon: Teeth
uncommon: Dragon
uncommon: Frost | Frost Bite | Frostbite
uncommon: Wind
uncommon: Ice
rare: Snow
uncommon: Chili Pepper | Pepper | Chilli | Chili
uncommon: Jalapeno
uncommon: Ginger
uncommon: Garlic
uncommon: Lemon
uncommon: Vinegar
rare: Alcohol
uncommon: Vodka
rare: Soap
rare: Salt
uncommon: Lime Juice
rare: Rubbing Alcohol
rare: Hydrogen Peroxide
rare: Bleach
uncommon: Acid
obvious: Stinging Nettle | Nettle Plant
rare: Cactus
uncommon: Thistle
uncommon: Sea Urchin
uncommon: Box Jellyfish | Box Jelly
uncommon: Portuguese Man o' War | Man of War
uncommon: Electric Eel
uncommon: Eel
obvious: Shark | Shark Bite
obvious: Dog | Dog Bite
obvious: Snake | Snake Bite
obvious: Bee | Bee Sting
obvious: Wasp | Wasp Sting
obvious: Ant | Ant Bite
uncommon: Red Ant
uncommon: Black Ant
obvious: Mosquito | Mozzie
uncommon: Gnat
uncommon: Deer Fly | Deerfly
uncommon: Mite
obvious: Piranha | Piranha Fish
uncommon: Komodo Dragon | Komodo
uncommon: Monitor Lizard
uncommon: Iguana
uncommon: Gecko
uncommon: Lizard
uncommon: Turtle
uncommon: Gerbil
uncommon: Guinea Pig
uncommon: Rabbit
uncommon: Chimpanzee | Chimp
uncommon: Baboon
uncommon: Gorilla
uncommon: Polar Bear
uncommon: Grizzly Bear | Grizzly
uncommon: Llama
uncommon: Swan
obvious: Chicken
uncommon: Rooster
uncommon: Seagull
uncommon: Eagle
uncommon: Hawk
uncommon: Owl

[#5] Name an animal that can climb trees.
Monkey
Squirrel
Koala
Cat
Leopard
Sloth
Chimpanzee
Orangutan
Bear
Lizard
Gecko
Snake
Ant
Raccoon
Lemur
Jaguar
Gibbon
Caterpillar
Chameleon
Tree Frog
Spider
Giant Panda
Red Panda
Gorilla
@ uncommon
Opossum
Possum
Baboon
Macaque
Capuchin
Marmoset
Tamarin
Spider Monkey
Howler Monkey
Bonobo
Kinkajou
Coati
Genet
Civet
Marten
Pine Marten
Sun Bear
Black Bear
Sloth Bear
Clouded Leopard
Margay
Ocelot
Lynx
Bobcat
Cougar
Tree Kangaroo
Tarsier
Slow Loris
Bushbaby | Galago
Sugar Glider
Flying Squirrel
Chipmunk
Dormouse
Rat
Goat
Iguana
Anole
Monitor Lizard
Python
Green Tree Python
Boa
Rat Snake
Boomslang
Woodpecker
Nuthatch
Treecreeper
Parrot
Beetle
Ladybug
Stick Insect
Praying Mantis
Cicada
Snail
Porcupine
Fossa
Human
Mouse
Spectacled Bear
Weaver Ant
Termite
Tree Snake
Green Mamba
Leaf Insect
Aphid
@ rare
Binturong
Aye-aye
Loris
Squirrel Monkey
Proboscis Monkey
Colobus
Langur
Siamang
Gray Fox | Grey Fox
Honey Badger
Jaguarundi
Leopard Cat
Fisher
Weasel
Stoat
Emerald Tree Boa
Vine Snake
Paradise Tree Snake | Flying Snake
Hoatzin
Woodcreeper
Coconut Crab
Mudskipper
Tree Pangolin
Tree Hyrax
Red-eyed Tree Frog
Slug
Inchworm
Flying Lizard | Draco
Frilled Lizard
Tree Goanna | Lace Monitor
Cuscus
Olingo
Kodkod
Yellow-throated Marten
Water Monitor
Asian Palm Civet | Toddy Cat
Tree Shrew
Arboreal Salamander
Climbing Mouse
Black Rat
Bamboo Rat
Brown Tree Snake
Cat Snake
Arborist
Sifaka
Indri
Golden Snub-nosed Monkey
Crested Gecko
Huntsman Spider
@ uncommon
Red Squirrel
Grey Squirrel | Gray Squirrel
Tokay Gecko
Veiled Chameleon
Panther Chameleon
Jumping Spider
Carpenter Ant
Brushtail Possum
Ringtail Possum
Green Tree Frog
Vervet Monkey
Rhesus Macaque
Mouse Lemur
Pygmy Marmoset
Golden Lion Tamarin
Kitten
Lion
Tiger
Child | Kid
Lumberjack
Squirrel Glider
# Added by pnpm prewarm
obvious: Ape
obvious: Frog
obvious: Leopard | Black Panther
uncommon: Mountain Goat
uncommon: Human | Children | People
uncommon: Dog
uncommon: Mouse | Mice
obvious: Bug
uncommon: Insect
uncommon: Wasp
uncommon: Green Snake
uncommon: Capuchin | Capuchin Monkey
rare: Bush Baby
uncommon: Dormouse | Dormice
obvious: Bear
rare: Mongoose
rare: Fisher | Fisher Cat
rare: Wolverine

[#6] Name an animal that has four legs and fur.
< animals m
< dog-breeds
! Human
! Whale
! Blue Whale
! Humpback Whale
! Sperm Whale
! Orca
! Dolphin
! Porpoise
! Narwhal
! Beluga
! Manatee
! Dugong
! Seal
! Sea Lion
! Walrus
! Elephant Seal
! Harbor Seal
! Leopard Seal
! Fur Seal
! Bat
! Pangolin
Puppy
Kitten
Lamb
Calf
Foal
Pony
Shetland Pony
Ox
Bull
Bunny
Persian Cat
Siamese Cat
Maine Coon
Ragdoll
British Shorthair
Bengal Cat
Arabian Horse
Thoroughbred
Clydesdale
Mustang
Hippo
# Added by pnpm prewarm
Dog | Puppy Dog | Doggo
Cat | Kitty | Kitty Cat | Black Cat | Maine Coon Cat
Pup
Hound
Mutt
Dachshund | Weiner Dog
Persian Cat | Persian
Siamese Cat | Siamese
Rabbit | Bunny Rabbit
Mouse | Mice
Wolf | Wolves
Ape

[#7] Name an animal that lives in water and has fins.
< sea-creatures fi
< sea-creatures wh
< sea-creatures pn
Fish
Goldfish
Carp
Koi
Catfish
Pike
Perch
Trout
Rainbow Trout
Brown Trout
Bass
Largemouth Bass
Tilapia
Piranha
Guppy
Betta | Siamese Fighting Fish
Neon Tetra | Tetra
Molly
Platy
Swordtail
Zebrafish
Tiger Barb
Gourami
Oscar
Discus
Cichlid
Arowana
Sturgeon
Paddlefish
Gar
Walleye
Zander
Bream
Common Roach
Tench
Chub
Minnow
Loach
Pleco
Electric Eel
Arapaima
Mudskipper
Lungfish
Grayling
Arctic Char | Char
Whitefish
Shad
Snakehead
Mahseer
Hilsa | Ilish
Rohu
Catla
Pomfret
Kingfish
Pollock | Pollack
Hake
Whiting
Monkfish
John Dory
Red Mullet
Sea Bream
Bonito
Albacore
Yellowtail
Amberjack
Tarpon
Bonefish
Milkfish | Bangus
Sprat
Pilchard
Capelin
Smelt
Ling
Coley | Saithe
Amazon River Dolphin | Boto | Pink River Dolphin
Ganges River Dolphin
Sea Turtle
Penguin
# Added by pnpm prewarm
Sea Turtle
Cod | Cod Fish
Clownfish | Clown Fish | Nemo
Dory
Angelfish | Angel Fish
Goldfish | Gold Fish
Koi Fish
Carp | Carp Fish
Bass | Bass Fish
Tilapia | Tilapia Fish
Stingray | Sting Ray
Swordfish | Sword Fish
Pufferfish | Puffer Fish
Lionfish | Lion Fish
Stonefish | Stone Fish
Anglerfish | Angler Fish
Sunfish | Sun Fish
Humpback Whale | Humpback
Manatee
Dugong
Axolotl
Megalodon
Ichthyosaur
Plesiosaur
Pomfret | Pomfret Fish
Hilsa Fish
Rohu | Rohu Fish
Seerfish | Surmai
Bombay Duck
Seer Fish
Sole | Sole Fish
Danio
Barb
Discus Fish
Pike | Pike Fish
Perch | Perch Fish
Zander | Zander Fish
Bluegill
Crappie
Muskellunge | Muskie
Rudd
Dace
Gudgeon
Bleak
Ide
Barbel
Burbot
Ruffe
Chinook Salmon
Sockeye Salmon
Coho Salmon
Pink Salmon
Atlantic Salmon
Brook Trout
Lake Trout
Barramundi
Murray Cod
Nile Perch
Tigerfish
Pacu
Killifish
Rainbowfish
Stickleback
Orange Roughy
Red Snapper
Atlantic Cod
Yellowfin Tuna
`;
export default seeds;
