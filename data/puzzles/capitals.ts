import { defineCategory } from "./build";
import tiers from "../tiers/capitals";

// Tags: eu / as / af / am / oc = capital of a country in Europe / Asia / Africa / the Americas /
// Oceania (transcontinental countries count for both), sa = South America, u = EU member,
// z = eurozone member, x = eurozone member that was communist in the Cold War, so = former
// Soviet republic, nl = not the country's largest city. Countries with more than one
// capital (South Africa, Bolivia, the Netherlands and others) list each one.
const data = `
eu u z: Vienna
eu u z: Brussels
eu u z x: Sofia
eu u z x: Zagreb
eu u z as: Nicosia
eu u: Prague
eu u: Copenhagen
eu u z x: Tallinn
eu u z: Helsinki
eu u z: Paris
eu u z: Berlin
eu u z: Athens
eu u: Budapest
eu u z: Dublin
eu u z: Rome
eu u z x: Riga
eu u z x: Vilnius
eu u z: Luxembourg | Luxembourg City
eu u z nl: Valletta
eu u z: Amsterdam
eu u z nl: The Hague | Den Haag
eu u: Warsaw
eu u z: Lisbon
eu u: Bucharest
eu u z x: Bratislava
eu u z x: Ljubljana
eu u z: Madrid
eu u: Stockholm
eu: Tirana
eu: Andorra la Vella
eu as so: Yerevan
eu as so: Baku
eu so: Minsk
eu: Sarajevo
eu as so: Tbilisi
eu: Reykjavik
eu as so nl: Astana | Nur-Sultan
eu: Pristina
eu nl: Vaduz
eu so: Chisinau | Kishinev
eu: Monaco
eu: Podgorica
eu: Skopje
eu: Oslo
eu as so: Moscow
eu nl: San Marino
eu: Belgrade
eu nl: Bern | Berne
eu as nl: Ankara
eu so: Kyiv | Kiev
eu: London
eu: Vatican City | Vatican
af: Algiers
af: Luanda
af nl: Porto-Novo
af: Cotonou
af: Gaborone
af: Ouagadougou
af nl: Gitega
af: Bujumbura
af: Praia
af: Yaounde
af: Bangui
af: N'Djamena | Ndjamena
af: Moroni
af: Kinshasa
af: Brazzaville
af: Djibouti | Djibouti City
af: Cairo
af nl: Malabo
af: Asmara
af: Mbabane
af nl: Lobamba
af: Addis Ababa
af: Libreville
af: Banjul
af: Accra
af: Conakry
af: Bissau
af nl: Yamoussoukro
af: Abidjan
af: Nairobi
af: Maseru
af: Monrovia
af: Tripoli
af: Antananarivo | Tana
af: Lilongwe
af: Bamako
af: Nouakchott
af: Port Louis
af nl: Rabat
af: Maputo
af: Windhoek
af: Niamey
af nl: Abuja
af: Kigali
af: Sao Tome
af: Dakar
af: Victoria
af: Freetown
af: Mogadishu
af nl: Pretoria | Tshwane
af nl: Cape Town
af nl: Bloemfontein
af: Juba
af: Khartoum
af nl: Dodoma
af: Dar es Salaam
af: Lome
af: Tunis
af: Kampala
af: Lusaka
af: Harare
as: Kabul
as: Manama
as: Dhaka
as: Thimphu
as: Bandar Seri Begawan
as: Phnom Penh
as nl: Beijing | Peking
as nl: New Delhi | Delhi
as: Jakarta
as: Tehran
as: Baghdad
as: Jerusalem
as: Tokyo
as: Amman
as: Kuwait City
as so: Bishkek
as: Vientiane
as: Beirut
as: Kuala Lumpur
as nl: Putrajaya
as: Male
as: Ulaanbaatar | Ulan Bator
as nl: Naypyidaw | Nay Pyi Taw
as: Kathmandu
as: Pyongyang
as: Muscat
as nl: Islamabad
as nl: Ramallah
as: Manila
as: Doha
as: Riyadh
as: Singapore
as: Seoul
as: Colombo
as nl: Sri Jayawardenepura Kotte | Kotte
as: Damascus
as: Taipei
as so: Dushanbe
as: Bangkok
as: Dili
as so: Ashgabat
as nl: Abu Dhabi
as so: Tashkent
as nl: Hanoi
as: Sanaa
am: Saint John's | St John's
am sa: Buenos Aires
am: Nassau
am: Bridgetown
am nl: Belmopan
am sa: La Paz
am sa nl: Sucre
am sa nl: Brasilia
am nl: Ottawa
am sa: Santiago
am sa: Bogota
am: San Jose
am: Havana
am: Roseau
am: Santo Domingo
am sa nl: Quito
am: San Salvador
am: Saint George's | St George's
am: Guatemala City
am sa: Georgetown
am: Port-au-Prince
am: Tegucigalpa
am: Kingston
am: Mexico City
am: Managua
am: Panama City
am sa: Asuncion
am sa: Lima
am: Basseterre
am: Castries
am: Kingstown
am sa: Paramaribo
am: Port of Spain
am nl: Washington, D.C. | Washington | Washington DC
am sa: Montevideo
am sa: Caracas
oc nl: Canberra
oc: Suva
oc: Tarawa | South Tarawa
oc: Majuro
oc nl: Palikir
oc: Yaren
oc nl: Wellington
oc nl: Ngerulmud
oc: Port Moresby
oc: Apia
oc: Honiara
oc: Nuku'alofa
oc: Funafuti
oc: Port Vila
`;

export const capitals = defineCategory({
  slug: "capitals",
  name: "Capital Cities",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a capital city."],
      ["-af", "Name a capital city outside Africa."],
      ["eu", "Name the capital of a country in Europe."],
      ["eu,am", "Name the capital of a country in Europe or the Americas."],
      ["nl", "Name a capital that isn't its country's largest city."],
      ["x", "Name the capital of a eurozone country that was under communist rule in the Cold War."],
      ["so", "Name the capital of a former Soviet republic."],
    ],
    [
      ["*", "Name a capital city."],
      ["as", "Name the capital of a country in Asia."],
      ["as,oc", "Name the capital of a country in Asia or Oceania."],
      ["-eu", "Name a capital city outside Europe."],
      ["am", "Name the capital of a country in the Americas."],
      ["sa", "Name the capital of a country in South America (Bolivia has two)."],
      ["oc", "Name the capital of a country in Oceania."],
    ],
    [
      ["*", "Name a capital city."],
      ["af", "Name the capital of a country in Africa."],
      ["-nl", "Name a capital that is also its country's largest city."],
      ["eu", "Name the capital of a country in Europe."],
      ["as,oc", "Name the capital of a country in Asia or Oceania."],
      ["nl af", "Name an African capital that isn't its country's largest city."],
      ["nl as", "Name an Asian capital that isn't its country's largest city."],
    ],
  ],
});
