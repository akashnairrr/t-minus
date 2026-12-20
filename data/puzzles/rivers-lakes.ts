import { defineCategory } from "./build";
import tiers from "../tiers/rivers-lakes";

// Tags: rv = river, lk = lake, af / as / eu / am / oc = continent, in = in India, pj = one of the
// five rivers of Punjab, uk = in the UK, de = flows through Germany, dt = flows into the Danube,
// ms = flows into the Mississippi, az = flows into the Amazon, cap = flows through a national capital,
// gl = Great Lake (North America), ag = African Great Lake, al = Alpine lake, sl = salt lake
const data = `
# Africa
rv af cap: Nile
rv af cap: White Nile
rv af cap: Blue Nile
rv af cap: Congo
rv af cap: Niger
rv af: Zambezi
rv af: Limpopo
rv af: Orange River | Orange
rv af: Senegal River
rv af cap: Gambia River
rv af: Volta River
rv af: Okavango
rv af cap: Ubangi
rv af: Kasai
rv af: Benue
rv af: Juba River
rv af: Shebelle
rv af: Atbara
# Asia
rv as in: Ganges | Ganga
rv as in cap: Yamuna | Jamuna
rv as in: Brahmaputra
rv as in: Indus
rv as in: Godavari
rv as in: Krishna
rv as in: Kaveri | Cauvery
rv as in: Narmada
rv as in: Tapti | Tapi
rv as in: Mahanadi
rv as in pj: Sutlej
rv as in pj: Chenab
rv as in pj: Jhelum
rv as in pj: Ravi
rv as in pj: Beas
rv as: Yangtze | Chang Jiang
rv as: Yellow River | Huang He
rv as cap: Mekong
rv as: Irrawaddy | Ayeyarwady
rv as: Salween
rv as: Amur
rv as: Lena
rv as: Ob
rv as: Yenisei
rv as cap: Tigris
rv as: Euphrates
rv as: Jordan River | Jordan
rv as: Amu Darya
rv as: Syr Darya
rv as: Pearl River
rv as cap: Chao Phraya
rv as cap: Han River | Han
rv as: Kolyma
rv as am cap: Red River | Song Hong
rv as cap: Sumida
# Europe
rv eu: Volga
rv eu cap: Danube
rv eu de cap: Rhine
rv eu cap: Seine
rv eu: Loire
rv eu: Rhone
rv eu: Garonne
rv eu de: Elbe
rv eu de: Oder
rv eu cap: Vistula
rv eu cap: Dnieper
rv eu: Don
rv eu: Po
rv eu cap: Tiber
rv eu: Ebro
rv eu cap: Tagus | Tejo
rv eu: Douro | Duero
rv eu: Guadalquivir
rv eu: Meuse | Maas
rv eu: Scheldt
rv eu: Dniester
rv eu cap: Daugava
rv eu: Neva
rv eu: Pechora
rv eu: Kama
rv eu: Ural
rv eu cap: Vltava | Moldau
rv eu cap: Liffey
rv eu cap: Moskva
rv eu cap: Manzanares
rv eu cap: Neris
rv eu: Arno
rv eu uk cap: Thames
rv eu uk: Severn
rv eu uk: Trent
rv eu uk: Tyne
rv eu uk: Mersey
rv eu uk: Clyde
rv eu uk: Tay
rv eu uk: Avon
rv eu uk: Wye
rv eu uk: Dee
rv eu uk: Ouse
rv eu uk: Tweed
rv eu uk: Spey
rv eu uk: Exe
rv eu uk: Tees
rv eu uk: Bann
rv eu de: Main
rv eu de: Moselle | Mosel
rv eu de: Neckar
rv eu de: Weser
rv eu de: Ems
rv eu de cap: Spree
rv eu de: Havel
rv eu de: Ruhr
rv eu de: Saale
rv eu de dt: Inn
rv eu de dt: Isar
rv eu de dt: Lech
rv eu de dt: Iller
rv eu dt: Drava
rv eu dt cap: Sava
rv eu dt: Tisza
rv eu dt: Morava
rv eu dt: Prut
rv eu dt: Siret
rv eu dt cap: Iskar
rv eu dt: Vah
rv eu dt: Mures
# Americas
rv am: Amazon
rv am: Mississippi
rv am: Colorado River | Colorado
rv am: Columbia
rv am: Rio Grande
rv am: Hudson
rv am cap: Potomac
rv am: Mackenzie
rv am: Yukon
rv am: St Lawrence | Saint Lawrence
rv am: Snake River
rv am: Tennessee River
rv am: Delaware River
rv am: Susquehanna
rv am: Sacramento River
rv am: Parana
rv am: Orinoco
rv am cap: Paraguay River
rv am: Uruguay River
rv am: Sao Francisco
rv am: Magdalena
rv am: Tocantins
rv am: Fraser
rv am: Nelson River
rv am: Platte
rv am: Brazos
rv am: Gila
rv am cap: Ottawa River
rv am cap: Rio de la Plata | River Plate
rv am ms: Missouri
rv am ms: Ohio River | Ohio
rv am ms: Arkansas River
rv am ms: Illinois River
rv am ms: Minnesota River
rv am ms: Wisconsin River
rv am ms: Des Moines River
rv am ms: Yazoo
rv am ms: White River
rv am ms: Iowa River
rv am ms: Rock River
rv am ms: St Croix River
rv am az: Madeira
rv am az: Rio Negro | Negro
rv am az: Xingu
rv am az: Purus
rv am az: Japura
rv am az: Tapajos
rv am az: Jurua
# Oceania
rv oc: Murray
rv oc: Darling
rv oc: Murrumbidgee
rv oc: Waikato
rv oc: Clutha
rv oc: Sepik
rv oc: Fly River
rv oc: Swan River
rv oc: Yarra
# Lakes
lk gl: Lake Superior | Superior
lk gl: Lake Michigan | Michigan
lk gl: Lake Huron | Huron
lk gl: Lake Erie | Erie
lk gl: Lake Ontario | Ontario
lk ag: Lake Victoria | Victoria
lk ag: Lake Tanganyika | Tanganyika
lk ag: Lake Malawi | Lake Nyasa | Malawi
lk ag: Lake Albert | Albert
lk ag: Lake Kivu | Kivu
lk ag: Lake Edward | Edward
lk ag sl: Lake Turkana | Turkana
lk sl: Caspian Sea | Caspian
lk sl: Aral Sea
lk sl: Dead Sea
lk sl: Great Salt Lake
lk sl: Lake Balkhash | Balkhash
lk sl: Lake Van | Van
lk sl: Issyk-Kul
lk sl: Qinghai Lake | Qinghai
lk sl: Lake Eyre | Kati Thanda
lk sl: Lake Urmia | Urmia
lk sl: Mono Lake
lk sl: Salton Sea
lk sl: Lake Assal | Assal
lk sl in: Sambhar Lake | Sambhar
lk sl in: Pangong Tso | Pangong
lk sl in: Chilika Lake | Chilika | Chilka
lk in: Dal Lake | Dal
lk in: Wular Lake | Wular
lk in: Loktak Lake | Loktak
lk in: Vembanad Lake | Vembanad
lk in: Pushkar Lake
lk in: Hussain Sagar
lk in: Bhimtal
lk in: Naini Lake | Nainital Lake
lk in: Tsomgo Lake | Changu Lake
lk in: Sukhna Lake
lk al: Lake Geneva | Lac Leman | Geneva
lk al: Lake Constance | Bodensee | Constance
lk al: Lake Como | Como
lk al: Lake Garda | Garda
lk al: Lake Maggiore | Maggiore
lk al: Lake Lugano | Lugano
lk al: Lake Lucerne | Lucerne
lk al: Lake Zurich
lk al: Lake Annecy | Annecy
lk al: Lake Iseo | Iseo
lk al: Lake Orta | Orta
lk al: Hallstatt Lake | Hallstatter See
lk al: Lake Neuchatel
lk: Lake Baikal | Baikal
lk: Lake Titicaca | Titicaca
lk: Great Bear Lake
lk: Great Slave Lake
lk: Lake Winnipeg | Winnipeg
lk: Lake Ladoga | Ladoga
lk: Lake Onega | Onega
lk: Lake Chad | Chad
lk: Lake Nasser | Nasser
lk: Loch Ness
lk: Loch Lomond
lk: Windermere
lk: Lough Neagh
lk: Lake Tahoe | Tahoe
lk: Crater Lake
lk: Lake Okeechobee | Okeechobee
lk: Lake Champlain | Champlain
lk: Lake Nicaragua
lk: Lake Maracaibo | Maracaibo
lk: Inle Lake | Inle
lk: Tonle Sap
lk: Sea of Galilee | Lake Tiberias
lk: Lake Toba | Toba
lk: Lake Taupo | Taupo
lk: Lake Bled | Bled
lk: Lake Ohrid | Ohrid
lk: Lake Balaton | Balaton
lk: Vanern
lk: Vattern
lk: Saimaa
lk: Lake Kariba | Kariba
lk: Lake Mead | Mead
lk: Lake Powell | Powell
lk: Lake Volta
`;

