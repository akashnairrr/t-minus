import { defineCategory } from "./build";
import tiers from "../tiers/islands";

// Tags: md = Mediterranean, gr = Greek, cy = Cyclades, io = Ionian, dd = Dodecanese,
// bl = Balearic, cn = Canary, bi = British Isles, ch = Channel Islands, sc = Scottish, jp = Japan,
// id = Indonesia (all or part), in = India, pc = Pacific, hw = main Hawaiian island, cb = Caribbean,
// lg = one of the ten largest islands, sh = shared by more than one country
const data = `
# Greece
md gr cy: Santorini | Thira
md gr cy: Mykonos
md gr cy: Naxos
md gr cy: Paros
md gr cy: Milos
md gr cy: Ios
md gr cy: Delos
md gr cy: Syros
md gr cy: Tinos
md gr cy: Andros
md gr cy: Sifnos
md gr cy: Folegandros
md gr io: Corfu | Kerkyra
md gr io: Kefalonia | Cephalonia
md gr io: Zakynthos | Zante
md gr io: Ithaca
md gr io: Lefkada
md gr io: Paxos | Paxi
md gr io: Kythira
md gr dd: Rhodes
md gr dd: Kos
md gr dd: Patmos
md gr dd: Karpathos
md gr dd: Kalymnos
md gr dd: Symi
md gr dd: Leros
md gr: Crete
md gr: Lesbos
md gr: Hydra
md gr: Aegina
md gr: Skiathos
md gr: Chios
md gr: Samos
md gr: Euboea | Evia
md gr: Skopelos
md gr: Thassos
# Rest of the Mediterranean
md bl: Mallorca | Majorca
md bl: Menorca | Minorca
md bl: Ibiza
md bl: Formentera
md bl: Cabrera
md: Sicily
md: Sardinia
md: Corsica
md sh: Cyprus
md: Malta
md: Gozo
md: Capri
md: Elba
md: Ischia
md: Djerba
md: Lampedusa
# Atlantic
cn: Tenerife
cn: Gran Canaria
cn: Lanzarote
cn: Fuerteventura
cn: La Palma
cn: La Gomera
cn: El Hierro
cn: La Graciosa
Madeira
Azores
Iceland
lg: Greenland
Faroe Islands
Svalbard
St Helena | Saint Helena
Ascension Island
Falkland Islands | Falklands
Bermuda
Cape Verde
Bioko
Sao Tome
# British Isles
bi ch: Jersey
bi ch: Guernsey
bi ch: Alderney
bi ch: Sark
bi ch: Herm
bi sc: Skye | Isle of Skye
bi sc: Lewis and Harris | Lewis | Harris
bi sc: Mull | Isle of Mull
bi sc: Islay
bi sc: Arran | Isle of Arran
bi sc: Orkney | Mainland Orkney
bi sc: Shetland
bi sc: Iona
bi sc: Jura
bi sc: St Kilda
bi sc: Tiree
bi sc: Barra
bi sc: North Uist
bi sc: South Uist
bi lg: Great Britain | Britain
bi sh: Ireland
bi: Isle of Man
bi: Isle of Wight
bi: Anglesey
bi: Lundy
bi: Lindisfarne | Holy Island
bi: Isles of Scilly | Scilly
# Asia
pc jp lg: Honshu
pc jp: Hokkaido
pc jp: Kyushu
pc jp: Shikoku
pc jp: Okinawa
pc jp: Sado
pc jp: Awaji
pc jp: Yakushima
pc jp: Tsushima
pc jp: Ishigaki
pc jp: Miyako
id: Java
id lg: Sumatra
id: Bali
id: Sulawesi | Celebes
id: Lombok
id: Komodo
id: Flores
id: Sumba
id: Bangka
id: Madura
id: Halmahera
id sh lg: Borneo
id sh lg pc: New Guinea
id sh: Timor
in: Andaman Islands | Andamans
in: Nicobar Islands | Nicobars
in: Lakshadweep
in: Majuli
in: Rameswaram | Pamban Island
in: Elephanta
in: Salsette
in: Diu
in: Swaraj Dweep | Havelock Island
in: Shaheed Dweep | Neil Island
in: Divar
in: Sriharikota
in: Munroe Island
in: St Mary's Islands
in: Great Nicobar
in: Car Nicobar
Phuket
Koh Samui
Langkawi
Penang
pc: Luzon
pc: Mindanao
pc: Cebu
pc: Palawan
pc: Boracay
Hainan
Jeju
pc: Taiwan
Sri Lanka
Maldives
Sentosa
Hong Kong Island
Lantau
Sakhalin
# Africa and the Indian Ocean
lg: Madagascar
Zanzibar
Mauritius
Reunion
Socotra
Mahe
Robben Island
Seychelles
Comoros
# Pacific
pc hw: Hawaii | Big Island
pc hw: Maui
pc hw: Oahu
pc hw: Kauai
pc hw: Molokai
pc hw: Lanai
pc hw: Niihau
pc hw: Kahoolawe
pc: Tahiti
pc: Bora Bora
pc: Moorea
pc: Fiji
pc: Samoa
pc: Tonga
pc: Guam
pc: Easter Island | Rapa Nui
pc: Galapagos Islands | Galapagos
pc: New Caledonia
pc: Vanuatu
pc: Solomon Islands
pc: Palau
pc: Saipan
pc: Pitcairn Island | Pitcairn
pc: Midway Atoll | Midway
pc: Bikini Atoll
pc: Kiritimati | Christmas Island
pc: North Island
pc: South Island
pc: Stewart Island
pc: Tasmania
pc: Vancouver Island
pc: Kodiak Island | Kodiak
pc: Aleutian Islands | Aleutians
pc: Chiloe
# Caribbean and North America
cb: Cuba
cb sh: Hispaniola
cb: Jamaica
cb: Puerto Rico
cb: Trinidad
cb: Tobago
cb: Barbados
cb: Bahamas
cb: Aruba
cb: Curacao
cb: Bonaire
cb: Martinique
cb: Guadeloupe
cb: St Lucia | Saint Lucia
cb: Grenada
cb: Antigua
cb: Barbuda
cb: St Kitts | Saint Kitts
cb: Nevis
cb: Dominica
cb: St Vincent | Saint Vincent
cb: Cayman Islands | Grand Cayman
cb: Turks and Caicos
cb: Virgin Islands
cb: Anguilla
cb: Montserrat
cb: St Barts | Saint Barthelemy
cb sh: Saint Martin | Sint Maarten | St Martin
Long Island
Manhattan
Staten Island
Nantucket
Martha's Vineyard
Prince Edward Island
Newfoundland
lg: Baffin Island
lg: Ellesmere Island
lg: Victoria Island
Alcatraz
Ellis Island
sh: Tierra del Fuego
sh: Usedom
Gotland
Zealand | Sjaelland
`;

