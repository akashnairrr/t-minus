import { defineCategory } from "./build";

// Tags: fi = fish, sk = shark, ry = ray or skate, mm = marine mammal, wh = whale, dolphin or
// porpoise, bl = baleen whale, tt = toothed whale, pn = seal, sea lion or walrus, rp = reptile,
// iv = invertebrate, ce = cephalopod, cr = crustacean, mo = mollusc (not cephalopod),
// ec = echinoderm, ff = flatfish, cn = jellyfish, coral or anemone
const data = `
# Sharks
fi sk: Shark
fi sk: Great White Shark | Great White | White Shark
fi sk: Hammerhead Shark | Hammerhead
fi sk: Whale Shark
fi sk: Tiger Shark
fi sk: Bull Shark
fi sk: Mako Shark | Shortfin Mako | Mako
fi sk: Blue Shark
fi sk: Basking Shark
fi sk: Nurse Shark
fi sk: Greenland Shark
fi sk: Goblin Shark
fi sk: Lemon Shark
fi sk: Blacktip Reef Shark | Blacktip Shark
fi sk: Whitetip Reef Shark
fi sk: Oceanic Whitetip Shark | Oceanic Whitetip
fi sk: Thresher Shark
fi sk: Megamouth Shark
fi sk: Cookiecutter Shark
fi sk: Wobbegong
fi sk: Angel Shark
fi sk: Dogfish | Spiny Dogfish
fi sk: Frilled Shark
fi sk: Zebra Shark
fi sk: Sandbar Shark
fi sk: Sand Tiger Shark
fi ry: Stingray | Ray
fi ry: Manta Ray | Manta
fi ry: Eagle Ray | Spotted Eagle Ray
fi ry: Electric Ray | Torpedo Ray
fi ry: Sawfish
fi ry: Guitarfish
fi ry: Skate
# Bony fish
fi: Tuna
fi: Bluefin Tuna
fi: Swordfish
fi: Marlin
fi: Sailfish
fi: Barracuda
fi: Cod
fi: Haddock
fi ff: Halibut
fi ff: Flounder
fi ff: Sole
fi ff: Turbot
fi ff: Plaice
fi ff: Dab
fi ff: Brill
fi: Mackerel
fi: Sardine
fi: Herring
fi: Anchovy
fi: Salmon
fi: Eel
fi: Moray Eel
fi: Clownfish
fi: Tang | Blue Tang
fi: Angelfish
fi: Butterflyfish
fi: Parrotfish
fi: Grouper
fi: Snapper
fi: Sea Bass
fi: Pufferfish | Blowfish
fi: Lionfish
fi: Stonefish
fi: Anglerfish
fi: Oarfish
fi: Sunfish | Mola Mola | Ocean Sunfish
fi: Flying Fish
fi: Seahorse
fi: Sea Dragon | Leafy Sea Dragon
fi: Pipefish
fi: Wrasse
fi: Triggerfish
fi: Goby
fi: Blenny
fi: Remora
fi: Mahi-mahi | Dorado
fi: Wahoo
fi: Garfish
fi: Lanternfish
fi: Viperfish
fi: Hagfish
fi: Lamprey
fi: Coelacanth
# Marine mammals
mm wh bl: Blue Whale
mm wh bl: Humpback Whale
mm wh bl: Fin Whale
mm wh bl: Gray Whale | Grey Whale
mm wh bl: Bowhead Whale
mm wh bl: Minke Whale
mm wh bl: Right Whale
mm wh bl: Sei Whale
mm wh bl: Bryde's Whale
mm wh tt: Sperm Whale
mm wh tt: Orca | Killer Whale
mm wh tt: Beluga
mm wh tt: Narwhal
mm wh tt: Pilot Whale
mm wh tt: Beaked Whale
mm wh tt: Dolphin
mm wh tt: Bottlenose Dolphin
mm wh tt: Spinner Dolphin
mm wh tt: Risso's Dolphin
mm wh tt: Dusky Dolphin
mm wh tt: Porpoise
mm wh tt: Vaquita
mm wh tt: Dall's Porpoise
mm wh: Whale
mm pn: Seal
mm pn: Harbor Seal | Harbour Seal
mm pn: Grey Seal
mm pn: Elephant Seal
mm pn: Leopard Seal
mm pn: Weddell Seal
mm pn: Monk Seal
mm pn: Fur Seal
mm pn: Sea Lion
mm pn: Walrus
mm: Sea Otter
mm: Manatee
mm: Dugong
mm: Polar Bear
# Reptiles and birds
rp: Sea Turtle
rp: Green Sea Turtle
rp: Leatherback Turtle | Leatherback
rp: Loggerhead Turtle
rp: Hawksbill Turtle
rp: Sea Snake
rp: Marine Iguana
rp: Saltwater Crocodile
# Invertebrates
iv ce: Octopus
iv ce: Giant Pacific Octopus
iv ce: Blue-ringed Octopus
iv ce: Squid
iv ce: Giant Squid
iv ce: Colossal Squid
iv ce: Cuttlefish
iv ce: Nautilus
iv cr: Crab
iv cr: King Crab
iv cr: Spider Crab
iv cr: Hermit Crab
iv cr: Blue Crab
iv cr: Coconut Crab
iv cr: Lobster
iv cr: Spiny Lobster | Rock Lobster
iv cr: Shrimp
iv cr: Prawn
iv cr: Krill
iv cr: Barnacle
iv cr: Copepod
iv cr: Mantis Shrimp
iv: Horseshoe Crab
iv mo: Clam
iv mo: Giant Clam
iv mo: Oyster
iv mo: Mussel
iv mo: Scallop
iv mo: Cockle
iv mo: Conch
iv mo: Abalone
iv mo: Limpet
iv mo: Whelk
iv mo: Periwinkle
iv mo: Sea Slug | Nudibranch
iv mo: Sea Hare
iv mo: Cone Snail
iv ec: Starfish | Sea Star
iv ec: Sea Urchin
iv ec: Sea Cucumber
iv ec: Sand Dollar
iv ec: Brittle Star
iv ec: Feather Star | Crinoid
iv cn: Jellyfish
iv cn: Box Jellyfish
iv cn: Portuguese Man o' War | Man o' War
iv cn: Sea Anemone
iv cn: Coral
iv cn: Hydra
iv cn: Sea Pen
iv cn: Lion's Mane Jellyfish
iv cn: Moon Jellyfish
iv: Comb Jelly
iv: Sponge
iv: Sea Squirt
iv: Sea Worm | Bristle Worm
iv: Tubeworm
`;