export const riversLakes = defineCategory({
  slug: "rivers-lakes",
  name: "Rivers & Lakes",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a river or a lake."],
      ["rv", "Name a river."],
      ["eu", "Name a river in Europe."],
      ["rv -eu", "Name a river outside Europe."],
      ["cap", "Name a river that flows through a national capital."],
      ["rv af", "Name a river in Africa (like the Nile)."],
      ["gl,ag", "Name one of the Great Lakes of North America or Africa."],
    ],
    [
      ["*", "Name a river or a lake."],
      ["lk", "Name a lake."],
      ["am", "Name a river in the Americas."],
      ["as,oc", "Name a river in Asia or Oceania."],
      ["rv -eu", "Name a river outside Europe."],
      ["rv af,oc", "Name a river in Africa or Oceania (like the Nile or the Murray)."],
      ["gl,ag", "Name one of the Great Lakes of North America or Africa."],
    ],
    [
      ["*", "Name a river or a lake."],
      ["rv", "Name a river."],
      ["as", "Name a river in Asia."],
      ["cap", "Name a river that flows through a national capital."],
      ["lk", "Name a lake."],
      ["rv in,uk,oc", "Name a river in India, the UK or Oceania (like the Murray)."],
      ["al", "Name an Alpine lake."],
    ],
  ],
});
