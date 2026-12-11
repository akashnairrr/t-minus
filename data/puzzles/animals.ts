import { defineCategory } from "./build";
import tiers from "../tiers/animals";

// Tags: v = vertebrate, m = mammal, c = order Carnivora, f = cat family (Felidae),
// b = big cat (Pantherinae), p = genus Panthera species, t = tiger subspecies,
// a = bird, r = bird of prey, o = owl, s = typical owl (Strigidae), bu = genus Bubo,
// rp = reptile, sn = snake, vn = venomous snake, el = elapid, co = cobra
const data = `
@ v
# Big cats
m c f b p: Lion | Panthera leo
m c f b p: Tiger | Panthera tigris
m c f b p: Leopard | Panthera pardus
m c f b p: Jaguar | Panthera onca
m c f b p: Snow Leopard | Panthera uncia | Ounce
# Extinct Panthera species
m c f b p: Cave Lion | Eurasian Cave Lion | Panthera spelaea
m c f b p: American Lion | Panthera atrox
m c f b: Clouded Leopard | Neofelis nebulosa
m c f b: Sunda Clouded Leopard | Neofelis diardi | Bornean Clouded Leopard
# Tiger subspecies
m c f b t: Bengal Tiger | Royal Bengal Tiger | Indian Tiger
m c f b t: Siberian Tiger | Amur Tiger
m c f b t: Sumatran Tiger
m c f b t: Malayan Tiger
m c f b t: Indochinese Tiger | Corbett's Tiger
m c f b t: South China Tiger | Chinese Tiger | Amoy Tiger
m c f b t: Caspian Tiger
m c f b t: Javan Tiger
m c f b t: Bali Tiger
m c f b t: Continental Tiger | Panthera tigris tigris
m c f b t: Sunda Tiger | Sunda Island Tiger | Panthera tigris sondaica
# Other cats
m c f: Cat | Domestic Cat | House Cat | Kitten
m c f: Cheetah
m c f: Cougar | Puma | Mountain Lion | Panther
m c f: Lynx | Eurasian Lynx
m c f: Canada Lynx
m c f: Iberian Lynx
m c f: Bobcat
m c f: Caracal
m c f: Serval
m c f: Ocelot
m c f: Margay
m c f: Oncilla
m c f: Jaguarundi
m c f: Sand Cat
m c f: Fishing Cat
m c f: Leopard Cat
m c f: Pallas's Cat | Manul | Pallas Cat
m c f: Black-footed Cat
m c f: Wildcat | Wild Cat | European Wildcat | African Wildcat
m c f: Rusty-spotted Cat
m c f: Marbled Cat
m c f: Flat-headed Cat
m c f: Kodkod
m c f: Geoffroy's Cat | Geoffroys Cat
m c f: Andean Mountain Cat
m c f: Pampas Cat
m c f: African Golden Cat
m c f: Asian Golden Cat
m c f: Bay Cat | Bornean Bay Cat
m c f: Jungle Cat
m c f: Chinese Mountain Cat
# Other carnivorans
m c: Dog | Domestic Dog | Puppy
m c: Wolf | Gray Wolf | Grey Wolf
m c: Arctic Wolf
m c: Red Wolf
m c: Coyote
m c: Fox
m c: Red Fox
m c: Arctic Fox
m c: Fennec Fox | Fennec
m c: Jackal
m c: Dingo
m c: African Wild Dog | Painted Dog
m c: Dhole
m c: Bear
m c: Brown Bear
m c: Grizzly Bear | Grizzly
m c: Polar Bear
m c: Black Bear | American Black Bear
m c: Giant Panda | Panda
m c: Red Panda
m c: Sun Bear
m c: Sloth Bear
m c: Spectacled Bear
m c: Raccoon
m c: Coati
m c: Kinkajou
m c: Weasel
m c: Stoat | Ermine
m c: Ferret
m c: Mink
m c: Otter
m c: Sea Otter
m c: Badger
m c: Honey Badger | Ratel
m c: Wolverine
m c: Skunk
m c: Marten | Pine Marten
m c: Sable
m c: Polecat
m c: Fisher
m c: Hyena | Hyaena
m c: Spotted Hyena
m c: Aardwolf
m c: Mongoose
m c: Meerkat
m c: Civet
m c: Genet
m c: Binturong | Bearcat
m c: Fossa
m c: Seal
m c: Sea Lion
m c: Walrus
m c: Elephant Seal
m c: Harbor Seal | Harbour Seal
m c: Leopard Seal
m c: Fur Seal
# Other mammals
m: Human | Person
m: Elephant
m: Giraffe
m: Zebra
m: Horse | Pony
m: Donkey
m: Mule
m: Cow | Cattle | Bull | Ox
m: Pig | Hog
m: Wild Boar | Boar
m: Warthog
m: Sheep | Lamb | Ram
m: Goat
m: Deer
m: Moose
m: Elk
m: Reindeer | Caribou
m: Antelope
m: Gazelle
m: Impala
m: Wildebeest | Gnu
m: Bison
m: Buffalo
m: Yak
m: Camel
m: Llama
m: Alpaca
m: Hippopotamus | Hippo
m: Rhinoceros | Rhino
m: Tapir
m: Okapi
m: Ibex
m: Kudu
m: Oryx
m: Pronghorn
m: Whale
m: Blue Whale
m: Humpback Whale
m: Sperm Whale
m: Orca | Killer Whale
m: Dolphin
m: Porpoise
m: Narwhal
m: Beluga
m: Manatee
m: Dugong
m: Monkey
m: Gorilla
m: Chimpanzee | Chimp
m: Bonobo
m: Orangutan | Orangutang
m: Gibbon
m: Baboon
m: Mandrill
m: Macaque
m: Capuchin
m: Lemur
m: Kangaroo
m: Wallaby
m: Koala
m: Wombat
m: Opossum | Possum
m: Tasmanian Devil
m: Platypus
m: Echidna
m: Sloth
m: Armadillo
m: Anteater
m: Aardvark
m: Pangolin
m: Bat
m: Mouse
m: Rat
m: Squirrel
m: Chipmunk
m: Beaver
m: Porcupine
m: Hamster
m: Guinea Pig
m: Gerbil
m: Capybara
m: Chinchilla
m: Rabbit | Bunny
m: Hare
m: Hedgehog
m: Mole
m: Shrew
m: Hyrax
m: Vole
m: Lemming
m: Marmot
m: Groundhog | Woodchuck
m: Prairie Dog
# Birds
a r: Eagle
a r: Bald Eagle
a r: Hawk
a r: Falcon
a: Parrot
a: Penguin
a: Ostrich
a: Emu
a: Flamingo
a: Pelican
a: Swan
a: Duck
a: Goose
a: Chicken | Hen | Rooster
a: Turkey
a: Peacock | Peafowl
a: Pigeon
a: Dove
a: Crow
a: Raven
a: Sparrow
a: Robin
a: Hummingbird
a: Woodpecker
a: Kingfisher
a: Seagull | Gull
a: Albatross
a r: Vulture
a r: Condor
a: Stork
a: Heron
a: Crane
a: Toucan
a: Kiwi
a: Cardinal
a: Blue Jay
a: Canary
a: Finch
a: Magpie
a: Puffin
a: Cockatoo
a: Macaw
a: Quail
a: Pheasant
a: Swallow
a: Starling
a: Kookaburra
@ v a r
Golden Eagle
Harpy Eagle
Red-tailed Hawk
Peregrine Falcon | Peregrine
Kestrel
Osprey
Kite | Red Kite
Buzzard
Harrier | Hen Harrier
Goshawk
Sparrowhawk | Sparrow Hawk
Merlin
Gyrfalcon
Secretary Bird | Secretarybird
Caracara
Owl
# Owls
@ v a r o
Barn Owl
Grass Owl
Masked Owl
Sooty Owl
Bay Owl | Oriental Bay Owl
@ v a r o s
Tawny Owl
Barred Owl
Burrowing Owl
Little Owl
Long-eared Owl
Short-eared Owl
Great Grey Owl | Great Gray Owl
Elf Owl
Screech Owl | Eastern Screech Owl | Western Screech Owl
Saw-whet Owl | Northern Saw-whet Owl
Spotted Owl
Boreal Owl | Tengmalm's Owl
Hawk Owl | Northern Hawk Owl
Scops Owl
Pygmy Owl
Blakiston's Fish Owl | Fish Owl
Spectacled Owl
Morepork | Ruru
@ v a r o s bu
Great Horned Owl
Snowy Owl
Eurasian Eagle-owl | Eagle Owl
Magellanic Horned Owl
Indian Eagle-owl | Rock Eagle-owl | Bengal Eagle-owl
Pharaoh Eagle-owl
Cape Eagle-owl
Spotted Eagle-owl
Arabian Eagle-owl
@ v
# Snakes
@ v rp sn
Snake
Python
Burmese Python
Reticulated Python
Ball Python | Royal Python
Boa | Boa Constrictor
Anaconda | Green Anaconda
Garter Snake
Corn Snake
Kingsnake | King Snake
Milk Snake
Rat Snake
Grass Snake
Hognose Snake
@ v rp sn vn
Viper
Pit Viper
Rattlesnake
Eastern Diamondback Rattlesnake | Eastern Diamondback
Western Diamondback Rattlesnake | Western Diamondback
Sidewinder
Copperhead
Cottonmouth | Water Moccasin
Puff Adder
Gaboon Viper
Russell's Viper
Saw-scaled Viper
Bushmaster
Fer-de-lance
Adder | Common Adder | European Adder
Horned Viper
Boomslang
@ v rp sn vn el
Cobra
Spitting Cobra
Mamba
Black Mamba
Green Mamba
Taipan
Inland Taipan | Fierce Snake
Coastal Taipan
Krait
Banded Krait
Common Krait
Coral Snake
Sea Snake
Tiger Snake
Eastern Brown Snake | Brown Snake
Death Adder
Mulga Snake | King Brown Snake
Red-bellied Black Snake
@ v rp sn vn el co
King Cobra
Indian Cobra | Spectacled Cobra
Egyptian Cobra
Cape Cobra
Monocled Cobra
Chinese Cobra
Forest Cobra
Philippine Cobra
Caspian Cobra
Mozambique Spitting Cobra
Red Spitting Cobra
Black-necked Spitting Cobra
Rinkhals | Ring-necked Spitting Cobra
@ v
# Reptiles and amphibians
rp: Lizard
rp: Gecko
rp: Iguana
rp: Chameleon
rp: Komodo Dragon
rp: Monitor Lizard
rp: Crocodile
rp: Alligator
rp: Caiman
rp: Gharial
rp: Turtle
rp: Tortoise
rp: Tuatara
Frog
Toad
Salamander
Newt
Axolotl
# Fish
Shark
Great White Shark
Hammerhead Shark | Hammerhead
Whale Shark
Salmon
Tuna
Trout
Cod
Goldfish
Carp
Koi
Catfish
Clownfish
Swordfish
Marlin
Eel
Stingray
Manta Ray
Piranha
Barracuda
Seahorse
Pufferfish
Anglerfish
Sardine
Herring
Mackerel
Bass
Guppy
@
# Invertebrates
Octopus
Squid
Jellyfish
Starfish | Sea Star
Crab
Lobster
Shrimp
Prawn
Krill
Snail
Slug
Earthworm | Worm
Leech
Spider
Tarantula
Scorpion
Ant
Bee | Honeybee | Honey Bee
Bumblebee
Wasp
Hornet
Butterfly
Moth
Beetle
Ladybug | Ladybird
Dragonfly
Grasshopper
Cricket
Praying Mantis | Mantis
Firefly
Mosquito
Fly | Housefly
Cockroach
Termite
Flea
Tick
Centipede
Millipede
Coral
Sponge
Clam
Oyster
Mussel
Scallop
Sea Urchin
`;

