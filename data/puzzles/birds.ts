import { defineCategory } from "./build";
import tiers from "../tiers/birds";

// Tags: wb = water bird, wf = waterfowl, dk = duck, gs = goose or swan, wd = long-legged wader,
// sb = seabird, fl = flightless, rt = ratite, pg = penguin, cr = crested penguin (genus Eudyptes),
// pa = parrot, mc = macaw or cockatoo, rp = bird of prey (owls count), ow = owl, ps = perching bird
// (passerine), cv = crow family, hm = hummingbird, ex = extinct
const data = `
# Waterfowl
wb wf dk: Duck
wb wf dk: Mallard
wb wf dk: Teal
wb wf dk: Wigeon
wb wf dk: Pintail
wb wf dk: Shoveler
wb wf dk: Wood Duck
wb wf dk: Mandarin Duck
wb wf dk: Eider
wb wf dk: Merganser
wb wf dk: Goldeneye
wb wf dk: Bufflehead
wb wf dk: Scaup
wb wf dk: Pochard
wb wf dk: Canvasback
wb wf dk: Shelduck
wb wf dk: Muscovy Duck
wb wf dk: Whistling Duck
wb wf dk: Smew
wb wf dk: Gadwall
wb wf gs: Goose
wb wf gs: Canada Goose
wb wf gs: Snow Goose
wb wf gs: Greylag Goose
wb wf gs: Barnacle Goose
wb wf gs: Brent Goose | Brant
wb wf gs: Egyptian Goose
wb wf gs: Nene | Hawaiian Goose
wb wf gs: Swan
wb wf gs: Mute Swan
wb wf gs: Black Swan
wb wf gs: Trumpeter Swan
wb wf gs: Whooper Swan
wb wf gs: Bewick's Swan | Tundra Swan
# Waders and seabirds
wb wd: Heron
wb wd: Grey Heron | Gray Heron
wb wd: Great Blue Heron
wb wd: Egret
wb wd: Great Egret
wb wd: Little Egret
wb wd: Bittern
wb wd: Stork
wb wd: White Stork
wb wd: Marabou Stork | Marabou
wb wd: Shoebill
wb wd: Ibis
wb wd: Scarlet Ibis
wb wd: Spoonbill
wb wd: Crane
wb wd: Whooping Crane
wb wd: Sandhill Crane
wb wd: Sarus Crane
wb wd: Flamingo
wb sb: Seagull | Gull
wb sb: Herring Gull
wb sb: Tern
wb sb: Arctic Tern
wb sb: Puffin
wb sb: Albatross
wb sb: Wandering Albatross
wb sb: Petrel
wb sb: Storm Petrel
wb sb: Shearwater
wb sb: Gannet
wb sb: Booby | Blue-footed Booby
wb sb: Frigatebird
wb sb: Skua
wb sb: Guillemot
wb sb: Razorbill
wb sb: Fulmar
wb sb: Kittiwake
wb sb: Tropicbird
wb sb: Cormorant
wb sb: Pelican
wb: Grebe
wb: Loon | Diver
wb: Coot
wb: Moorhen
wb: Sandpiper
wb: Plover
wb: Oystercatcher
wb: Avocet
wb: Curlew
wb: Snipe
wb: Kingfisher
wb: Dipper
# Flightless birds
fl rt: Ostrich
fl rt: Emu
fl rt: Cassowary
fl rt: Rhea
fl rt: Kiwi
fl rt ex: Moa
fl rt ex: Elephant Bird
fl: Takahe
fl: Weka
fl: Flightless Cormorant
fl ex: Dodo
fl ex: Great Auk
# Penguins
fl wb pg: Penguin
fl wb pg: Emperor Penguin
fl wb pg: King Penguin
fl wb pg: Adelie Penguin
fl wb pg: Gentoo Penguin
fl wb pg: Chinstrap Penguin
fl wb pg: Little Penguin | Fairy Penguin | Blue Penguin
fl wb pg: African Penguin | Jackass Penguin
fl wb pg: Humboldt Penguin
fl wb pg: Magellanic Penguin
fl wb pg: Galapagos Penguin
fl wb pg: Yellow-eyed Penguin
fl wb pg cr: Macaroni Penguin
fl wb pg cr: Southern Rockhopper Penguin | Rockhopper Penguin | Rockhopper
fl wb pg cr: Northern Rockhopper Penguin
fl wb pg cr: Royal Penguin
fl wb pg cr: Snares Penguin
fl wb pg cr: Fiordland Penguin
fl wb pg cr: Erect-crested Penguin
# Parrots
pa: Parrot
pa: Parakeet
pa: Budgerigar | Budgie
pa: Lovebird
pa: Kea
pa: Kaka
pa: African Grey | African Grey Parrot
pa: Amazon Parrot
pa: Lorikeet | Rainbow Lorikeet
pa: Rosella
pa: Conure
pa: Eclectus
pa: Ring-necked Parakeet | Rose-ringed Parakeet
pa: Monk Parakeet | Quaker Parrot
pa: Caique
pa: Lory
pa fl: Kakapo
pa ex: Carolina Parakeet
pa mc: Macaw
pa mc: Hyacinth Macaw
pa mc: Scarlet Macaw
pa mc: Blue-and-yellow Macaw | Blue and Gold Macaw
pa mc: Military Macaw
pa mc: Green-winged Macaw
pa mc: Spix's Macaw
pa mc: Cockatoo
pa mc: Sulphur-crested Cockatoo
pa mc: Galah
pa mc: Cockatiel
pa mc: Gang-gang Cockatoo
pa mc: Major Mitchell's Cockatoo
pa mc: Palm Cockatoo
pa mc: Black Cockatoo
# Birds of prey
rp: Eagle
rp: Bald Eagle
rp: Golden Eagle
rp: Harpy Eagle
rp: Philippine Eagle
rp: Hawk
rp: Red-tailed Hawk
rp: Falcon
rp: Peregrine Falcon | Peregrine
rp: Kestrel
rp: Osprey
rp: Kite
rp: Buzzard
rp: Harrier
rp: Goshawk
rp: Sparrowhawk
rp: Merlin
rp: Gyrfalcon
rp: Vulture
rp: Condor
rp: Andean Condor
rp: California Condor
rp: Secretary Bird
rp: Caracara
rp ex: Haast's Eagle
rp ow: Owl
rp ow: Barn Owl
rp ow: Snowy Owl
rp ow: Great Horned Owl
rp ow: Tawny Owl
rp ow: Barred Owl
rp ow: Burrowing Owl
rp ow: Little Owl
rp ow: Eagle Owl
rp ow: Screech Owl
rp ow: Elf Owl
rp ow: Long-eared Owl
rp ow ex: Laughing Owl
# Perching birds
ps: Sparrow
ps: House Sparrow
ps: Robin
ps: European Robin
ps: American Robin
ps: Blackbird
ps: Thrush
ps: Song Thrush
ps: Nightingale
ps: Starling
ps: Wren
ps: Finch
ps: Goldfinch
ps: Chaffinch
ps: Bullfinch
ps: Canary
ps: Cardinal
ps: Swallow
ps: Martin
ps: Lark
ps: Skylark
ps: Warbler
ps: Tit
ps: Blue Tit
ps: Great Tit
ps: Chickadee
ps: Nuthatch
ps: Mockingbird
ps: Oriole
ps: Tanager
ps: Bunting
ps: Weaver
ps: Sunbird
ps: Lyrebird
ps: Bird of Paradise
ps: Bowerbird
ps: Myna | Mynah
ps: Bulbul
ps: Shrike
ps: Wagtail
ps: Flycatcher
ps: Goldcrest
ps: Waxwing
ps: Grackle
ps: Meadowlark
ps: Fairywren
ps: Honeyeater
ps: Drongo
ps: Tailorbird
ps cv: Crow
ps cv: Carrion Crow
ps cv: Hooded Crow
ps cv: Raven
ps cv: Magpie
ps cv: Jay
ps cv: Blue Jay
ps cv: Jackdaw
ps cv: Rook
ps cv: Nutcracker
ps cv: Chough
ps cv: Treepie
ps ex: Huia
ps ex: Stephens Island Wren
# Others
hm: Hummingbird
hm: Ruby-throated Hummingbird
hm: Bee Hummingbird
hm: Anna's Hummingbird
hm: Rufous Hummingbird
hm: Giant Hummingbird
hm: Sword-billed Hummingbird
hm: Calliope Hummingbird
hm: Allen's Hummingbird
hm: Costa's Hummingbird
Chicken | Hen | Rooster
Turkey
Peacock | Peafowl
Pigeon
Dove
Quail
Pheasant
Grouse
Partridge
Guineafowl
Woodpecker
Toucan
Hornbill
Kookaburra
Cuckoo
Roadrunner
Swift
Nightjar
Hoopoe
Bee-eater
Roller
Quetzal
Trogon
Sandgrouse
ex: Passenger Pigeon
ex: Ivory-billed Woodpecker
ex wb dk wf: Labrador Duck
ex: Heath Hen
`;

