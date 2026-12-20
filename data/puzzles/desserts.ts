import { defineCategory } from "./build";
import tiers from "../tiers/desserts";

// Tags: ck = cake, py = pie, tart or pastry, ic = frozen, cn = candy or confectionery,
// ch = chocolate is a main ingredient, fd = deep-fried, in = Indian, fr = French, it = Italian,
// jp = Japanese, uk = British
const data = `
# Indian
in fd: Gulab Jamun
in fd: Jalebi
in fd: Malpua
in fd: Imarti
in fd: Ghevar
in fd: Balushahi
in fd py: Gujiya
in fd: Shahi Tukda
in: Rasgulla | Rasgolla | Rosogolla
in: Rasmalai | Ras Malai
in: Ladoo | Laddu
in: Barfi | Burfi
in: Kaju Katli | Kaju Barfi
in: Peda
in: Halwa | Halva
in: Gajar Ka Halwa | Gajar Halwa
in: Kheer | Payasam
in ic: Kulfi
in ic: Falooda
in ic: Gola | Chuski
in: Sandesh
in: Mysore Pak
in: Soan Papdi
in: Modak
in: Shrikhand
in: Mishti Doi
in: Rabri
in: Phirni
in cn: Chikki
in: Petha
in: Kalakand
in: Cham Cham
in: Basundi
in: Puran Poli
in: Double Ka Meetha
# French
fr: Creme Brulee
fr: Macaron
fr py: Eclair
fr py: Mille-feuille | Napoleon
fr py: Profiterole | Cream Puff
fr py: Croquembouche
fr py: Tarte Tatin
fr py: Paris-Brest
fr py: Religieuse
fr py: Saint-Honore
fr py: Palmier
fr py: Kouign-amann
fr py: Croissant
fr py ch: Pain au Chocolat | Chocolatine
fr ck: Madeleine
fr ck: Financier
fr ck: Genoise
fr ck ch: Opera Cake
fr ck ch: Buche de Noel | Yule Log
fr: Souffle
fr: Crepe
fr: Clafoutis
fr ch: Chocolate Mousse | Mousse
fr: Creme Caramel | Flan
fr: Canele
fr fd: Beignet
# Italian
it: Tiramisu
it: Panna Cotta
it: Zabaglione
it: Panforte
it: Torrone
it ic: Gelato
it ic: Affogato
it ic: Semifreddo
it ic: Granita
it ic: Spumoni
it ic ch: Tartufo
it py fd: Cannoli
it py: Sfogliatella
it fd: Zeppole
it fd: Bomboloni
it fd: Struffoli
it: Biscotti | Cantucci
it: Amaretti
it ck: Panettone
it ck: Pandoro
it ck: Cassata
it ck ch: Torta Caprese
it: Maritozzo
# Cakes
ck: Cheesecake
ck ch: Black Forest Cake | Black Forest Gateau
ck: Red Velvet Cake
ck: Carrot Cake
ck uk: Victoria Sponge | Victoria Sandwich
ck uk: Battenberg
ck uk: Lemon Drizzle Cake
ck: Angel Food Cake
ck: Pound Cake
ck: Fruitcake | Christmas Cake
ck ch: Sachertorte | Sacher Torte
ck ch: Lamington
ck: Tres Leches Cake | Tres Leches
ck: Bundt Cake
ck: Chiffon Cake
ck: Sponge Cake
ck: Swiss Roll | Roulade
ck: Cupcake
ck ch: Lava Cake | Molten Chocolate Cake
ck ch: Chocolate Cake
ck ch: Devil's Food Cake
ck: Baumkuchen
ck jp: Castella | Kasutera
ck: Dobos Torte
ck: Linzer Torte
ck: Pineapple Upside-down Cake | Upside-down Cake
ck: Coffee Cake
ck: Muffin
ch: Brownie
# Pies and pastries
py: Apple Pie
py: Pecan Pie
py: Pumpkin Pie
py: Key Lime Pie
py: Cherry Pie
py: Lemon Meringue Pie
py ch: Mississippi Mud Pie
py uk: Banoffee Pie
py uk: Mince Pie
py uk: Bakewell Tart
py uk: Treacle Tart
py uk: Eccles Cake
py: Custard Tart
py: Pastel de Nata | Pasteis de Nata | Portuguese Custard Tart
py: Baklava
py: Apple Strudel | Strudel | Apfelstrudel
py: Danish Pastry | Danish
py: Cinnamon Roll | Cinnamon Bun
py: Mooncake
py: Kunafa | Knafeh | Kunefe
py: Rugelach
py: Hamantaschen
# British puddings
uk: Sticky Toffee Pudding
uk: Spotted Dick
uk: Trifle
uk: Eton Mess
uk: Jam Roly-poly
uk: Summer Pudding
uk: Christmas Pudding | Plum Pudding
uk: Bread and Butter Pudding
uk: Crumble | Apple Crumble
uk: Scone
uk: Shortbread
uk: Cranachan
uk: Jelly | Jell-O
# Frozen
ic: Ice Cream
ic: Sorbet
ic: Sherbet
ic: Frozen Yogurt | Froyo
ic: Popsicle | Ice Lolly
ic: Sundae
ic: Banana Split
ic: Baked Alaska
ic jp: Mochi Ice Cream
ic: Bingsu | Patbingsu
ic: Halo-halo
ic: Snow Cone | Shaved Ice
ic: Ice Cream Sandwich
# Confectionery
cn ch: Chocolate
cn ch: Fudge
cn: Toffee
cn: Caramel
cn: Nougat
cn: Marshmallow
cn: Liquorice | Licorice
cn: Gummy Bear | Gummies
cn: Jelly Bean
cn: Lollipop
cn: Candy Cane
cn: Cotton Candy | Candy Floss | Fairy Floss
cn ch: Chocolate Truffle | Truffle
cn: Praline
cn: Marzipan
cn: Turkish Delight | Lokum
cn: Peanut Brittle | Brittle
cn: Gobstopper | Jawbreaker
cn: Rock Candy | Rock
cn: Butterscotch
cn ch: Rocky Road
cn ch: Brigadeiro
# Japanese
jp: Mochi
jp: Dango
jp: Daifuku
jp: Dorayaki
jp: Taiyaki
jp: Yokan
jp: Anmitsu
jp: Melon Pan | Melonpan
# Other
fd: Churros | Churro
fd: Doughnut | Donut
fd: Funnel Cake
fd: Loukoumades
Pavlova
Meringue
Custard
Rice Pudding
Waffle
Pancake
Cookie | Biscuit
Alfajor
Dulce de Leche
Stroopwafel
Kaiserschmarrn
ch: S'more | Smores
Basbousa
`;

