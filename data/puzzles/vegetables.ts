import { defineCategory } from "./build";
import tiers from "../tiers/vegetables";

// Tags: ug = grows underground, ro = root, tu = tuber, corm or rhizome, al = allium,
// br = cabbage family (brassica), lg = leafy green, nf = nightshade, cu = gourd family,
// le = legume, be = bean, ap = carrot family, bf = botanically a fruit, am = native to the Americas
const data = `
# Roots
@ ug ro
ap: Carrot
Beetroot | Beet | Beets
br: Radish
br: Turnip
ap: Parsnip
br: Rutabaga | Swede
ap: Celeriac | Celery Root
br: Daikon | Mooli
br: Horseradish
br: Wasabi
am: Jicama | Yam Bean
Salsify
Burdock | Gobo
am: Cassava | Yuca | Manioc
am: Sweet Potato | Kumara
am: Yacon
ap: Parsley Root | Hamburg Parsley
# Tubers, corms and rhizomes
@ ug tu
am nf: Potato | Spud
Yam
Taro
am: Jerusalem Artichoke | Sunchoke
am: Oca
am: Ulluco
Water Chestnut
Lotus Root
# Alliums
@ ug al
Onion
Red Onion
Garlic
Leek
Shallot
Chives
Spring Onion | Scallion | Green Onion
Wild Garlic | Ramps | Ramsons
Elephant Garlic
Pearl Onion
# Brassicas
@ br
Cabbage
lg: Napa Cabbage | Chinese Cabbage
lg: Bok Choy | Pak Choi | Pak Choy
lg: Kale
lg: Collard Greens | Collards
lg: Mustard Greens
lg: Arugula | Rocket
lg: Watercress | Cress
Broccoli
Broccolini | Tenderstem Broccoli
Cauliflower
Romanesco
Brussels Sprouts | Brussel Sprouts
Kohlrabi
Savoy Cabbage
Red Cabbage
# Leafy greens
@ lg
Lettuce
Romaine | Cos Lettuce | Romaine Lettuce
Iceberg Lettuce | Iceberg
Spinach
Swiss Chard | Chard
Endive
Radicchio
Sorrel
Lamb's Lettuce | Mache | Corn Salad
Purslane
@
# Nightshades
nf bf: Tomato
nf bf: Eggplant | Aubergine | Brinjal
am nf bf: Bell Pepper | Capsicum | Sweet Pepper
am nf bf: Chili Pepper | Chilli | Chile
am nf bf: Jalapeno
am nf bf: Habanero
am nf bf: Tomatillo
am nf bf: Poblano
# Gourds
@ cu bf
Cucumber
Gherkin
am: Zucchini | Courgette
am: Pumpkin
am: Butternut Squash | Butternut
am: Acorn Squash
am: Spaghetti Squash
am: Pattypan Squash | Pattypan
am: Yellow Squash | Summer Squash
am: Marrow
am: Chayote | Choko
Bitter Melon | Bitter Gourd | Karela
Bottle Gourd | Calabash | Lauki
Luffa | Ridge Gourd | Loofah
# Legumes
@ le
Pea | Green Pea | Garden Pea
Snow Pea | Mangetout
Sugar Snap Pea | Snap Pea
Chickpea | Garbanzo Bean | Garbanzo
Lentil
be: Broad Bean | Fava Bean
be: Soybean | Soya Bean | Edamame
be: Mung Bean
be: Adzuki Bean | Azuki Bean
be: Black-eyed Pea | Black-eyed Bean | Cowpea
@ le be am
Green Bean | String Bean | French Bean
Lima Bean | Butter Bean
Runner Bean
Kidney Bean
Black Bean
Pinto Bean
Navy Bean | Haricot Bean
Cannellini Bean | Cannellini
@
# Others
ap: Celery
ap: Fennel
Asparagus
Artichoke | Globe Artichoke
bf: Okra | Lady's Finger | Bhindi
am bf: Corn | Sweetcorn | Maize
Mushroom
Bean Sprouts
Bamboo Shoots
Rhubarb
Cardoon
Fiddlehead | Fiddlehead Fern
Samphire | Sea Asparagus
am bf: Avocado
`;

export const vegetables = defineCategory({
  slug: "vegetables",
  name: "Vegetables",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a vegetable."],
      ["-ug", "Name a vegetable that grows above ground."],
      ["ug", "Name a vegetable that grows underground."],
      ["am", "Name a vegetable that originally comes from the Americas."],
      ["al,br", "Name an allium (onion family) or a brassica (cabbage family)."],
      ["ap", "Name a vegetable in the carrot family (Apiaceae)."],
      ["nf", "Name a vegetable in the nightshade family."],
    ],
    [
      ["*", "Name a vegetable."],
      ["-am", "Name a vegetable that doesn't originally come from the Americas."],
      ["bf,le", "Name a vegetable that is botanically a fruit, or a legume."],
      ["br,lg", "Name a brassica (cabbage family) or a leafy green."],
      ["-ug -bf", "Name a vegetable that grows above ground and isn't botanically a fruit."],
      ["cu", "Name a vegetable in the gourd family."],
      ["al", "Name an allium: onions, garlic and their relatives."],
    ],
    [
      ["*", "Name a vegetable."],
      ["-bf", "Name a vegetable that isn't botanically a fruit."],
      ["le,cu", "Name a legume or a vegetable in the gourd family."],
      ["ug", "Name a vegetable that grows underground."],
      ["-am", "Name a vegetable that doesn't originally come from the Americas."],
      ["be", "Name a bean."],
      ["tu", "Name a tuber, corm or rhizome vegetable (like the potato)."],
    ],
  ],
});
