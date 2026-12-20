import { defineCategory } from "./build";
import tiers from "../tiers/cheeses";

// Tags: fr / it / uk / nl / ch / gr / es / de / no / mx / us = from France / Italy / the UK /
// the Netherlands / Switzerland / Greece or Cyprus / Spain / Germany / the Nordic countries /
// Mexico / the US, gt = goat's milk, sh = sheep's milk, bf = buffalo's milk, bl = blue,
// pf = stretched-curd (pasta filata)
const data = `
# France
fr: Brie
fr: Camembert
fr: Comte | Comté
fr: Reblochon
fr: Munster
fr: Epoisses
fr: Pont-l'Eveque
fr: Livarot
fr: Morbier
fr: Beaufort
fr: Cantal
fr: Saint-Nectaire
fr: Tomme de Savoie
fr: Boursin
fr: Brillat-Savarin
fr: Mimolette
fr: Neufchatel
fr: Coulommiers
fr: Mont d'Or
fr: Abondance
fr: Langres
fr: Chaource
fr: Salers
fr: Port-Salut
fr ch: Raclette
fr ch: Vacherin Mont-d'Or | Vacherin
fr gt: Chevre | Goat Cheese | Goat's Cheese
fr gt: Crottin de Chavignol | Crottin
fr gt: Sainte-Maure de Touraine | Sainte-Maure
fr gt: Valencay
fr gt: Banon
fr gt: Bucheron
fr gt: Selles-sur-Cher
fr gt: Pouligny-Saint-Pierre
fr gt: Rocamadour
fr gt: Chabichou
fr bl: Bleu d'Auvergne
fr bl: Fourme d'Ambert
fr bl: Saint Agur
fr bl: Bleu de Gex
fr bl: Bleu des Causses
fr bl sh: Roquefort
fr sh: Ossau-Iraty
fr sh: Brebis
# Italy
it: Parmesan | Parmigiano-Reggiano | Parmigiano
it: Grana Padano
it: Ricotta
it: Mascarpone
it: Fontina
it: Taleggio
it: Asiago
it: Stracchino
it: Montasio
it: Bel Paese
it: Robiola
it: Castelmagno
it: Piave
it: Caciotta
it pf: Mozzarella | Fior di Latte
it pf: Provolone
it pf: Scamorza
it pf: Caciocavallo
it pf: Burrata
it pf: Bocconcini
it pf: Stracciatella
it pf bf: Buffalo Mozzarella | Mozzarella di Bufala
it bl: Gorgonzola
it sh: Pecorino
it sh: Pecorino Romano
it sh: Pecorino Sardo
it sh: Pecorino Toscano
it sh: Fiore Sardo
# UK
uk: Cheddar
uk: Red Leicester
uk: Double Gloucester
uk: Single Gloucester
uk: Wensleydale
uk: Lancashire
uk: Cheshire
uk: Caerphilly
uk: Stinking Bishop
uk: Cornish Yarg | Yarg
uk: Lincolnshire Poacher
uk: Derby
uk: Sage Derby
uk: Dunlop
uk: Swaledale
uk: Caboc
uk bl: Stilton
uk bl: Shropshire Blue
uk bl: Dorset Blue Vinny | Blue Vinny
uk bl: Stichelton
uk bl: Yorkshire Blue
uk bl: Perl Las
uk bl: Cornish Blue
uk bl: Blue Wensleydale
uk bl sh: Lanark Blue
uk bl sh: Beenleigh Blue
# Netherlands
nl: Gouda
nl: Edam
nl: Leerdammer
nl: Maasdam
nl: Leyden | Leidse Kaas
nl: Beemster
nl: Old Amsterdam
nl: Boerenkaas
# Switzerland
ch: Emmental | Emmentaler | Swiss Cheese
ch: Gruyere
ch: Appenzeller
ch: Tete de Moine
ch: Sbrinz
ch: Vacherin Fribourgeois
ch: Tilsiter
ch: Tomme Vaudoise
# Greece and Cyprus
gr sh gt: Feta
gr sh gt: Halloumi
gr sh: Kefalotyri
gr sh: Graviera
gr sh: Manouri
gr sh: Mizithra
gr sh: Kasseri
gr sh: Anthotyros
gr sh: Kefalograviera
gr: Metsovone
# Spain
es: Mahon
es: Tetilla
es: San Simon | San Simon da Costa
es: Arzua-Ulloa
es sh: Manchego
es sh: Idiazabal
es sh: Roncal
es sh: Zamorano
es sh: Torta del Casar
es bl: Cabrales
es bl: Valdeon
es bl: Picon | Picon Bejes-Tresviso
es gt: Murcia al Vino | Drunken Goat
es gt: Garrotxa
es gt: Majorero
# Germany
de: Limburger
de: Butterkase | Butterkäse
de: Quark
de: Bergkase | Bergkäse
de: Harzer
de: Handkase | Handkäse
de: Romadur
de: Allgauer Emmentaler
de: Weisslacker
de bl: Cambozola
# Nordic
no: Havarti
no: Jarlsberg
no: Vasterbotten | Västerbotten
no: Danbo
no: Esrom
no: Juustoleipa | Leipajuusto | Squeaky Cheese
no: Gamalost
no: Herrgardsost | Herrgård
no: Prastost | Prästost
no bl: Danish Blue | Danablu
no gt: Brunost | Gjetost | Brown Cheese
# Mexico
mx: Queso Fresco
mx: Oaxaca | Quesillo
mx: Cotija
mx: Panela
mx: Queso Blanco
mx: Chihuahua | Queso Menonita
mx: Asadero
mx: Requeson
# USA
us: Monterey Jack | Jack
us: Colby
us: Pepper Jack
us: American Cheese
us: Cream Cheese
us: Colby-Jack | Colby Jack
us: Brick Cheese
us: Teleme
us: String Cheese
us gt: Humboldt Fog
us bl: Maytag Blue
# Elsewhere
Paneer
Chhena
Kalari
Chhurpi
Cottage Cheese
Labneh
Akkawi
Nabulsi
Kashkaval
Sulguni
sh: Oscypek
sh: Bryndza
Gbejna
Queso Paisa
Cuajada
`;

