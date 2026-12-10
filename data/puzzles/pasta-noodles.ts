import { defineCategory } from "./build";

// Tags: pa = Italian pasta, lo = long pasta, tb = tube, fd = filled, st = short shape,
// sh = sheet, lt = named after an object, animal or body part (farfalle = butterflies),
// nd = noodle or noodle dish from Asia, jp = Japanese noodle, cn = Chinese noodle
const data = `
# Long pasta
pa lo: Spaghetti
pa lo lt: Linguine
pa lo: Fettuccine
pa lo: Tagliatelle
pa lo: Pappardelle
pa lo: Bucatini
pa lo lt: Capellini | Angel Hair
pa lo lt: Vermicelli
pa lo: Bigoli
pa lo: Pici
pa lo: Spaghettini
pa lo: Trenette
pa lo: Tagliolini | Taglierini
pa lo: Mafaldine | Reginette
pa lo: Fusilli Lunghi
pa lo: Chitarra | Spaghetti alla Chitarra
pa lo: Ziti Lunghi
pa sh: Lasagne | Lasagna
# Tubes
pa tb lt: Penne
pa tb: Rigatoni
pa tb: Ziti
pa tb: Macaroni | Elbow Macaroni
pa tb: Paccheri
pa tb lt: Ditalini
pa tb: Tortiglioni
pa tb lt: Mezze Maniche
pa tb: Garganelli
pa tb: Calamarata
pa tb lt: Cavatappi
pa tb lt: Candele
pa tb lt: Sedani
pa tb fd: Cannelloni
pa tb fd: Manicotti
# Filled
pa fd: Ravioli
pa fd: Tortellini
pa fd: Tortelloni
pa fd: Agnolotti
pa fd lt: Cappelletti
pa fd lt: Mezzelune
pa fd: Culurgiones
pa fd: Anolini
pa fd lt: Caramelle
pa fd: Fagottini
pa fd lt: Sacchetti
pa fd: Pansoti
# Short shapes
pa st lt: Farfalle | Bow Ties
pa st lt: Fusilli
pa st lt: Orecchiette
pa st lt: Conchiglie | Shells
pa st: Rotini
pa st lt: Gemelli
pa st lt: Radiatori
pa st lt: Campanelle
pa st lt: Orzo | Risoni
pa st: Casarecce
pa st lt: Strozzapreti
pa st: Trofie
pa st: Cavatelli
pa st lt: Lumache
pa st lt: Ruote | Rotelle | Wagon Wheels
pa st lt: Stelline
pa st lt: Acini di Pepe
pa st: Fregola
pa st: Malloreddus
pa st: Corzetti
pa st lt: Creste di Gallo
pa st lt: Conchiglioni
pa st lt: Anelli
pa st: Alfabeto | Alphabet Pasta
pa: Gnocchi
Spatzle
pa: Pastina
# Asian noodles
nd jp: Udon
nd jp: Soba
nd jp: Ramen
nd jp: Somen
nd jp: Shirataki
nd jp: Hiyamugi
nd jp: Yakisoba
nd cn: Lo Mein
nd cn: Chow Mein
nd cn: Ho Fun | Shahe Fen | Hor Fun
nd cn: Biang Biang | Biangbiang Noodles
nd cn: Dan Dan Noodles | Dan Dan
nd cn: Lamian | Hand-pulled Noodles
nd cn: Knife-cut Noodles | Daoxiao Mian
nd cn: Misua
nd cn: Yi Mein | Longevity Noodles
nd cn: Crossing the Bridge Noodles
nd: Rice Noodles
nd: Glass Noodles | Cellophane Noodles | Bean Thread Noodles
nd: Rice Vermicelli
nd: Egg Noodles
nd: Pho
nd: Pad Thai
nd: Pad See Ew
nd: Laksa
nd: Mee Goreng | Mie Goreng
nd: Bun Cha
nd: Japchae
nd: Naengmyeon
nd: Jjajangmyeon
nd: Ramyeon
nd: Khao Soi
nd: Hokkien Mee
nd: Char Kway Teow
nd: Pancit
nd: Idiyappam | String Hoppers
nd: Sevai
nd: Hakka Noodles
nd: Maggi
nd: Instant Noodles
`;

export const pastaNoodles = defineCategory({
  slug: "pasta-noodles",
  name: "Pasta & Noodles",
  data,
  sets: [
    [
      ["*", "Name a pasta or noodle."],
      ["pa", "Name a kind of Italian pasta."],
      ["lt", "Name a pasta whose Italian name means an object, animal or body part."],
      ["tb", "Name a tube-shaped pasta."],
      ["fd", "Name a filled pasta."],
      ["pa ^p", "Name an Italian pasta that starts with P."],
      ["st lt", "Name a short pasta whose name means an object, animal or body part."],
    ],
    [
      ["*", "Name a pasta or noodle."],
      ["nd", "Name an Asian noodle or noodle dish."],
      ["cn", "Name a Chinese noodle or noodle dish."],
      ["jp", "Name a Japanese noodle."],
      ["lo", "Name a long Italian pasta."],
      ["pa ^c", "Name an Italian pasta that starts with C."],
      ["pa ^t", "Name an Italian pasta that starts with T."],
    ],
    [
      ["*", "Name a pasta or noodle."],
      ["pa", "Name a kind of Italian pasta."],
      ["st", "Name a short pasta shape."],
      ["lo", "Name a long pasta."],
      ["pa ^m/f", "Name an Italian pasta that starts with M or F."],
      ["pa ^r/g", "Name an Italian pasta that starts with R or G."],
      ["pa ^s/b", "Name an Italian pasta that starts with S or B."],
    ],
  ],
});