export const desserts = defineCategory({
  slug: "desserts",
  name: "Desserts & sweets",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a dessert or sweet."],
      ["-in", "Name a dessert or sweet that isn't Indian."],
      ["ck,py", "Name a cake, pie, tart or pastry."],
      ["fr,it,in,jp", "Name a dessert from France, Italy, India or Japan."],
      ["ch,ic", "Name a chocolate dessert or a frozen dessert."],
      ["cn", "Name a candy or confection (like toffee, fudge or nougat)."],
      ["fd", "Name a deep-fried dessert (like a doughnut or a churro)."],
    ],
    [
      ["*", "Name a dessert or sweet."],
      ["in,jp,fr", "Name a dessert from India, Japan or France."],
      ["in,it,uk", "Name a dessert from India, Italy or Britain."],
      ["-fd", "Name a dessert or sweet that isn't deep-fried."],
      ["ic,cn", "Name a frozen dessert, a candy or a confection."],
      ["ic", "Name a frozen dessert (like gelato or sorbet)."],
      ["ch", "Name a chocolate dessert (like a brownie)."],
    ],
    [
      ["*", "Name a dessert or sweet."],
      ["ck", "Name a cake."],
      ["py", "Name a pie, tart or pastry."],
      ["-in", "Name a dessert or sweet that isn't Indian."],
      ["fr,it,uk,jp", "Name a dessert from France, Italy, Britain or Japan."],
      ["fd", "Name a deep-fried dessert (like a doughnut or a churro)."],
      ["ch", "Name a chocolate dessert (like a brownie)."],
    ],
  ],
});
