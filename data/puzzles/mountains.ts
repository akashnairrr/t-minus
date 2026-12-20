import { defineCategory } from "./build";
import tiers from "../tiers/mountains";

// Tags: pk = peak, rg = mountain range, as / eu / af / am / oc = continent, e8 = over 8,000 m,
// np = 8,000er in Nepal or on its border, pk2 = 8,000er in Pakistan, in = in India,
// ap = in the Alps, a4 = Alpine peak over 4,000 m, us = in the US, hi = in Hawaii, an = in the
// Andes, vo = volcano, jp / is = volcano in Japan / Iceland, ss = one of the Seven Summits
// (either list)
const data = `
# Eight-thousanders
pk as e8 np ss: Mount Everest | Everest | Sagarmatha | Chomolungma
pk as e8 np: Lhotse
pk as e8 np: Makalu
pk as e8 np: Cho Oyu
pk as e8 np: Dhaulagiri
pk as e8 np: Manaslu
pk as e8 np: Annapurna
pk as e8 np in: Kangchenjunga | Kanchenjunga
pk as e8 pk2: K2 | Mount Godwin-Austen
pk as e8 pk2: Nanga Parbat
pk as e8 pk2: Gasherbrum I | Hidden Peak
pk as e8 pk2: Broad Peak
pk as e8 pk2: Gasherbrum II
pk as e8: Shishapangma
# Other Asian peaks
pk as in: Nanda Devi
pk as in: Kamet
pk as in: Saltoro Kangri
pk as in: Saser Kangri
pk as in: Trisul
pk as in: Shivling
pk as in: Bandarpunch
pk as in: Nun Peak | Nun
pk as in: Anamudi
pk as in: Doddabetta
pk as in: Guru Shikhar
pk as vo: Mount Ararat | Ararat
pk as vo: Damavand
pk as: Mount Kinabalu | Kinabalu
pk as oc ss: Puncak Jaya | Carstensz Pyramid
pk as vo jp: Mount Fuji | Fuji | Fujiyama
pk as vo jp: Sakurajima
pk as vo jp: Mount Aso | Aso
pk as vo jp: Mount Ontake | Ontake
pk as vo jp: Unzen
pk as vo jp: Mount Asama | Asama
pk as vo jp: Mount Usu | Usu
pk as vo jp: Tokachi
pk as vo jp: Mount Bandai | Bandai
pk as vo: Krakatoa | Krakatau
pk as vo: Mount Pinatubo | Pinatubo
pk as vo: Mount Tambora | Tambora
pk as vo: Mount Merapi | Merapi
pk as vo: Mount Agung | Agung
pk as vo: Mayon | Mount Mayon
pk as vo: Barren Island
# Europe
pk eu ap a4 ss: Mont Blanc
pk eu ap a4: Matterhorn | Monte Cervino
pk eu ap a4: Jungfrau
pk eu ap a4: Monch
pk eu ap a4: Monte Rosa | Dufourspitze
pk eu ap a4: Dom
pk eu ap a4: Weisshorn
pk eu ap a4: Grandes Jorasses
pk eu ap a4: Gran Paradiso
pk eu ap a4: Dent Blanche
pk eu ap a4: Barre des Ecrins
pk eu ap a4: Piz Bernina
pk eu ap: Eiger
pk eu ap: Grossglockner
pk eu ap: Zugspitze
pk eu ap: Aiguille du Midi
pk eu ap: Titlis
pk eu ap: Pilatus
pk eu ss vo: Mount Elbrus | Elbrus
pk eu: Ben Nevis
pk eu: Snowdon | Yr Wyddfa
pk eu: Scafell Pike
pk eu: Mount Olympus | Olympus
pk eu: Mulhacen
pk eu: Aneto
pk eu: Gerlach | Gerlachovsky Stit
pk eu vo: Mount Etna | Etna
pk eu vo: Mount Vesuvius | Vesuvius
pk eu vo: Stromboli
pk eu vo: Vulcano
pk eu vo: Campi Flegrei
pk eu vo: Teide | Mount Teide
pk eu vo is: Eyjafjallajokull
pk eu vo is: Hekla
pk eu vo is: Katla
pk eu vo is: Grimsvotn
pk eu vo is: Askja
pk eu vo is: Bardarbunga
pk eu vo is: Krafla
pk eu vo is: Laki
pk eu vo is: Fagradalsfjall
pk eu vo is: Snaefellsjokull
# Africa
pk af ss vo: Kilimanjaro | Mount Kilimanjaro | Kibo
pk af: Mount Kenya
pk af: Mount Stanley | Margherita Peak
pk af: Ras Dashen
pk af: Toubkal | Jebel Toubkal
pk af vo: Mount Cameroon
pk af vo: Nyiragongo | Mount Nyiragongo
pk af: Table Mountain
# Americas
pk am us ss: Denali | Mount McKinley | McKinley
pk am us: Mount Whitney | Whitney
pk am us vo: Mount Rainier | Rainier
pk am us vo: Mount St Helens | Mount Saint Helens | St Helens
pk am us vo: Mount Hood
pk am us vo: Mount Shasta | Shasta
pk am us: Pikes Peak
pk am us: Mount Elbert
pk am us: Longs Peak
pk am us: Mount Washington
pk am us: Mount Mitchell
pk am us: Grand Teton
pk am us: Half Dome
pk am us: Mount Rushmore
pk am us vo: Mount Baker
pk am us vo: Yellowstone Caldera | Yellowstone
pk am us vo hi: Mauna Loa
pk am us vo hi: Mauna Kea
pk am us vo hi: Kilauea
pk am us vo hi: Haleakala
pk am us vo hi: Hualalai
pk am us vo hi: Kohala
pk am us vo hi: Kamaehuakanaloa | Loihi
pk am an ss: Aconcagua
pk am an vo: Ojos del Salado
pk am an vo: Chimborazo
pk am an vo: Cotopaxi
pk am an: Huascaran
pk am an vo: Villarrica
pk am an vo: Llullaillaco
pk am an vo: Tungurahua
pk am an vo: El Misti | Misti
pk am an vo: Osorno
pk am an vo: Sabancaya
pk am an vo: Nevado del Ruiz
pk am an vo: Licancabur
pk am an: Illimani
pk am an: Fitz Roy | Cerro Chalten
pk am: Mount Logan
pk am vo: Popocatepetl | Popo
pk am vo: Pico de Orizaba | Citlaltepetl
pk am vo: Paricutin
pk am vo: Mount Pelee | Pelee
# Oceania and Antarctica
pk ss oc: Mount Kosciuszko | Kosciuszko
pk oc: Aoraki | Mount Cook
pk oc vo: Mount Ruapehu | Ruapehu
pk oc vo: Mount Taranaki | Taranaki | Mount Egmont
pk ss: Vinson Massif | Mount Vinson | Vinson
pk vo: Mount Erebus | Erebus
# Ranges
rg as in: Himalayas | Himalaya
rg as in: Western Ghats | Sahyadri
rg as in: Eastern Ghats
rg as in: Aravalli | Aravalli Range
rg as in: Vindhya | Vindhya Range
rg as in: Satpura | Satpura Range
rg as in: Shivalik | Siwalik Hills
rg as in: Nilgiri Hills | Nilgiris
rg as in: Pir Panjal
rg as in: Zanskar Range
rg as in: Karakoram
rg as: Hindu Kush
rg as: Tian Shan
rg as: Altai
rg as: Zagros
rg as: Pamirs | Pamir
rg as: Kunlun
rg eu: Alps
rg eu: Pyrenees
rg eu: Carpathians
rg eu: Ural Mountains | Urals
rg eu: Caucasus
rg eu: Apennines
rg eu: Dolomites
rg eu: Scandinavian Mountains
rg eu: Balkan Mountains
rg eu: Jura
rg eu: Vosges
rg eu: Tatra Mountains | Tatras
rg eu: Black Forest
rg eu: Cairngorms
rg eu: Dinaric Alps
rg eu am: Sierra Nevada
rg am: Andes
rg am: Rocky Mountains | Rockies
rg am: Appalachians | Appalachian Mountains
rg am: Cascade Range | Cascades
rg am: Sierra Madre
rg am: Brooks Range
rg am: Alaska Range
rg am: Coast Mountains
rg am: Adirondacks
rg am: Blue Ridge Mountains
rg am: Teton Range
rg am: Wasatch Range
rg: Atlas Mountains | Atlas
rg: Drakensberg
rg: Rwenzori | Ruwenzori
rg: Great Dividing Range
rg: Southern Alps
rg: Transantarctic Mountains
`;