export const animals = defineCategory({
  slug: "animals",
  name: "Animals",
  data,
  tiers,
  sets: [
    [
      ["*", "Name any animal."],
      ["v", "Name a vertebrate: an animal with a backbone."],
      ["m", "Name a mammal."],
      ["c", "Name a carnivoran: a mammal in the order Carnivora (cats, dogs, bears, seals and their relatives)."],
      ["f", "Name a member of the cat family (Felidae)."],
      ["p", "Name a species in the genus Panthera."],
      ["t", "Name a subspecies of tiger."],
    ],
    [
      ["*", "Name any animal."],
      ["a", "Name a bird."],
      ["r", "Name a bird of prey (owls count)."],
      ["o", "Name an owl."],
      ["a -r", "Name a bird that isn't a bird of prey or an owl."],
      ["bu", "Name an owl in the genus Bubo (eagle-owls and horned owls)."],
      ["rp -sn", "Name a reptile that isn't a snake."],
    ],
    [
      ["*", "Name any animal."],
      ["rp", "Name a reptile."],
      ["sn", "Name a snake."],
      ["vn", "Name a venomous snake."],
      ["el", "Name an elapid: cobras, mambas, kraits, taipans, coral snakes, sea snakes and their relatives."],
      ["co", "Name a cobra."],
      ["sn -vn", "Name a snake that isn't venomous."],
    ],
  ],
});