export const seaCreatures = defineCategory({
  slug: "sea-creatures",
  name: "Sea Creatures",
  data,
  sets: [
    [
      ["*", "Name a sea creature."],
      ["fi", "Name a fish that lives in the sea."],
      ["sk", "Name a kind of shark."],
      ["ry", "Name a ray or skate."],
      ["fi -sk -ry", "Name a bony sea fish (not a shark or ray)."],
      ["fi -sk -ry ^s", "Name a bony sea fish that starts with S."],
      ["ff", "Name a flatfish."],
    ],
    [
      ["*", "Name a sea creature."],
      ["mm", "Name a marine mammal."],
      ["wh", "Name a whale, dolphin or porpoise."],
      ["tt", "Name a toothed whale (dolphins and porpoises count)."],
      ["bl", "Name a baleen whale."],
      ["pn", "Name a seal, sea lion or walrus."],
      ["rp", "Name a reptile that lives in the sea."],
    ],
    [
      ["*", "Name a sea creature."],
      ["iv", "Name a sea creature without a backbone."],
      ["mo", "Name a mollusc (not an octopus or squid)."],
      ["cr", "Name a crustacean."],
      ["ce", "Name a cephalopod."],
      ["ec", "Name an echinoderm (starfish and relatives)."],
      ["cn", "Name a jellyfish, coral or sea anemone."],
    ],
  ],
});
