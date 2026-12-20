import { defineCategory } from "./build";
import tiers from "../tiers/trees";

// Tags: cf = conifer, pn = pine, sf = spruce or fir, cd = "cedar" in its name, pm = palm,
// ok = oak, mp = maple, wl = willow or poplar, bf = birch family, fr = grown for fruit,
// nt = grown for nuts, fg = fig, tm = famous for its timber, tr = tropical, in = native to India,
// au = native to Australia, af = native to Africa
const data = `
# Conifers
cf pn: Pine
cf pn: Scots Pine
cf pn: Ponderosa Pine
cf pn: Bristlecone Pine
cf pn: Lodgepole Pine
cf pn: Stone Pine | Umbrella Pine
cf pn: White Pine | Eastern White Pine
cf pn: Loblolly Pine
cf pn: Monterey Pine
cf pn: Aleppo Pine
cf pn: Chir Pine
cf pn: Jack Pine
cf pn: Pinyon Pine | Pinyon
cf pn: Longleaf Pine
cf sf: Spruce
cf sf: Norway Spruce
cf sf: Blue Spruce
cf sf: Sitka Spruce
cf sf: White Spruce
cf sf: Black Spruce
cf sf: Engelmann Spruce
cf sf: Fir
cf sf: Douglas Fir
cf sf: Balsam Fir
cf sf: Noble Fir
cf sf: Fraser Fir
cf sf: Nordmann Fir
cf sf: Grand Fir
cf sf: Silver Fir
cf cd: Cedar
cf cd: Cedar of Lebanon
cf cd: Atlas Cedar
cf cd: Cyprus Cedar
cf cd: Western Red Cedar | Thuja | Arborvitae
cf cd: Eastern Red Cedar
cf cd: Japanese Cedar | Sugi
cf cd: Incense Cedar
cf cd in: Deodar | Deodar Cedar
cf: Larch
cf: Tamarack
cf: Cypress
cf: Leyland Cypress
cf: Monterey Cypress
cf: Italian Cypress
cf: Bald Cypress
cf: Coast Redwood | Redwood
cf: Giant Sequoia | Sequoia
cf: Dawn Redwood
cf: Yew
cf: Juniper
cf: Hemlock
cf: Monkey Puzzle
cf: Kauri
cf au: Wollemi Pine
cf au: Norfolk Island Pine
cf au: Bunya Pine
# Palms
pm tr: Coconut Palm | Coconut Tree
pm tr af: Oil Palm
pm tr: Sago Palm
pm tr: Royal Palm
pm tr: Fan Palm
pm tr: Areca Palm | Betel Palm | Betel Nut Palm
pm tr: Palmyra Palm
pm tr: Bismarck Palm
pm tr: Foxtail Palm
pm tr: Raffia Palm
pm tr: Nipa Palm
pm tr: Coco de Mer
pm tr: Carnauba
pm tr: Talipot Palm
pm tr: Sugar Palm
pm tr: Queen Palm
pm tr: Bottle Palm
pm: Date Palm
pm: Canary Island Date Palm
pm: Washingtonia | California Fan Palm
pm: Windmill Palm | Chusan Palm
# Oaks and maples
ok: Oak
ok: English Oak | Pedunculate Oak
ok: Sessile Oak
ok: White Oak
ok: Red Oak
ok: Live Oak
ok: Holm Oak
ok: Turkey Oak
ok: Bur Oak
ok: Pin Oak
ok: Scarlet Oak
ok: Black Oak
ok: Valley Oak
ok: Post Oak
ok tm: Cork Oak
mp: Maple
mp: Sugar Maple
mp: Red Maple
mp: Silver Maple
mp: Japanese Maple
mp: Norway Maple
mp: Sycamore | Sycamore Maple
mp: Field Maple
mp: Box Elder
mp: Paperbark Maple
mp: Bigleaf Maple
mp: Striped Maple
# Willows, poplars and birches
wl: Willow
wl: Weeping Willow
wl: Crack Willow
wl: Goat Willow | Pussy Willow
wl: Poplar
wl: Black Poplar
wl: Lombardy Poplar
wl: White Poplar
wl: Aspen
wl: Quaking Aspen
wl: Cottonwood
bf: Birch
bf: Silver Birch
bf: Paper Birch
bf: River Birch
bf: Alder
bf: Hornbeam
bf nt: Hazel | Hazelnut Tree
# Fruit and nut trees
fr: Apple Tree | Apple
fr: Pear Tree | Pear
fr: Cherry Tree | Cherry
fr: Plum Tree | Plum
fr: Peach Tree | Peach
fr: Apricot Tree | Apricot
fr: Orange Tree | Orange
fr: Lemon Tree | Lemon
fr: Lime Tree | Lime
fr: Fig Tree | Fig
fr: Olive Tree | Olive
fr: Pomegranate Tree | Pomegranate
fr: Persimmon Tree | Persimmon
fr: Quince Tree | Quince
fr: Mulberry Tree | Mulberry
fr: Loquat Tree | Loquat
fr: Medlar Tree | Medlar
fr: Crab Apple Tree | Crab Apple
fr tr: Avocado Tree | Avocado
fr tr: Papaya Tree | Papaya
fr tr: Guava Tree | Guava
fr tr: Lychee Tree | Lychee
fr tr: Breadfruit Tree | Breadfruit
fr tr: Durian Tree | Durian
fr tr: Tamarind Tree | Tamarind
fr tr: Cacao Tree | Cacao | Cocoa Tree
fr tr in: Mango Tree | Mango
fr tr in: Jackfruit Tree | Jackfruit
fr tr in: Jamun | Java Plum
fr tr in: Amla | Indian Gooseberry
nt: Walnut
nt: Black Walnut
nt: Sweet Chestnut | Chestnut
nt: Almond Tree | Almond
nt: Pecan
nt: Pistachio
nt tm: Hickory
nt: Butternut
nt: Horse Chestnut | Conker Tree
nt tr: Cashew Tree | Cashew
nt tr: Brazil Nut Tree | Brazil Nut
nt tr: Candlenut
nt af: Kola | Cola Tree
nt af: Shea | Shea Tree
nt au: Macadamia
# Figs
fg: Weeping Fig
fg af: Sycamore Fig
fg tr in: Banyan
fg tr in: Peepal | Sacred Fig | Bodhi Tree | Pipal
fg tr: Rubber Fig | Rubber Plant
fg tr: Strangler Fig
fg au: Moreton Bay Fig
# Timber and tropical trees
tm tr in: Teak
tm tr in: Sandalwood
tm tr in: Sal
tm tr in: Indian Rosewood | Sheesham
tm tr: Mahogany
tm tr: Ebony
tm tr: Rosewood
tm tr: Balsa
tm tr af: Iroko
tm tr af: Sapele
tm tr: Padauk
tm tr af: African Mahogany
tr in: Neem
tr in: Ashoka
tr in: Arjuna
tr in: Palash | Flame of the Forest
tr in: Mahua
tr in: Kadamba
tr: Kapok | Ceiba
tr: Rubber Tree
tr: Jacaranda
tr: Gulmohar | Flame Tree | Royal Poinciana
tr: Cinnamon Tree
tr: Clove Tree
tr af: Baobab
tr af: Sausage Tree
tr af: Marula
tr af: Mopane
af: Fever Tree
af: Acacia | Thorn Tree
# Australian trees
au: Eucalyptus | Gum Tree
au: River Red Gum
au: Snow Gum
au: Wattle | Golden Wattle
au: Paperbark | Melaleuca
au: Tea Tree
au: Banksia
au: Coolibah
au: Kurrajong
au: Bottle Tree
au: Boab
# Others
tm: Ash
tm: Elm
tm: Beech
tm: Ironwood
Linden | Basswood
Rowan | Mountain Ash
Hawthorn
Holly
Magnolia
Dogwood
Tulip Tree
Sweetgum
London Plane | Plane Tree | Plane
American Sycamore
Ginkgo | Maidenhair Tree
Joshua Tree
Dragon Tree | Dragon's Blood Tree
Catalpa
Black Locust
Honey Locust
Mimosa | Silk Tree
Laburnum
Elder | Elderberry
Buckeye
Tamarisk
Mesquite
Cherry Blossom | Sakura
Judas Tree
Monkey Pod | Rain Tree
Wych Elm
Spindle
`;

