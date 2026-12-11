import { defineCategory } from "./build";
import tiers from "../tiers/fruits";

// Tags: ro = rose family, pm = pome, pr = genus Prunus, sf = stone fruit, be = "berry" in its name,
// ru = bramble (genus Rubus), ci = citrus, or = orange or mandarin, li = lemon or lime, tr = tropical,
// me = melon, as = native to Asia, am = native to the Americas
const data = `
# Rose family
ro pm as: Apple
ro pm: Pear
ro pm as: Quince
ro pm as: Loquat
ro pm: Medlar
ro pm: Crab Apple | Crabapple
ro pm as: Asian Pear | Nashi Pear | Nashi
@ ro pr sf
as: Peach
as: Nectarine
Plum
as: Apricot
Cherry
Sour Cherry | Morello Cherry
Damson
Greengage
Mirabelle
Sloe
Pluot
as: Ume | Japanese Apricot
Cherry Plum
am: Chokecherry
@ ro be ru
Raspberry
Blackberry | Bramble
am: Boysenberry
am: Loganberry
Cloudberry
am: Salmonberry
Dewberry
Tayberry
am: Thimbleberry
Wineberry
am: Marionberry
@ ro be
Strawberry
am: Chokeberry | Aronia
am: Serviceberry | Saskatoon | Juneberry
@
ro: Rose Hip | Rosehip
# Other berries
be am: Blueberry
be am: Cranberry
be: Gooseberry
be: Elderberry
be: Mulberry
be: Lingonberry | Cowberry
be am: Huckleberry
be: Bilberry
be as: Goji Berry | Goji | Wolfberry
be am tr: Acai | Acai Berry
be: Barberry
be: Bearberry
be am: Golden Berry | Goldenberry | Cape Gooseberry | Physalis | Inca Berry
Blackcurrant | Black Currant
Redcurrant | Red Currant
Whitecurrant | White Currant
# Citrus
@ ci as
or: Orange | Sweet Orange
or: Blood Orange
or: Navel Orange
or: Valencia Orange
or: Seville Orange | Bitter Orange | Sour Orange
or: Mandarin | Mandarin Orange
or: Tangerine
or: Clementine
or: Satsuma
or: Tangelo
li: Lemon
li: Lime
li: Key Lime
li: Kaffir Lime | Makrut Lime
li: Meyer Lemon
li: Persian Lime | Tahiti Lime
li: Rangpur | Rangpur Lime
li: Sweet Lemon | Sweet Lime | Mosambi
Grapefruit
Pomelo | Pummelo | Pomello
Kumquat
Yuzu
Bergamot
Citron
Ugli Fruit | Ugli
Calamansi | Calamondin
Sudachi
@
ci li: Finger Lime
# Tropical
@ tr
as sf: Mango
as: Banana
as: Plantain
am: Papaya | Pawpaw Papaya
am: Pineapple
am: Guava
am: Passion Fruit | Passionfruit | Maracuja
as: Lychee | Litchi
as: Rambutan
as: Durian
as: Jackfruit
as: Mangosteen
am: Dragon Fruit | Pitaya | Pitahaya
as: Starfruit | Star Fruit | Carambola
as sf: Coconut
am: Soursop | Guanabana | Graviola
as: Longan
Breadfruit
am: Cherimoya | Custard Apple
Tamarind
am: Sapodilla | Chikoo | Chiku
Ackee
am: Jabuticaba
as: Salak | Snake Fruit
Noni
am: Avocado
Kiwano | Horned Melon
@
# Melons
me: Watermelon
me: Cantaloupe | Rockmelon
me: Honeydew | Honeydew Melon
me: Galia Melon | Galia
me: Casaba Melon | Casaba
me: Canary Melon
me: Charentais Melon | Charentais
me: Muskmelon
me: Crenshaw Melon | Crenshaw
Melon
# Others
as: Kiwi | Kiwifruit | Chinese Gooseberry
as: Persimmon | Sharon Fruit
Fig
Pomegranate
sf: Date
sf: Olive
Grape
am: Concord Grape
am: Tomato
am: Prickly Pear | Cactus Pear
am: Feijoa | Pineapple Guava
am: Pawpaw | American Pawpaw
as sf: Jujube | Red Date
Miracle Fruit
Rhubarb
`;

export const fruits = defineCategory({
  slug: "fruits",
  name: "Fruits",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a fruit."],
      ["-tr", "Name a fruit that isn't tropical."],
      ["ro", "Name a fruit in the rose family (apples, cherries, raspberries and their relatives)."],
      ["ro,ci", "Name a fruit that is either in the rose family or a citrus fruit."],
      ["-as", "Name a fruit that doesn't originally come from Asia."],
      ["pr", "Name a fruit in the genus Prunus (cherries, plums, peaches and their relatives)."],
      ["ru", "Name a bramble fruit (genus Rubus, like the raspberry)."],
    ],
    [
      ["*", "Name a fruit."],
      ["tr,ci", "Name a fruit that is tropical or citrus."],
      ["-ro", "Name a fruit that isn't in the rose family."],
      ["as", "Name a fruit that originally comes from Asia."],
      ["as,am", "Name a fruit that originally comes from Asia or the Americas."],
      ["or", "Name a kind of orange or mandarin."],
      ["me", "Name a kind of melon."],
    ],
    [
      ["*", "Name a fruit."],
      ["as,am", "Name a fruit that originally comes from Asia or the Americas."],
      ["-as -am", "Name a fruit that doesn't originally come from Asia or the Americas."],
      ["-ci", "Name a fruit that isn't a citrus fruit."],
      ["tr,ci", "Name a fruit that is tropical or citrus."],
      ["be -ro", 'Name a fruit with "berry" in its name that isn\'t in the rose family.'],
      ["ro be", 'Name a fruit in the rose family with "berry" in its name.'],
    ],
  ],
});
