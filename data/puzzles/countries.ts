import { defineCategory } from "./build";
import tiers from "../tiers/countries";

// Tags: e = in Europe (transcontinental countries included), u = EU member,
// z = eurozone member (21 since Bulgaria joined on 1 Jan 2026), f = founding member
// of the European Communities (1957), n = joined the EU in 2004 or later,
// x = eurozone member that was under communist rule in the Cold War,
// am = the Americas, sp = Spanish is an official language, sa = South America,
// br = borders Brazil, as = in Asia (transcontinental countries included),
// so = former Soviet republic, ll = landlocked (Europe/Asia entries only; the
// Caspian Sea doesn't count as a coast), cc = Central Asia or the Caucasus,
// st = name ends in "-stan", af = Africa, oc = Oceania
const data = `
# Europe
e u z f: Belgium
e u z f: Netherlands | Holland | The Netherlands
e u z f: Luxembourg
e u z f: France
e u z f: Italy
e u z f: Germany | West Germany | Deutschland
e u z: Austria
e u z n x: Bulgaria
e u z n x: Croatia
e u z n as: Cyprus
e u z n x so: Estonia
e u z: Finland
e u z: Greece | Hellas
e u z: Ireland | Republic of Ireland | Eire
e u z n x so: Latvia
e u z n x so: Lithuania
e u z n: Malta
e u z: Portugal
e u z n x: Slovakia | Slovak Republic
e u z n x: Slovenia
e u z: Spain | Espana
e u: Czechia | Czech Republic
e u: Denmark
e u: Hungary
e u: Poland
e u: Romania
e u: Sweden
e: Albania
e: Andorra
e as so ll cc: Armenia
e as so ll cc: Azerbaijan
e so ll: Belarus
e: Bosnia and Herzegovina | Bosnia
e as so cc: Georgia
e: Iceland
e as so ll cc st: Kazakhstan
e: Kosovo
e: Liechtenstein
e so ll: Moldova
e: Monaco
e: Montenegro
e: North Macedonia | Macedonia
e: Norway
e as so: Russia | Russian Federation
e: San Marino
e: Serbia
e: Switzerland
e as: Turkey | Turkiye
e so: Ukraine
e: United Kingdom | UK | Great Britain | Britain | England | Scotland | Wales | Northern Ireland
e: Vatican City | Vatican | Holy See
# Africa
@ af
: Algeria
: Angola
: Benin
: Botswana
: Burkina Faso
: Burundi
: Cabo Verde | Cape Verde
: Cameroon
: Central African Republic | CAR
: Chad
: Comoros
: Democratic Republic of the Congo | DR Congo | DRC | Congo-Kinshasa | Zaire
: Republic of the Congo | Congo | Congo-Brazzaville
: Djibouti
: Egypt
: Equatorial Guinea
: Eritrea
: Eswatini | Swaziland
: Ethiopia
: Gabon
: Gambia | The Gambia
: Ghana
: Guinea
: Guinea-Bissau
: Ivory Coast | Cote d'Ivoire
: Kenya
: Lesotho
: Liberia
: Libya
: Madagascar
: Malawi
: Mali
: Mauritania
: Mauritius
: Morocco
: Mozambique
: Namibia
: Niger
: Nigeria
: Rwanda
: Sao Tome and Principe
: Senegal
: Seychelles
: Sierra Leone
: Somalia
: South Africa
: South Sudan
: Sudan
: Tanzania
: Togo
: Tunisia
: Uganda
: Zambia
: Zimbabwe
# Asia
@
as ll st: Afghanistan
as: Bahrain
as: Bangladesh
as ll: Bhutan
as: Brunei
as: Cambodia
as: China | People's Republic of China | PRC
as: India | Bharat
as: Indonesia
as: Iran | Persia
as: Iraq
as: Israel
as: Japan
as: Jordan
as: Kuwait
as so ll cc st: Kyrgyzstan
as ll: Laos
as: Lebanon
as: Malaysia
as: Maldives
as ll: Mongolia
as: Myanmar | Burma
as ll: Nepal
as: North Korea | DPRK
as: Oman
as st: Pakistan
as: Palestine | State of Palestine
as: Philippines
as: Qatar
as: Saudi Arabia
as: Singapore
as: South Korea | Korea | Republic of Korea
as: Sri Lanka | Ceylon
as: Syria
as: Taiwan
as so ll cc st: Tajikistan
as: Thailand | Siam
as: Timor-Leste | East Timor
as so ll cc st: Turkmenistan
as: United Arab Emirates | UAE
as so ll cc st: Uzbekistan
as: Vietnam | Viet Nam
as: Yemen
# Americas
am: Antigua and Barbuda
am sp sa br: Argentina
am: Bahamas | The Bahamas
am: Barbados
am: Belize
am sp sa br: Bolivia
am sa: Brazil | Brasil
am: Canada
am sp sa: Chile
am sp sa br: Colombia
am sp: Costa Rica
am sp: Cuba
am: Dominica
am sp: Dominican Republic
am sp sa: Ecuador
am sp: El Salvador
am: Grenada
am sp: Guatemala
am sa br: Guyana
am: Haiti
am sp: Honduras
am: Jamaica
am sp: Mexico
am sp: Nicaragua
am sp: Panama
am sp sa br: Paraguay
am sp sa br: Peru
am: Saint Kitts and Nevis | St Kitts and Nevis
am: Saint Lucia | St Lucia
am: Saint Vincent and the Grenadines | St Vincent and the Grenadines
am sa br: Suriname
am: Trinidad and Tobago
am: United States | USA | US | United States of America | America
am sp sa br: Uruguay
am sp sa br: Venezuela
# Oceania
@ oc
: Australia
: Fiji
: Kiribati
: Marshall Islands
: Micronesia
: Nauru
: New Zealand | Aotearoa
: Palau
: Papua New Guinea | PNG
: Samoa
: Solomon Islands
: Tonga
: Tuvalu
: Vanuatu
`;

export const countries = defineCategory({
  slug: "countries",
  name: "Countries",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a country."],
      ["e,am", "Name a country in Europe or the Americas."],
      ["e", "Name a country in Europe."],
      ["e -z", "Name a European country that doesn't use the euro."],
      ["-e", "Name a country outside Europe."],
      ["z n", "Name a eurozone country that joined the EU in 2004 or later."],
      ["x", "Name a eurozone country that was under communist rule during the Cold War."],
    ],
    [
      ["*", "Name a country."],
      ["-e -as", "Name a country that isn't in Europe or Asia."],
      ["af", "Name a country in Africa."],
      ["-e -as -am", "Name a country in Africa or Oceania."],
      ["am", "Name a country in the Americas."],
      ["sa", "Name a country in South America."],
      ["br sp", "Name a Spanish-speaking country that borders Brazil."],
    ],
    [
      ["*", "Name a country."],
      ["e,as", "Name a country in Europe or Asia (countries partly in Asia count)."],
      ["as", "Name a country in Asia (countries partly in Asia count)."],
      ["as -so", "Name an Asian country that was never part of the Soviet Union."],
      ["-e -as", "Name a country that isn't in Europe or Asia."],
      ["ll", "Name a landlocked country in Europe or Asia (the Caspian Sea doesn't count as a coast)."],
      ["st", 'Name a country whose name ends in "-stan".'],
    ],
  ],
});
