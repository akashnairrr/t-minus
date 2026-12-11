// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[fruits-1 #1] Name a fruit.
uncommon: Watermelon | Grapefruit | Rambutan | Acai | Kumquat | Jujube | Cherry | Citron | Elderberry | Papaya | Rhubarb | Peach | Nectarine | Pear | Grape | Medlar | Blackcurrant | Gooseberry | Apricot | Calamansi | Crab Apple | Goji Berry | Huckleberry | Sloe | Cherimoya | Plum | Longan | Raspberry | Kaffir Lime | Starfruit | Blackberry | Tangerine | Lingonberry | Golden Berry | Seville Orange | Lime | Cantaloupe | Bilberry | Sapodilla | Clementine | Key Lime | Cloudberry | Miracle Fruit | Noni | Ackee | Chokeberry | Honeydew | Casaba Melon | Melon | Boysenberry | Finger Lime | Barberry | Salak
rare: Serviceberry | Passion Fruit | Satsuma | Jabuticaba | Redcurrant | Plantain | Ume | Sudachi | Kiwano | Marionberry | Concord Grape | Greengage | Meyer Lemon | Damson | Loganberry | Sour Cherry | Tangelo | Persian Lime | Chokecherry | Valencia Orange | Dewberry | Mirabelle | Ugli Fruit | Salmonberry | Navel Orange | Bearberry | Pluot | Pawpaw | Tayberry | Rangpur | Thimbleberry | Sweet Lemon | Asian Pear | Whitecurrant | Prickly Pear | Bergamot | Charentais Melon | Blood Orange | Mulberry | Muskmelon | Crenshaw Melon | Wineberry | Galia Melon | Cherry Plum | Rose Hip | Canary Melon

