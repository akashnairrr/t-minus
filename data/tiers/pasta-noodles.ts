// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[pasta-noodles-1 #1] Name a pasta or noodle.
uncommon: Khao Soi | Shirataki | Pancit | Jjajangmyeon | Tortellini | Fettuccine | Cavatappi | Rigatoni | Ziti | Linguine | Idiyappam | Char Kway Teow | Naengmyeon | Pappardelle | Japchae | Fusilli | Agnolotti | Penne | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Cavatelli | Tagliolini | Casarecce | Hokkien Mee | Strozzapreti | Fagottini | Misua | Somen | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli | Trofie | Gemelli | Alfabeto | Rotini | Fusilli Lunghi | Glass Noodles
rare: Biang Biang | Malloreddus | Culurgiones | Mee Goreng | Sevai | Trenette | Calamarata | Mezzelune | Spaghettini | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Hiyamugi | Pansoti | Sedani | Conchiglioni | Chitarra | Sacchetti | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha

[pasta-noodles-1 #2] Name an Italian pasta.
uncommon: Fusilli | Agnolotti | Penne | Cannelloni | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fagottini | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli | Trofie | Gemelli | Alfabeto | Malloreddus | Rotini | Fusilli Lunghi
rare: Culurgiones | Trenette | Calamarata | Mezzelune | Spaghettini | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Pansoti | Sedani | Conchiglioni | Chitarra | Sacchetti | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-1 #3] Name an Italian pasta that isn't named after an object, animal or body part.
uncommon: Ziti | Pappardelle | Agnolotti | Cannelloni | Pastina | Mafaldine | Paccheri | Cavatelli | Tagliolini | Casarecce | Fagottini | Fregola | Pici | Tortelloni | Bigoli | Trofie | Alfabeto | Rotini | Fusilli Lunghi
rare: Malloreddus | Culurgiones | Trenette | Calamarata | Spaghettini | Garganelli | Corzetti | Tortiglioni | Pansoti | Chitarra | Ziti Lunghi | Anolini

[pasta-noodles-1 #4] Name a short pasta shape or a long pasta.
uncommon: Mafaldine | Capellini | Farfalle | Radiatori | Conchiglie | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fregola | Campanelle | Ruote | Pici | Bigoli | Trofie | Gemelli | Rotini | Fusilli Lunghi
rare: Alfabeto | Malloreddus | Trenette | Spaghettini | Corzetti | Stelline | Anelli | Conchiglioni | Chitarra | Ziti Lunghi | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-1 #5] Name a noodle or pasta that isn't Italian.
uncommon: Khao Soi | Soba | Shirataki | Yakisoba | Laksa | Pad See Ew | Lo Mein | Pancit | Jjajangmyeon | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Lamian | Ramyeon | Hakka Noodles | Hokkien Mee | Glass Noodles
rare: Biang Biang | Misua | Somen | Mee Goreng | Sevai | Hiyamugi | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha

[pasta-noodles-2 #1] Name a pasta or noodle.
uncommon: Khao Soi | Shirataki | Pancit | Jjajangmyeon | Tortellini | Fettuccine | Cavatappi | Rigatoni | Ziti | Linguine | Idiyappam | Char Kway Teow | Naengmyeon | Pappardelle | Japchae | Fusilli | Agnolotti | Penne | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Cavatelli | Tagliolini | Casarecce | Hokkien Mee | Strozzapreti | Fagottini | Misua | Somen | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli | Trofie | Gemelli | Alfabeto | Rotini | Fusilli Lunghi | Glass Noodles
rare: Biang Biang | Malloreddus | Culurgiones | Mee Goreng | Sevai | Trenette | Calamarata | Mezzelune | Spaghettini | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Hiyamugi | Pansoti | Sedani | Conchiglioni | Chitarra | Sacchetti | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha

[pasta-noodles-2 #2] Name a pasta or noodle that isn't named after an object, animal or body part.
uncommon: Khao Soi | Shirataki | Pancit | Manicotti | Bucatini | Ravioli | Tagliatelle | Jjajangmyeon | Tortellini | Fettuccine | Rigatoni | Ziti | Idiyappam | Char Kway Teow | Naengmyeon | Pappardelle | Japchae | Agnolotti | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Pastina | Mafaldine | Paccheri | Cavatelli | Tagliolini | Casarecce | Hokkien Mee | Fagottini | Misua | Somen | Fregola | Pici | Tortelloni | Bigoli | Rotini | Fusilli Lunghi | Glass Noodles
rare: Biang Biang | Trofie | Alfabeto | Malloreddus | Culurgiones | Mee Goreng | Sevai | Trenette | Calamarata | Spaghettini | Garganelli | Corzetti | Tortiglioni | Hiyamugi | Pansoti | Chitarra | Ziti Lunghi | Anolini | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha

[pasta-noodles-2 #3] Name an Asian noodle or a filled pasta.
uncommon: Khao Soi | Shirataki | Lo Mein | Pancit | Manicotti | Ravioli | Jjajangmyeon | Tortellini | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Agnolotti | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Hokkien Mee | Fagottini | Misua | Somen | Cappelletti | Tortelloni | Culurgiones | Glass Noodles
rare: Biang Biang | Mee Goreng | Sevai | Mezzelune | Hiyamugi | Pansoti | Sacchetti | Anolini | Caramelle | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha

[pasta-noodles-2 #4] Name an Asian noodle or noodle dish.
uncommon: Khao Soi | Shirataki | Yakisoba | Laksa | Pad See Ew | Lo Mein | Pancit | Jjajangmyeon | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Lamian | Ramyeon | Hakka Noodles | Hokkien Mee | Misua | Glass Noodles
rare: Biang Biang | Somen | Mee Goreng | Sevai | Hiyamugi | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha

[pasta-noodles-2 #5] Name an Italian pasta.
uncommon: Fusilli | Agnolotti | Penne | Cannelloni | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fagottini | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli | Trofie | Gemelli | Alfabeto | Malloreddus | Rotini | Fusilli Lunghi
rare: Culurgiones | Trenette | Calamarata | Mezzelune | Spaghettini | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Pansoti | Sedani | Conchiglioni | Chitarra | Sacchetti | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-3 #1] Name a pasta or noodle.
uncommon: Khao Soi | Shirataki | Pancit | Jjajangmyeon | Tortellini | Fettuccine | Cavatappi | Rigatoni | Ziti | Linguine | Idiyappam | Char Kway Teow | Naengmyeon | Pappardelle | Japchae | Fusilli | Agnolotti | Penne | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Cavatelli | Tagliolini | Casarecce | Hokkien Mee | Strozzapreti | Fagottini | Misua | Somen | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli | Trofie | Gemelli | Alfabeto | Rotini | Fusilli Lunghi | Glass Noodles
rare: Biang Biang | Malloreddus | Culurgiones | Mee Goreng | Sevai | Trenette | Calamarata | Mezzelune | Spaghettini | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Hiyamugi | Pansoti | Sedani | Conchiglioni | Chitarra | Sacchetti | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha

[pasta-noodles-3 #2] Name an Italian pasta.
uncommon: Fusilli | Agnolotti | Penne | Cannelloni | Pastina | Mafaldine | Capellini | Farfalle | Paccheri | Radiatori | Conchiglie | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fagottini | Fregola | Cappelletti | Campanelle | Ruote | Pici | Ditalini | Tortelloni | Bigoli | Trofie | Gemelli | Alfabeto | Malloreddus | Rotini | Fusilli Lunghi
rare: Culurgiones | Trenette | Calamarata | Mezzelune | Spaghettini | Garganelli | Corzetti | Tortiglioni | Stelline | Anelli | Pansoti | Sedani | Conchiglioni | Chitarra | Sacchetti | Ziti Lunghi | Mezze Maniche | Candele | Anolini | Caramelle | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-3 #3] Name a noodle or pasta that isn't Italian.
uncommon: Khao Soi | Soba | Shirataki | Yakisoba | Laksa | Pad See Ew | Lo Mein | Pancit | Jjajangmyeon | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Lamian | Ramyeon | Hakka Noodles | Hokkien Mee | Glass Noodles
rare: Biang Biang | Misua | Somen | Mee Goreng | Sevai | Hiyamugi | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha

[pasta-noodles-3 #4] Name a short pasta shape or a long pasta.
uncommon: Mafaldine | Capellini | Farfalle | Radiatori | Conchiglie | Cavatelli | Tagliolini | Casarecce | Strozzapreti | Fregola | Campanelle | Ruote | Pici | Bigoli | Trofie | Gemelli | Rotini | Fusilli Lunghi
rare: Alfabeto | Malloreddus | Trenette | Spaghettini | Corzetti | Stelline | Anelli | Conchiglioni | Chitarra | Ziti Lunghi | Lumache | Acini di Pepe | Creste di Gallo

[pasta-noodles-3 #5] Name an Asian noodle or a filled pasta.
uncommon: Khao Soi | Shirataki | Lo Mein | Pancit | Manicotti | Ravioli | Jjajangmyeon | Tortellini | Idiyappam | Char Kway Teow | Naengmyeon | Japchae | Agnolotti | Lamian | Cannelloni | Ramyeon | Hakka Noodles | Hokkien Mee | Fagottini | Misua | Somen | Cappelletti | Tortelloni | Culurgiones | Glass Noodles
rare: Biang Biang | Mee Goreng | Sevai | Mezzelune | Hiyamugi | Pansoti | Sacchetti | Anolini | Caramelle | Ho Fun | Knife-cut Noodles | Yi Mein | Crossing the Bridge Noodles | Rice Vermicelli | Bun Cha
`;
export default tiers;
