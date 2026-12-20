import { defineCategory } from "./build";
import tiers from "../tiers/insects";

// Tags: in = insect, bt = beetle, bf = butterfly, mt = moth, co = colour in its name,
// hy = bee, wasp, ant or sawfly, be = bee, ws = wasp or hornet, at = ant, so = social insect,
// fl = fly, tb = true bug, or = grasshopper or cricket, dr = dragonfly or damselfly,
// aq = lives in water at some stage, an = another animal in its name, ni = creepy-crawly that
// isn't an insect
const data = `
# Beetles
in bt: Beetle
in bt: Ladybug | Ladybird | Lady Beetle
in bt an: Stag Beetle
in bt: Dung Beetle | Scarab
in bt an: Rhinoceros Beetle
in bt: Hercules Beetle
in bt: Goliath Beetle
in bt: Weevil
in bt: Firefly | Lightning Bug
in bt: Click Beetle
in bt: Bombardier Beetle
in bt: Colorado Potato Beetle
in bt: Cockchafer | May Bug | Maybug
in bt: Longhorn Beetle
in bt: Ground Beetle
in bt: Japanese Beetle
in bt an: Tiger Beetle
in bt: Glow-worm | Glowworm
in bt: Woodworm | Furniture Beetle
in bt: Boll Weevil
in bt: Mealworm | Darkling Beetle
in bt: Carpet Beetle
in bt: Deathwatch Beetle
in bt: Jewel Beetle
in bt: Titan Beetle
in bt aq: Diving Beetle
# Butterflies and moths
in bf: Butterfly
in bf: Monarch | Monarch Butterfly
in bf an: Swallowtail
in bf: Painted Lady
in bf an: Peacock Butterfly
in bf: Birdwing
in bf: Postman Butterfly
in bf: Glasswing
in bf: Comma
in bf: Fritillary
in bf: Skipper
in bf an: Owl Butterfly
in bf an: Zebra Longwing
in bf co: Red Admiral
in bf co: White Admiral
in bf co: Cabbage White | Large White
in bf co: Blue Morpho
in bf co: Brimstone
in bf co: Green Hairstreak
in bf co: Orange-tip
in bf co: Purple Emperor
in bf co: Small Copper
in bf co: Common Blue
in bf co: Holly Blue
in mt: Moth
in mt: Luna Moth
in mt: Atlas Moth
in mt: Hawk Moth | Hawkmoth
in mt: Silk Moth | Silkworm
in mt: Gypsy Moth | Spongy Moth
in mt: Death's-head Hawkmoth
in mt: Emperor Moth
in mt an: Tiger Moth
in mt: Clothes Moth
in mt: Codling Moth
in mt: Peppered Moth
in mt an: Hummingbird Hawk-moth
in mt an: Elephant Hawk-moth
in mt an: Leopard Moth
in mt co: Rosy Maple Moth
# Bees, wasps and ants
in hy be so: Bee
in hy be so: Honeybee | Honey Bee
in hy be so: Bumblebee | Bumble Bee
in hy be so: Stingless Bee
in hy be so: Killer Bee | Africanized Bee
in hy be: Carpenter Bee
in hy be: Mason Bee
in hy be: Leafcutter Bee
in hy be: Sweat Bee
in hy be: Mining Bee
in hy be: Orchid Bee
in hy ws so: Wasp
in hy ws so: Hornet
in hy ws so: Yellowjacket | Yellow Jacket
in hy ws so: Paper Wasp
in hy ws so: Asian Giant Hornet | Murder Hornet
in hy ws: Mud Dauber
in hy ws: Ichneumon Wasp
in hy ws an: Tarantula Hawk
in hy ws: Fig Wasp
in hy ws: Velvet Ant
in hy ws: Cicada Killer
in hy ws: Gall Wasp
in hy ws: Potter Wasp
in hy at so: Ant
in hy at so: Leafcutter Ant
in hy at so: Army Ant
in hy at so: Fire Ant
in hy at so: Bullet Ant
in hy at so: Carpenter Ant
in hy at so: Weaver Ant
in hy at so: Wood Ant | Red Wood Ant
in hy at so an: Bulldog Ant
in hy at so: Honeypot Ant
in hy: Sawfly
# Flies
in fl: Fly
in fl: Housefly | House Fly
in fl: Fruit Fly | Drosophila
in fl an: Horsefly | Horse Fly
in fl: Tsetse Fly | Tsetse
in fl: Crane Fly | Daddy Longlegs
in fl: Hoverfly
in fl: Blowfly | Bluebottle
in fl: Sandfly
in fl: Botfly
in fl: Robber Fly
in fl: Gnat
in fl aq: Mosquito
in fl aq: Midge
in fl aq: Black Fly
# True bugs
in tb: Aphid | Greenfly
in tb: Cicada
in tb: Stink Bug | Shield Bug
in tb: Bed Bug | Bedbug
in tb: Assassin Bug
in tb: Leafhopper
in tb: Spittlebug | Froghopper
in tb: Scale Insect
in tb: Whitefly
in tb: Mealybug
in tb: Planthopper
in tb: Spotted Lanternfly | Lanternfly
in tb aq: Water Strider | Pond Skater
in tb aq: Water Boatman
in tb aq: Backswimmer
in tb aq: Giant Water Bug
# Grasshoppers and crickets
in or: Grasshopper
in or: Cricket
in or: Locust
in or: Katydid | Bush Cricket
in or: Mole Cricket
in or: Weta
# Dragonflies
in dr aq an: Dragonfly
in dr aq: Damselfly
in dr aq: Emperor Dragonfly
in dr aq: Darner
in dr aq: Skimmer
in dr aq: Hawker
in dr aq: Chaser
in dr aq: Darter
in dr aq: Demoiselle
in dr aq: Bluet
# Other insects
in: Praying Mantis | Mantis
in: Stick Insect | Walking Stick
in: Leaf Insect
in: Cockroach | Roach
in: Earwig
in: Flea
in an: Cat Flea
in: Louse | Lice | Head Louse
in an: Silverfish
in: Lacewing
in an: Antlion
in: Thrips
in: Booklouse
in an: Scorpionfly
in an: Snakefly
in so: Termite
in aq: Mayfly
in aq: Caddisfly
in aq: Stonefly
in aq: Dobsonfly
# Not insects
ni: Spider
ni: Tarantula
ni: Black Widow
ni: Wolf Spider
ni: Jumping Spider
ni: Orb Weaver
ni: Scorpion
ni: Tick
ni: Mite
ni: Harvestman
ni: Centipede
ni: Millipede
ni: Woodlouse | Pill Bug | Roly-poly
ni: Earthworm | Worm
ni: Slug
ni: Snail
`;

