// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[pasta-noodles-1 #1] Name a pasta or noodle.
uncommon: Pansoti | Tagliatelle | Jjajangmyeon | Tortellini | Fettuccine | Cavatappi | Rigatoni | Ziti | Linguine | Idiyappam | Char Kway Teow | Naengmyeon | Pappardelle | Japchae | Fusilli | Rotini | Agnolotti | Penne | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Conchiglioni | Cavatelli | Tagliolini | Casarecce | Hokkien Mee | Strozzapreti | Fagottini | Misua | Somen | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni
rare: Bigoli | Trofie | Gemelli | Alfabeto | Malloreddus | Culurgiones | Mee Goreng | Sevai | Trenette | Calamarata | Mezzelune | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Hiyamugi | Sedani | Chitarra | Sacchetti | Fusilli Lunghi | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles

[pasta-noodles-1 #2] Name an Italian pasta.
uncommon: Linguine | Pappardelle | Fusilli | Rotini | Agnolotti | Penne | Cannelloni | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Conchiglioni | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fagottini | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli
rare: Trofie | Gemelli | Alfabeto | Malloreddus | Culurgiones | Trenette | Calamarata | Mezzelune | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Sedani | Chitarra | Sacchetti | Fusilli Lunghi | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-1 #3] Name an Italian pasta that isn't named after an object, animal or body part.
uncommon: Fettuccine | Rigatoni | Ziti | Pappardelle | Rotini | Agnolotti | Cannelloni | Pastina | Mafaldine | Paccheri | Cavatelli | Tagliolini | Casarecce | Fagottini | Fregola | Pici | Tortelloni
rare: Bigoli | Trofie | Alfabeto | Malloreddus | Culurgiones | Trenette | Calamarata | Garganelli | Corzetti | Tortiglioni | Chitarra | Fusilli Lunghi | Ziti Lunghi | Anolini

[pasta-noodles-1 #4] Name a short pasta shape or a long pasta.
uncommon: Fusilli | Rotini | Mafaldine | Capellini | Farfalle | Radiatori | Conchiglie | Conchiglioni | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fregola | Campanelle | Ruote | Pici
rare: Bigoli | Trofie | Gemelli | Alfabeto | Malloreddus | Trenette | Corzetti | Stelline | Anelli | Chitarra | Fusilli Lunghi | Ziti Lunghi | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-1 #5] Name a noodle or pasta that isn't Italian.
uncommon: Soba | Shirataki | Yakisoba | Laksa | Pad See Ew | Lo Mein | Pancit | Jjajangmyeon | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Lamian | Ramyeon | Hakka Noodles | Hokkien Mee
rare: Misua | Somen | Mee Goreng | Sevai | Hiyamugi | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles

[pasta-noodles-2 #1] Name a pasta or noodle.
uncommon: Pansoti | Tagliatelle | Jjajangmyeon | Tortellini | Fettuccine | Cavatappi | Rigatoni | Ziti | Linguine | Idiyappam | Char Kway Teow | Naengmyeon | Pappardelle | Japchae | Fusilli | Rotini | Agnolotti | Penne | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Conchiglioni | Cavatelli | Tagliolini | Casarecce | Hokkien Mee | Strozzapreti | Fagottini | Misua | Somen | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni
rare: Bigoli | Trofie | Gemelli | Alfabeto | Malloreddus | Culurgiones | Mee Goreng | Sevai | Trenette | Calamarata | Mezzelune | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Hiyamugi | Sedani | Chitarra | Sacchetti | Fusilli Lunghi | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles

[pasta-noodles-2 #2] Name a pasta or noodle that isn't named after an object, animal or body part.
uncommon: Pancit | Manicotti | Bucatini | Ravioli | Pansoti | Tagliatelle | Jjajangmyeon | Tortellini | Fettuccine | Rigatoni | Ziti | Idiyappam | Char Kway Teow | Naengmyeon | Pappardelle | Japchae | Rotini | Agnolotti | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Pastina | Mafaldine | Paccheri | Cavatelli | Tagliolini | Casarecce | Hokkien Mee | Fagottini | Misua | Somen | Fregola
rare: Pici | Tortelloni | Bigoli | Trofie | Alfabeto | Malloreddus | Culurgiones | Mee Goreng | Sevai | Trenette | Calamarata | Garganelli | Corzetti | Tortiglioni | Hiyamugi | Chitarra | Fusilli Lunghi | Ziti Lunghi | Anolini | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles

[pasta-noodles-2 #3] Name an Asian noodle or a filled pasta.
uncommon: Lo Mein | Pancit | Manicotti | Ravioli | Pansoti | Jjajangmyeon | Tortellini | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Agnolotti | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Hokkien Mee | Fagottini | Misua | Somen | Cappelletti | Tortelloni
rare: Culurgiones | Mee Goreng | Sevai | Mezzelune | Hiyamugi | Sacchetti | Anolini | Caramelle | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles

[pasta-noodles-2 #4] Name an Asian noodle or noodle dish.
uncommon: Shirataki | Yakisoba | Laksa | Pad See Ew | Lo Mein | Pancit | Jjajangmyeon | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Lamian | Ramyeon | Hakka Noodles | Hokkien Mee | Misua
rare: Somen | Mee Goreng | Sevai | Hiyamugi | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles

[pasta-noodles-2 #5] Name an Italian pasta.
uncommon: Linguine | Pappardelle | Fusilli | Rotini | Agnolotti | Penne | Cannelloni | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Conchiglioni | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fagottini | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli
rare: Trofie | Gemelli | Alfabeto | Malloreddus | Culurgiones | Trenette | Calamarata | Mezzelune | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Sedani | Chitarra | Sacchetti | Fusilli Lunghi | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-3 #1] Name a pasta or noodle.
uncommon: Pansoti | Tagliatelle | Jjajangmyeon | Tortellini | Fettuccine | Cavatappi | Rigatoni | Ziti | Linguine | Idiyappam | Char Kway Teow | Naengmyeon | Pappardelle | Japchae | Fusilli | Rotini | Agnolotti | Penne | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Conchiglioni | Cavatelli | Tagliolini | Casarecce | Hokkien Mee | Strozzapreti | Fagottini | Misua | Somen | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni
rare: Bigoli | Trofie | Gemelli | Alfabeto | Malloreddus | Culurgiones | Mee Goreng | Sevai | Trenette | Calamarata | Mezzelune | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Hiyamugi | Sedani | Chitarra | Sacchetti | Fusilli Lunghi | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles

[pasta-noodles-3 #2] Name an Italian pasta.
uncommon: Linguine | Pappardelle | Fusilli | Rotini | Agnolotti | Penne | Cannelloni | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Conchiglioni | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fagottini | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli
rare: Trofie | Gemelli | Alfabeto | Malloreddus | Culurgiones | Trenette | Calamarata | Mezzelune | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Sedani | Chitarra | Sacchetti | Fusilli Lunghi | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-3 #3] Name a noodle or pasta that isn't Italian.
uncommon: Soba | Shirataki | Yakisoba | Laksa | Pad See Ew | Lo Mein | Pancit | Jjajangmyeon | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Lamian | Ramyeon | Hakka Noodles | Hokkien Mee
rare: Misua | Somen | Mee Goreng | Sevai | Hiyamugi | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles

[pasta-noodles-3 #4] Name a short pasta shape or a long pasta.
uncommon: Fusilli | Rotini | Mafaldine | Capellini | Farfalle | Radiatori | Conchiglie | Conchiglioni | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fregola | Campanelle | Ruote | Pici
rare: Bigoli | Trofie | Gemelli | Alfabeto | Malloreddus | Trenette | Corzetti | Stelline | Anelli | Chitarra | Fusilli Lunghi | Ziti Lunghi | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-3 #5] Name an Asian noodle or a filled pasta.
uncommon: Lo Mein | Pancit | Manicotti | Ravioli | Pansoti | Jjajangmyeon | Tortellini | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Agnolotti | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Hokkien Mee | Fagottini | Misua | Somen | Cappelletti | Tortelloni
rare: Culurgiones | Mee Goreng | Sevai | Mezzelune | Hiyamugi | Sacchetti | Anolini | Caramelle | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Noodles | Glass Noodles | Rice Vermicelli | Egg Noodles | Bun Cha | Instant Noodles
`;
export default tiers;
