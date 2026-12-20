import { defineCategory } from "./build";
import tiers from "../tiers/rocks-gems";

// Tags: gm = gemstone, bs = modern birthstone (US list), gr / bl / rd = green / blue / red or
// pink gem, qz = quartz variety, br = beryl variety, og = organic gem, mn = mineral,
// mh = on the Mohs hardness scale, ore = metal ore, fe = iron or copper ore, ne = native
// element, rk = rock, ig = igneous, ex = volcanic (extrusive), sd = sedimentary, mm = metamorphic
const data = `
# Gemstones
@ gm
bs mn mh ne: Diamond
bs rd mn: Ruby
bs bl mn: Sapphire
bs gr br mn: Emerald
bs bl br mn: Aquamarine
br rd mn: Morganite
br mn: Heliodor | Golden Beryl
br mn: Goshenite
br rd mn: Red Beryl | Bixbite
bs rd mn: Garnet
bs gr mn: Peridot
bs mn: Alexandrite
bs mn: Moonstone
bs rd mn: Spinel
bs mn: Opal
bs mn: Tourmaline
bs bl mn mh: Topaz
bs bl mn: Tanzanite
bs bl mn: Zircon
bs bl mn: Turquoise
gr: Jade | Jadeite | Nephrite
gr mn ore fe: Malachite
gr mn: Tsavorite
gr mn: Demantoid
gr: Moldavite
gr mn: Chrome Diopside
gr bl mn: Amazonite
bl: Lapis Lazuli | Lapis
bl mn: Sodalite
bl mn ore fe: Azurite
bl: Larimar
bl mn: Kyanite
bl mn: Iolite | Cordierite
bl mn: Benitoite
rd mn: Rhodochrosite
rd mn: Rubellite
rd mn: Kunzite
rd mn: Rhodolite
mn: Labradorite
Sunstone
Tiger Iron
mn: Padparadscha
mn: Hiddenite
mn: Chrysoberyl
Fire Opal
# Quartz family
@ gm qz mn
bs: Amethyst
bs: Citrine
rd: Rose Quartz
Smoky Quartz
Agate
Onyx
Jasper
rd: Carnelian
Chalcedony
Tiger's Eye | Tigers Eye | Tiger Eye
gr: Aventurine
Ametrine
Clear Quartz | Rock Crystal
gr: Chrysoprase
bs gr: Bloodstone | Heliotrope
gr: Prasiolite | Green Amethyst
bs: Sardonyx
# Organic gems
@ gm og
bs: Pearl
Amber
Coral
Jet
Ivory
Mother of Pearl | Nacre
Ammolite
# Minerals
@ mn
mh: Talc
mh: Gypsum
mh: Calcite
mh: Fluorite | Fluorspar
mh: Apatite
mh: Orthoclase | Orthoclase Feldspar
mh: Quartz
mh: Corundum
Feldspar
Mica
Muscovite
Biotite
Halite | Rock Salt
Pyrite | Fool's Gold
Olivine
Hornblende
rk sd: Dolomite
Barite | Baryte
Kaolinite | Kaolin
ne: Graphite
Asbestos
Borax
Selenite
@ mn ore
Galena
Cassiterite
Cinnabar
Sphalerite
Ilmenite
Chromite
Uraninite | Pitchblende
Molybdenite
Wolframite
Scheelite
Rutile
@ mn ore fe
Hematite | Haematite
Magnetite | Lodestone
Limonite
Siderite
Goethite
Chalcopyrite
Cuprite
Bornite
Chalcocite
@ mn ne
Gold
Silver
Native Copper | Copper
Platinum
Sulfur | Sulphur
Bismuth
@
# Rocks
@ rk
ig: Granite
ig ex: Basalt
ig ex: Obsidian | Volcanic Glass
ig ex: Pumice
ig ex: Andesite
ig ex: Rhyolite
ig ex: Tuff
ig ex: Scoria
ig ex: Dacite
ig: Gabbro
ig: Diorite
ig: Peridotite
sd: Limestone
sd: Sandstone
sd: Shale
sd: Chalk
sd: Coal
sd: Conglomerate
sd: Flint
sd: Chert
sd: Mudstone
sd: Breccia
mm: Marble
mm: Slate
mm: Gneiss
mm: Schist
mm: Quartzite
mm: Soapstone | Steatite
mm: Phyllite
mm: Hornfels
mm: Serpentinite
sd: Travertine
`;

export const rocksGems = defineCategory({
  slug: "rocks-gems",
  name: "Rocks, Gems & Minerals",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a rock, gem or mineral."],
      ["gm", "Name a gemstone."],
      ["gm,rk", "Name a gemstone or a rock."],
      ["-rk", "Name a gem or mineral (not a rock)."],
      ["mn -gm", "Name a mineral that isn't usually called a gemstone."],
      ["bl", "Name a blue gemstone."],
      ["rd", "Name a red or pink gemstone."],
    ],
    [
      ["*", "Name a rock, gem or mineral."],
      ["mn", "Name a mineral."],
      ["-gm", "Name a rock or mineral that isn't a gemstone."],
      ["rk,ore", "Name a rock or a metal ore."],
      ["ore,ne", "Name a metal ore or a native element (an element found pure in nature)."],
      ["ig", "Name a rock formed from cooled lava or magma (like granite or basalt)."],
      ["bs", "Name a birthstone (like ruby or garnet)."],
    ],
    [
      ["*", "Name a rock, gem or mineral."],
      ["-ore", "Name a rock, gem or mineral that isn't a metal ore."],
      ["gm,rk", "Name a gemstone or a rock."],
      ["rk", "Name a rock."],
      ["gm", "Name a gemstone."],
      ["gr", "Name a green gemstone."],
      ["sd", "Name a rock formed from layers of sand, mud or shells (like sandstone or chalk)."],
    ],
  ],
});