[fruits-1 #2] Name a fruit that isn't tropical.
uncommon: Rhubarb | Peach | Nectarine | Pear | Grape | Medlar | Blackcurrant | Gooseberry | Apricot | Calamansi | Crab Apple | Goji Berry | Huckleberry | Sloe | Plum | Raspberry | Kaffir Lime | Blackberry | Tangerine | Lingonberry | Golden Berry | Seville Orange | Lime | Cantaloupe | Bilberry | Clementine | Key Lime | Cloudberry | Miracle Fruit | Chokeberry | Honeydew | Casaba Melon | Melon | Boysenberry | Finger Lime | Barberry | Serviceberry | Satsuma | Redcurrant | Ume | Sudachi | Marionberry
rare: Concord Grape | Greengage | Meyer Lemon | Damson | Loganberry | Sour Cherry | Tangelo | Persian Lime | Chokecherry | Valencia Orange | Dewberry | Mirabelle | Ugli Fruit | Salmonberry | Navel Orange | Bearberry | Pluot | Pawpaw | Tayberry | Rangpur | Thimbleberry | Sweet Lemon | Asian Pear | Whitecurrant | Prickly Pear | Bergamot | Charentais Melon | Blood Orange | Mulberry | Muskmelon | Crenshaw Melon | Wineberry | Galia Melon | Cherry Plum | Rose Hip | Canary Melon

[fruits-1 #3] Name a fruit in the rose family (apples, cherries, raspberries and their relatives).
uncommon: Apricot | Crab Apple | Sloe | Plum | Raspberry | Blackberry | Cloudberry | Chokeberry | Boysenberry | Serviceberry | Ume | Marionberry | Greengage | Damson
rare: Loganberry | Sour Cherry | Chokecherry | Dewberry | Mirabelle | Salmonberry | Pluot | Tayberry | Thimbleberry | Asian Pear | Wineberry | Cherry Plum | Rose Hip

[fruits-1 #4] Name a fruit that is either in the rose family or a citrus fruit.
uncommon: Medlar | Apricot | Calamansi | Crab Apple | Sloe | Plum | Raspberry | Kaffir Lime | Blackberry | Tangerine | Seville Orange | Lime | Clementine | Key Lime | Cloudberry | Chokeberry | Boysenberry | Finger Lime | Serviceberry | Satsuma | Ume | Sudachi | Marionberry | Greengage | Meyer Lemon | Damson
rare: Loganberry | Sour Cherry | Tangelo | Persian Lime | Chokecherry | Valencia Orange | Dewberry | Mirabelle | Ugli Fruit | Salmonberry | Navel Orange | Pluot | Tayberry | Rangpur | Thimbleberry | Sweet Lemon | Asian Pear | Bergamot | Blood Orange | Wineberry | Cherry Plum | Rose Hip

[fruits-1 #5] Name a fruit that doesn't originally come from Asia.
uncommon: Papaya | Rhubarb | Pear | Grape | Medlar | Blackcurrant | Gooseberry | Crab Apple | Huckleberry | Sloe | Cherimoya | Plum | Raspberry | Blackberry | Lingonberry | Golden Berry | Cantaloupe | Bilberry | Sapodilla | Cloudberry | Miracle Fruit | Noni | Ackee | Chokeberry | Honeydew | Casaba Melon | Melon | Boysenberry | Finger Lime | Barberry | Serviceberry | Passion Fruit
rare: Jabuticaba | Redcurrant | Kiwano | Marionberry | Concord Grape | Greengage | Damson | Loganberry | Sour Cherry | Chokecherry | Dewberry | Mirabelle | Salmonberry | Bearberry | Pluot | Pawpaw | Tayberry | Thimbleberry | Whitecurrant | Prickly Pear | Charentais Melon | Mulberry | Muskmelon | Crenshaw Melon | Wineberry | Galia Melon | Cherry Plum | Rose Hip | Canary Melon

[fruits-2 #1] Name a fruit.
uncommon: Watermelon | Grapefruit | Rambutan | Acai | Kumquat | Jujube | Cherry | Citron | Elderberry | Papaya | Rhubarb | Peach | Nectarine | Pear | Grape | Medlar | Blackcurrant | Gooseberry | Apricot | Calamansi | Crab Apple | Goji Berry | Huckleberry | Sloe | Cherimoya | Plum | Longan | Raspberry | Kaffir Lime | Starfruit | Blackberry | Tangerine | Lingonberry | Golden Berry | Seville Orange | Lime | Cantaloupe | Bilberry | Sapodilla | Clementine | Key Lime | Cloudberry | Miracle Fruit | Noni | Ackee | Chokeberry | Honeydew | Casaba Melon | Melon | Boysenberry | Finger Lime | Barberry | Salak
rare: Serviceberry | Passion Fruit | Satsuma | Jabuticaba | Redcurrant | Plantain | Ume | Sudachi | Kiwano | Marionberry | Concord Grape | Greengage | Meyer Lemon | Damson | Loganberry | Sour Cherry | Tangelo | Persian Lime | Chokecherry | Valencia Orange | Dewberry | Mirabelle | Ugli Fruit | Salmonberry | Navel Orange | Bearberry | Pluot | Pawpaw | Tayberry | Rangpur | Thimbleberry | Sweet Lemon | Asian Pear | Whitecurrant | Prickly Pear | Bergamot | Charentais Melon | Blood Orange | Mulberry | Muskmelon | Crenshaw Melon | Wineberry | Galia Melon | Cherry Plum | Rose Hip | Canary Melon

[fruits-2 #2] Name a fruit that is tropical or citrus.
uncommon: Mangosteen | Yuzu | Lychee | Breadfruit | Mandarin | Grapefruit | Rambutan | Acai | Kumquat | Citron | Papaya | Calamansi | Cherimoya | Longan | Kaffir Lime | Starfruit | Tangerine | Seville Orange | Lime | Sapodilla | Clementine | Key Lime
rare: Noni | Ackee | Finger Lime | Salak | Passion Fruit | Satsuma | Jabuticaba | Plantain | Sudachi | Kiwano | Meyer Lemon | Tangelo | Persian Lime | Valencia Orange | Ugli Fruit | Navel Orange | Rangpur | Sweet Lemon | Bergamot | Blood Orange

[fruits-2 #3] Name a fruit that isn't in the rose family.
uncommon: Blueberry | Olive | Breadfruit | Mandarin | Feijoa | Watermelon | Grapefruit | Rambutan | Acai | Kumquat | Jujube | Citron | Elderberry | Papaya | Rhubarb | Grape | Blackcurrant | Gooseberry | Calamansi | Goji Berry | Huckleberry | Cherimoya | Longan | Kaffir Lime | Starfruit | Tangerine | Lingonberry | Golden Berry | Seville Orange | Lime | Cantaloupe | Bilberry | Sapodilla | Clementine | Key Lime | Miracle Fruit | Noni | Ackee
rare: Honeydew | Casaba Melon | Melon | Finger Lime | Barberry | Salak | Passion Fruit | Satsuma | Jabuticaba | Redcurrant | Plantain | Sudachi | Kiwano | Concord Grape | Meyer Lemon | Tangelo | Persian Lime | Valencia Orange | Ugli Fruit | Navel Orange | Bearberry | Pawpaw | Rangpur | Sweet Lemon | Whitecurrant | Prickly Pear | Bergamot | Charentais Melon | Blood Orange | Mulberry | Muskmelon | Crenshaw Melon | Galia Melon | Canary Melon

[fruits-2 #4] Name a fruit that originally comes from Asia.
uncommon: Yuzu | Lychee | Loquat | Mandarin | Grapefruit | Rambutan | Kumquat | Jujube | Citron | Peach | Nectarine | Apricot | Calamansi | Goji Berry | Longan | Kaffir Lime | Starfruit | Tangerine | Seville Orange | Lime
rare: Clementine | Key Lime | Salak | Satsuma | Plantain | Ume | Sudachi | Meyer Lemon | Tangelo | Persian Lime | Valencia Orange | Ugli Fruit | Navel Orange | Rangpur | Sweet Lemon | Asian Pear | Bergamot | Blood Orange

[fruits-2 #5] Name a fruit that originally comes from Asia or the Americas.
uncommon: Yuzu | Lychee | Blueberry | Loquat | Mandarin | Feijoa | Grapefruit | Rambutan | Acai | Kumquat | Jujube | Citron | Papaya | Peach | Nectarine | Apricot | Calamansi | Goji Berry | Huckleberry | Cherimoya | Longan | Kaffir Lime | Starfruit | Tangerine | Golden Berry | Seville Orange | Lime | Sapodilla | Clementine | Key Lime | Chokeberry | Boysenberry
rare: Salak | Serviceberry | Passion Fruit | Satsuma | Jabuticaba | Plantain | Ume | Sudachi | Marionberry | Concord Grape | Meyer Lemon | Loganberry | Tangelo | Persian Lime | Chokecherry | Valencia Orange | Ugli Fruit | Salmonberry | Navel Orange | Pawpaw | Rangpur | Thimbleberry | Sweet Lemon | Asian Pear | Prickly Pear | Bergamot | Blood Orange

[fruits-3 #1] Name a fruit.
uncommon: Watermelon | Grapefruit | Rambutan | Acai | Kumquat | Jujube | Cherry | Citron | Elderberry | Papaya | Rhubarb | Peach | Nectarine | Pear | Grape | Medlar | Blackcurrant | Gooseberry | Apricot | Calamansi | Crab Apple | Goji Berry | Huckleberry | Sloe | Cherimoya | Plum | Longan | Raspberry | Kaffir Lime | Starfruit | Blackberry | Tangerine | Lingonberry | Golden Berry | Seville Orange | Lime | Cantaloupe | Bilberry | Sapodilla | Clementine | Key Lime | Cloudberry | Miracle Fruit | Noni | Ackee | Chokeberry | Honeydew | Casaba Melon | Melon | Boysenberry | Finger Lime | Barberry | Salak
rare: Serviceberry | Passion Fruit | Satsuma | Jabuticaba | Redcurrant | Plantain | Ume | Sudachi | Kiwano | Marionberry | Concord Grape | Greengage | Meyer Lemon | Damson | Loganberry | Sour Cherry | Tangelo | Persian Lime | Chokecherry | Valencia Orange | Dewberry | Mirabelle | Ugli Fruit | Salmonberry | Navel Orange | Bearberry | Pluot | Pawpaw | Tayberry | Rangpur | Thimbleberry | Sweet Lemon | Asian Pear | Whitecurrant | Prickly Pear | Bergamot | Charentais Melon | Blood Orange | Mulberry | Muskmelon | Crenshaw Melon | Wineberry | Galia Melon | Cherry Plum | Rose Hip | Canary Melon

[fruits-3 #2] Name a fruit that originally comes from Asia or the Americas.
uncommon: Yuzu | Lychee | Blueberry | Loquat | Mandarin | Feijoa | Grapefruit | Rambutan | Acai | Kumquat | Jujube | Citron | Papaya | Peach | Nectarine | Apricot | Calamansi | Goji Berry | Huckleberry | Cherimoya | Longan | Kaffir Lime | Starfruit | Tangerine | Golden Berry | Seville Orange | Lime | Sapodilla | Clementine | Key Lime | Chokeberry | Boysenberry
rare: Salak | Serviceberry | Passion Fruit | Satsuma | Jabuticaba | Plantain | Ume | Sudachi | Marionberry | Concord Grape | Meyer Lemon | Loganberry | Tangelo | Persian Lime | Chokecherry | Valencia Orange | Ugli Fruit | Salmonberry | Navel Orange | Pawpaw | Rangpur | Thimbleberry | Sweet Lemon | Asian Pear | Prickly Pear | Bergamot | Blood Orange

[fruits-3 #3] Name a fruit that doesn't originally come from Asia or the Americas.
uncommon: Medlar | Blackcurrant | Gooseberry | Crab Apple | Sloe | Plum | Raspberry | Blackberry | Lingonberry | Cantaloupe | Bilberry | Cloudberry | Miracle Fruit | Noni | Ackee | Honeydew | Casaba Melon | Melon | Finger Lime | Barberry | Redcurrant
rare: Kiwano | Greengage | Damson | Sour Cherry | Dewberry | Mirabelle | Bearberry | Pluot | Tayberry | Whitecurrant | Charentais Melon | Mulberry | Muskmelon | Crenshaw Melon | Wineberry | Galia Melon | Cherry Plum | Rose Hip | Canary Melon

[fruits-3 #4] Name a fruit that isn't a citrus fruit.
uncommon: Loquat | Feijoa | Watermelon | Rambutan | Acai | Jujube | Cherry | Elderberry | Papaya | Rhubarb | Peach | Nectarine | Pear | Grape | Medlar | Blackcurrant | Gooseberry | Apricot | Crab Apple | Goji Berry | Huckleberry | Sloe | Cherimoya | Plum | Longan | Raspberry | Starfruit | Blackberry | Lingonberry | Golden Berry | Cantaloupe | Bilberry | Sapodilla | Cloudberry | Miracle Fruit | Noni | Ackee | Chokeberry | Honeydew | Casaba Melon | Melon | Boysenberry
rare: Barberry | Salak | Serviceberry | Passion Fruit | Jabuticaba | Redcurrant | Plantain | Ume | Kiwano | Marionberry | Concord Grape | Greengage | Damson | Loganberry | Sour Cherry | Chokecherry | Dewberry | Mirabelle | Salmonberry | Bearberry | Pluot | Pawpaw | Tayberry | Thimbleberry | Asian Pear | Whitecurrant | Prickly Pear | Charentais Melon | Mulberry | Muskmelon | Crenshaw Melon | Wineberry | Galia Melon | Cherry Plum | Rose Hip | Canary Melon

[fruits-3 #5] Name a fruit that is tropical or citrus.
uncommon: Mangosteen | Yuzu | Lychee | Breadfruit | Mandarin | Grapefruit | Rambutan | Acai | Kumquat | Citron | Papaya | Calamansi | Cherimoya | Longan | Kaffir Lime | Starfruit | Tangerine | Seville Orange | Lime | Sapodilla | Clementine | Key Lime
rare: Noni | Ackee | Finger Lime | Salak | Passion Fruit | Satsuma | Jabuticaba | Plantain | Sudachi | Kiwano | Meyer Lemon | Tangelo | Persian Lime | Valencia Orange | Ugli Fruit | Navel Orange | Rangpur | Sweet Lemon | Bergamot | Blood Orange
`;
export default tiers;