export const cheeses = defineCategory({
  slug: "cheeses",
  name: "Cheeses",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a cheese."],
      ["fr,it,mx", "Name a cheese from France, Italy or Mexico."],
      ["fr,gr,us", "Name a cheese from France, Greece or the US."],
      ["-fr", "Name a cheese that isn't French."],
      ["gt,sh,bf", "Name a cheese made from goat's, sheep's or buffalo milk."],
      ["bl", "Name a blue cheese (like Stilton)."],
      ["pf", "Name a stretchy, stringy cheese like mozzarella."],
    ],
    [
      ["*", "Name a cheese."],
      ["-fr -it", "Name a cheese that isn't French or Italian."],
      ["it,es,gr,mx", "Name a cheese from Italy, Spain, Greece or Mexico."],
      ["uk,nl,ch,us", "Name a cheese from the UK, the Netherlands, Switzerland or the US."],
      ["-gt -sh -bf", "Name a cheese made from cow's milk."],
      ["gr,mx,no", "Name a cheese from Greece, Mexico or the Nordic countries."],
      ["pf", "Name a stretchy, stringy cheese like mozzarella."],
    ],
    [
      ["*", "Name a cheese."],
      ["-fr", "Name a cheese that isn't French."],
      ["fr,it,mx", "Name a cheese from France, Italy or Mexico."],
      ["gt,sh,bf", "Name a cheese made from goat's, sheep's or buffalo milk."],
      ["uk,nl,ch,us", "Name a cheese from the UK, the Netherlands, Switzerland or the US."],
      ["bl", "Name a blue cheese (like Stilton)."],
      ["gt", "Name a cheese made from goat's milk (like chèvre)."],
    ],
  ],
});