export const insects = defineCategory({
  slug: "insects",
  name: "Insects & Bugs",
  data,
  tiers,
  sets: [
    [
      ["*", "Name an insect or another creepy-crawly."],
      ["in", "Name an insect."],
      ["-bt", "Name an insect or creepy-crawly that isn't a beetle."],
      ["bf,mt", "Name a butterfly or a moth."],
      ["aq,an", "Name an insect that lives in water at some stage, or that has another animal in its name."],
      ["be", "Name a kind of bee."],
      ["ni", "Name a creepy-crawly that isn't an insect (like a spider or a centipede)."],
    ],
    [
      ["*", "Name an insect or another creepy-crawly."],
      ["-hy", "Name an insect or creepy-crawly that isn't a bee, wasp or ant."],
      ["hy,fl", "Name a bee, wasp, ant, sawfly or fly."],
      ["hy", "Name a bee, wasp, ant or sawfly."],
      ["so,ni", "Name an insect that lives in colonies (like ants), or a creepy-crawly that isn't an insect."],
      ["ws", "Name a wasp or a hornet."],
      ["at", "Name a kind of ant."],
    ],
    [
      ["*", "Name an insect or another creepy-crawly."],
      ["in", "Name an insect."],
      ["bt,tb", "Name a beetle, or a bug like an aphid, a cicada or a stink bug."],
      ["-bt", "Name an insect or creepy-crawly that isn't a beetle."],
      ["hy,fl", "Name a bee, wasp, ant, sawfly or fly."],
      ["fl", "Name a fly (mosquitoes and gnats count)."],
      ["ni", "Name a creepy-crawly that isn't an insect (like a spider or a centipede)."],
    ],
  ],
});
