import { defineCategory } from "./build";
import tiers from "../tiers/breads";

// Tags: fl = flatbread, rl = roll or bun, sw = sweet or enriched, fd = deep-fried, ry = made mainly from rye,
// in = Indian, fr = French, it = Italian, de = German or Austrian, uk = British or Irish,
// jw = Jewish, me = Middle Eastern or Turkish, mx = Latin American
const data = `
# Indian
in fl: Naan | Nan
in fl: Roti | Chapati | Chapatti | Phulka
in fl: Paratha | Parantha | Parotta
in fl fd: Puri | Poori
in fl fd: Bhatura | Bhature
in fl fd: Luchi
in fl: Kulcha
in fl: Thepla
in fl: Bhakri
in fl: Missi Roti
in fl: Rumali Roti
in fl: Tandoori Roti
in fl: Makki di Roti | Makki Ki Roti
in fl: Bajra Roti
in fl: Jowar Roti
in fl sw: Sheermal
in fl: Bakarkhani
in fl sw: Puran Poli
in fl: Pathiri
in fl: Appam
in fl: Dosa
in fl: Uttapam
in rl: Pav | Pao
# French
fr: Baguette
fr sw: Croissant
fr sw: Brioche
fr: Pain de Campagne
fr fl: Fougasse
fr: Ficelle
fr: Boule
fr: Pain de Mie
fr: Batard
# Italian
it fl: Focaccia
it: Ciabatta
it: Grissini | Breadsticks
it sw: Panettone
it sw: Pandoro
it sw: Colomba
it fl: Piadina
it fl: Pane Carasau
it fl: Schiacciata
it rl: Michetta | Rosetta
it: Pagnotta
# German and Austrian
de: Pretzel | Brezel
de ry: Pumpernickel
de ry: Schwarzbrot | Black Bread
de ry: Vollkornbrot
de sw: Stollen
de sw: Zopf | Hefezopf
de rl: Brotchen | Semmel
de rl: Kaiser Roll | Kaisersemmel
# British and Irish
uk: Soda Bread
uk: Crumpet
uk rl: English Muffin
uk sw: Bara Brith
uk sw rl: Teacake
uk sw rl: Hot Cross Bun
uk sw rl: Chelsea Bun
uk rl: Bap | Barm Cake
uk: Cottage Loaf
uk sw: Malt Loaf
uk fl: Oatcake
uk: Bloomer
uk fl: Bannock
# Jewish
jw sw: Challah
jw rl: Bagel
jw fl: Matzo | Matzah
jw rl: Bialy
jw sw: Babka
jw fl: Malawach
# Middle Eastern and Turkish
me fl: Pita | Pitta
me fl: Lavash
me fl: Barbari
me fl: Sangak
me fl: Taftan
me fl: Khubz
me fl: Manakish | Manakeesh
me rl: Simit
me fl: Pide
me: Ka'ak
me fl: Bazlama
me fl: Markook | Saj Bread
# Latin American
mx fl: Tortilla
mx fl: Arepa
mx rl: Pao de Queijo | Brazilian Cheese Bread
mx rl: Bolillo
mx sw rl: Concha
mx sw: Pan Dulce
mx fl: Pupusa
mx fl: Gordita
mx fd: Sopaipilla
mx rl: Telera
mx sw: Pan de Muerto
mx: Chipa
mx sw: Rosca de Reyes
# Elsewhere
ry: Rye Bread | Roggenbrot
ry: Rugbrod
ry: Borodinsky
ry fl: Knackebrod | Crispbread
fl: Injera
fl: Lefse
fl: Roti Canai | Roti Prata
fl: Scallion Pancake
fl: Lahoh
rl: Mantou
rl: Bao | Baozi | Steamed Bun
sw rl: Melon Pan | Melonpan
sw rl: Anpan
sw: Milk Bread | Shokupan
sw rl: Cinnamon Roll | Cinnamon Bun
fd: Youtiao
fd: Langos
fd: Fry Bread
Sourdough
White Bread | Sandwich Bread | Sliced Bread
Wholemeal Bread | Whole Wheat Bread | Brown Bread
Multigrain Bread
Cornbread
Damper
rl: Biscuit
rl: Dinner Roll | Bread Roll
rl: Parker House Roll
rl: Burger Bun | Hamburger Bun
rl: Hot Dog Bun
sw: Banana Bread
sw: Monkey Bread
`;

export const breads = defineCategory({
  slug: "breads",
  name: "Breads",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a kind of bread."],
      ["fl", "Name a flatbread."],
      ["-in", "Name a bread that isn't Indian."],
      ["in,me,mx", "Name a bread from India, the Middle East or Latin America."],
      ["-fl", "Name a bread that isn't a flatbread."],
      ["fr,it,mx", "Name a bread from France, Italy or Latin America (like a baguette)."],
      ["fd", "Name a deep-fried bread or dough (like a doughnut or a puri)."],
    ],
    [
      ["*", "Name a kind of bread."],
      ["-fl", "Name a bread that isn't a flatbread."],
      ["sw,rl", "Name a sweet or enriched bread, or a roll or bun."],
      ["fr,it,de,uk,in", "Name a bread from France, Italy, Germany, Britain or India."],
      ["-sw", "Name a bread that isn't sweet or enriched."],
      ["rl", "Name a bread roll or bun (like a bagel or a brioche)."],
      ["fd", "Name a deep-fried bread or dough (like a doughnut or a puri)."],
    ],
    [
      ["*", "Name a kind of bread."],
      ["-sw", "Name a bread that isn't sweet or enriched."],
      ["fl", "Name a flatbread."],
      ["fr,it,de,uk,mx", "Name a bread from France, Italy, Germany, Britain or Latin America."],
      ["in,me,uk", "Name a bread from India, the Middle East or Britain."],
      ["fr,it,mx", "Name a bread from France, Italy or Latin America (like a baguette)."],
      ["ry,jw", "Name a rye bread or a Jewish bread (like pumpernickel or challah)."],
    ],
  ],
});
