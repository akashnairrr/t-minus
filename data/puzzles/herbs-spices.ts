import { defineCategory } from "./build";

// Tags: hb = herb, mt = mint family, mb = a mint or basil, ap = carrot family, sp = spice,
// sd = seed, bk = bark, root or rhizome, cp = made from chilis, pp = "pepper" that isn't a chili,
// fr = from a fruit or berry, am = native to the Americas, bl = blend, in = Indian blend,
// me = Middle Eastern or African blend, sw = often used in sweet baking, co = also a colour name
const data = `
# Mint family herbs
@ hb mt
mb co: Mint | Pudina
mb: Peppermint
mb: Spearmint
mb: Apple Mint
mb: Pennyroyal
mb: Water Mint
mb: Basil | Sweet Basil
mb: Thai Basil
mb: Holy Basil | Tulsi
mb: Lemon Basil
Oregano
Marjoram
Thyme
Rosemary
co: Sage
co sw: Lavender
Lemon Balm
Savory | Summer Savory | Winter Savory
Hyssop
Catnip | Catmint
Shiso | Perilla
# Carrot family herbs
@ hb ap
Parsley
Coriander | Cilantro | Dhania | Coriander Leaves
Dill
Chervil
Lovage
@
# Other herbs
@ hb
Bay Leaf | Bay Leaves | Bay
Chives
Tarragon
Lemongrass
Curry Leaves | Curry Leaf
Sorrel
Stevia
Borage
Kaffir Lime Leaves | Makrut Lime Leaves | Lime Leaves
Fenugreek Leaves | Methi | Kasuri Methi
am: Epazote
Pandan | Pandan Leaves
am: Culantro
Lemon Verbena
Chamomile
am: Hoja Santa
am: Mexican Oregano
# Seeds
@ sp sd
ap: Cumin | Jeera
ap: Coriander Seed | Coriander Seeds
ap: Fennel Seed | Fennel | Saunf
co: Mustard Seed | Mustard | Rai
ap: Caraway | Caraway Seed
Nigella | Nigella Seed | Kalonji | Black Cumin
Sesame | Sesame Seed
sw: Poppy Seed | Poppy Seeds
Fenugreek | Fenugreek Seed
sw fr: Cardamom | Elaichi | Cardamon
ap: Celery Seed
ap sw: Anise | Aniseed
ap: Ajwain | Carom Seed
ap: Dill Seed
sw co: Nutmeg
am: Annatto | Achiote
# Bark, roots and rhizomes
@ sp bk
sw co: Cinnamon | Dalchini
Cassia
sw co: Ginger
Turmeric | Haldi
Galangal
Licorice Root | Liquorice
Horseradish
Wasabi
Orris Root
ap: Asafoetida | Hing
# Chili spices
@ sp cp am fr
co: Paprika
co: Cayenne | Cayenne Pepper
co: Chili Powder | Chilli Powder
Chili Flakes | Red Pepper Flakes | Crushed Red Pepper
Chipotle
Kashmiri Chili | Kashmiri Chilli
Aleppo Pepper
Piment d'Espelette | Espelette Pepper
Ancho
Gochugaru
# Peppers that aren't chilis
@ sp pp
fr: Black Pepper | Pepper | Peppercorn
fr: White Pepper
fr: Green Peppercorn | Green Pepper
fr am: Pink Peppercorn | Pink Pepper
fr: Long Pepper | Pippali
fr: Sichuan Pepper | Szechuan Pepper
fr: Grains of Paradise
fr am sw: Allspice | Jamaica Pepper | Pimento
# Other spices
@ sp
fr sw: Star Anise
fr: Juniper | Juniper Berries
fr am sw co: Vanilla
fr: Sumac
fr: Amchur | Mango Powder | Amchoor
fr: Kokum
sw: Clove | Cloves | Laung
sw: Mace
sw co: Saffron | Kesar
Caper | Capers
Dried Lime | Black Lime | Loomi
fr: Tamarind
am: File Powder | Sassafras
# Blends
@ bl
in: Garam Masala
in: Curry Powder
in: Panch Phoron
in: Chaat Masala
in: Sambar Powder
in: Tandoori Masala
in: Chana Masala
in: Pav Bhaji Masala
me: Za'atar | Zaatar
me: Ras el Hanout
me: Baharat
me: Berbere
me: Dukkah | Duqqa
me: Harissa
me: Advieh
me: Hawaij
Chinese Five Spice | Five Spice | Five-spice
Shichimi Togarashi | Shichimi
Furikake
Herbes de Provence
Bouquet Garni
Fines Herbes
sw: Mixed Spice
sw: Pumpkin Spice | Pumpkin Pie Spice
Cajun Seasoning
Jerk Seasoning
Old Bay
Italian Seasoning
Adobo Seasoning
`;

export const herbsSpices = defineCategory({
  slug: "herbs-spices",
  name: "Herbs & Spices",
  data,
  sets: [
    [
      ["*", "Name a herb or spice."],
      ["hb", "Name a herb."],
      ["mt", "Name a herb in the mint family."],
      ["ap", "Name a herb or spice from the carrot family."],
      ["hb ap", "Name a leafy herb from the carrot family."],
      ["hb -mt -ap", "Name a herb that isn't in the mint or carrot family."],
      ["mb", "Name a kind of mint or basil."],
    ],
    [
      ["*", "Name a herb or spice."],
      ["sp", "Name a spice."],
      ["sd", "Name a spice that is a seed."],
      ["bk", "Name a spice made from bark, a root or a rhizome."],
      ["cp", "Name a spice made from chili peppers."],
      ["pp", 'Name a "pepper" spice that isn\'t made from chilis.'],
      ["fr", "Name a spice made from a fruit or berry."],
    ],
    [
      ["*", "Name a herb or spice."],
      ["am", "Name a herb or spice that comes from the Americas."],
      ["bl", "Name a spice blend or seasoning mix."],
      ["me", "Name a spice blend from the Middle East or Africa."],
      ["in", "Name an Indian spice blend (masala)."],
      ["sw", "Name a spice often used in sweet baking."],
      ["co", "Name a herb or spice whose name is also a colour."],
    ],
  ],
});