export const islands = defineCategory({
  slug: "islands",
  name: "Islands",
  data,
  tiers,
  sets: [
    [
      ["*", "Name an island."],
      ["md", "Name an island in the Mediterranean."],
      ["-pc", "Name an island that isn't in the Pacific."],
      ["gr,jp,cb", "Name an island in Greece, Japan or the Caribbean."],
      ["bi,id,in", "Name an island in the British Isles, Indonesia or India."],
      ["hw,cn,ch", "Name an island in Hawaii, the Canary Islands or the Channel Islands."],
      ["sh", "Name an island shared by more than one country."],
    ],
    [
      ["*", "Name an island."],
      ["pc", "Name an island in the Pacific."],
      ["pc,cb", "Name an island in the Pacific or the Caribbean."],
      ["jp,id,in,bi", "Name an island in Japan, Indonesia, India or the British Isles."],
      ["-md", "Name an island outside the Mediterranean."],
      ["jp,hw,cn", "Name an island in Japan, Hawaii or the Canary Islands."],
      ["lg", "Name one of the ten largest islands in the world."],
    ],
    [
      ["*", "Name an island."],
      ["-gr", "Name an island that isn't Greek."],
      ["md,cb", "Name an island in the Mediterranean or the Caribbean."],
      ["gr,bi,jp,id", "Name an island in Greece, the British Isles, Japan or Indonesia."],
      ["md", "Name an island in the Mediterranean."],
      ["cb", "Name a Caribbean island."],
      ["lg", "Name one of the ten largest islands in the world."],
    ],
  ],
});