export const trees = defineCategory({
  slug: "trees",
  name: "Trees",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a tree."],
      ["-tr", "Name a tree that isn't tropical."],
      ["cf", "Name a conifer."],
      ["cf -pn", "Name a conifer that isn't a pine."],
      ["ok,mp,wl", "Name an oak, a maple, a willow or a poplar."],
      ["sf", "Name a spruce or a fir."],
      ["cd", 'Name a tree with "cedar" in its name.'],
    ],
    [
      ["*", "Name a tree."],
      ["tr", "Name a tropical tree."],
      ["pm,tr", "Name a palm or another tropical tree."],
      ["nt,fr", "Name a tree grown for its fruit or nuts."],
      ["-cf", "Name a tree that isn't a conifer."],
      ["mp", "Name a maple (the sycamore counts)."],
      ["pm", "Name a palm tree (like the coconut palm)."],
    ],
    [
      ["*", "Name a tree."],
      ["-cf -tr", "Name a tree that is neither a conifer nor tropical."],
      ["in,au,af", "Name a tree native to India, Australia or Africa."],
      ["tm,cf", "Name a conifer or a tree famous for its timber."],
      ["fr", "Name a tree grown for its fruit."],
      ["wl", "Name a willow or a poplar (aspens and cottonwoods count)."],
      ["af", "Name a tree native to Africa."],
    ],
  ],
});