export const mountains = defineCategory({
  slug: "mountains",
  name: "Mountains & Volcanoes",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a mountain, volcano or mountain range."],
      ["pk", "Name a mountain peak (volcanoes count)."],
      ["as", "Name a mountain or range in Asia."],
      ["pk -vo", "Name a mountain peak that isn't a volcano."],
      ["eu,af", "Name a mountain or range in Europe or Africa."],
      ["e8", "Name a mountain over 8,000 metres."],
      ["ss", "Name one of the Seven Summits (the highest peak on each continent)."],
    ],
    [
      ["*", "Name a mountain, volcano or mountain range."],
      ["vo", "Name a volcano."],
      ["-vo", "Name a mountain or range that isn't a volcano."],
      ["am,oc", "Name a mountain or range in the Americas or Oceania."],
      ["as,af", "Name a mountain or range in Asia or Africa."],
      ["vo jp,is,hi", "Name a volcano in Japan, Iceland or Hawaii."],
      ["ss", "Name one of the Seven Summits (the highest peak on each continent)."],
    ],
    [
      ["*", "Name a mountain, volcano or mountain range."],
      ["-pk", "Name a mountain range."],
      ["eu", "Name a mountain or range in Europe."],
      ["am", "Name a mountain or range in the Americas."],
      ["pk -vo", "Name a mountain peak that isn't a volcano."],
      ["ap", "Name a mountain in the Alps (like Mont Blanc)."],
      ["an", "Name a mountain in the Andes."],
    ],
  ],
});