export const birds = defineCategory({
  slug: "birds",
  name: "Birds",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a bird."],
      ["wb", "Name a water bird."],
      ["wb -wf", "Name a water bird that isn't a duck, goose or swan."],
      ["sb,wd", "Name a seabird or a long-legged wading bird."],
      ["fl,ex", "Name a flightless bird or an extinct bird."],
      ["rt", "Name a ratite (ostriches, emus, kiwis and their relatives)."],
      ["cr", "Name a crested penguin (genus Eudyptes)."],
    ],
    [
      ["*", "Name a bird."],
      ["-wb", "Name a bird that isn't a water bird."],
      ["ps", "Name a perching bird (passerine), like a sparrow or a crow."],
      ["rp,pa", "Name a bird of prey or a parrot."],
      ["pa", "Name a parrot."],
      ["mc", "Name a macaw or a cockatoo."],
      ["cv", "Name a member of the crow family."],
    ],
    [
      ["*", "Name a bird."],
      ["wf,wd", "Name a duck, goose, swan or long-legged wading bird."],
      ["-ps", "Name a bird that isn't a perching bird (passerine)."],
      ["rp", "Name a bird of prey (owls count)."],
      ["wf", "Name a duck, goose or swan."],
      ["gs", "Name a goose or a swan."],
      ["hm", "Name a hummingbird."],
    ],
  ],
});
