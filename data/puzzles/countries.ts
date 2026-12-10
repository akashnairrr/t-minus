import { buildPuzzle } from "./build";

// Tags: e = in Europe (transcontinental countries included),
// u = EU member, z = eurozone member (21 since Bulgaria joined on 1 Jan 2026),
// f = founding member of the European Communities (1957),
// g = founding member bordering Germany, k = founding member that is a monarchy
const data = `
# Europe
e u z f g k: Belgium
e u z f g k: Netherlands | Holland | The Netherlands
e u z f g k: Luxembourg
e u z f g: France
e u z f: Italy
e u z f: Germany | West Germany | Deutschland
e u z: Austria
e u z: Bulgaria
e u z: Croatia
e u z: Cyprus
e u z: Estonia
e u z: Finland
e u z: Greece | Hellas
e u z: Ireland | Republic of Ireland | Eire
e u z: Latvia
e u z: Lithuania
e u z: Malta
e u z: Portugal
e u z: Slovakia | Slovak Republic
e u z: Slovenia
e u z: Spain | Espana
e u: Czechia | Czech Republic
e u: Denmark
e u: Hungary
e u: Poland
e u: Romania
e u: Sweden
e: Albania
e: Andorra
e: Armenia
e: Azerbaijan
e: Belarus
e: Bosnia and Herzegovina | Bosnia
e: Georgia
e: Iceland
e: Kazakhstan
e: Kosovo
e: Liechtenstein
e: Moldova
e: Monaco
e: Montenegro
e: North Macedonia | Macedonia
e: Norway
e: Russia | Russian Federation
e: San Marino
e: Serbia
e: Switzerland
e: Turkey | Turkiye
e: Ukraine
e: United Kingdom | UK | Great Britain | Britain | England | Scotland | Wales | Northern Ireland
e: Vatican City | Vatican | Holy See
# Africa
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
: Afghanistan
: Bahrain
: Bangladesh
: Bhutan
: Brunei
: Cambodia
: China | People's Republic of China | PRC
: India | Bharat
: Indonesia
: Iran | Persia
: Iraq
: Israel
: Japan
: Jordan
: Kuwait
: Kyrgyzstan
: Laos
: Lebanon
: Malaysia
: Maldives
: Mongolia
: Myanmar | Burma
: Nepal
: North Korea | DPRK
: Oman
: Pakistan
: Palestine | State of Palestine
: Philippines
: Qatar
: Saudi Arabia
: Singapore
: South Korea | Korea | Republic of Korea
: Sri Lanka | Ceylon
: Syria
: Taiwan
: Tajikistan
: Thailand | Siam
: Timor-Leste | East Timor
: Turkmenistan
: United Arab Emirates | UAE
: Uzbekistan
: Vietnam | Viet Nam
: Yemen
# Americas
: Antigua and Barbuda
: Argentina
: Bahamas | The Bahamas
: Barbados
: Belize
: Bolivia
: Brazil | Brasil
: Canada
: Chile
: Colombia
: Costa Rica
: Cuba
: Dominica
: Dominican Republic
: Ecuador
: El Salvador
: Grenada
: Guatemala
: Guyana
: Haiti
: Honduras
: Jamaica
: Mexico
: Nicaragua
: Panama
: Paraguay
: Peru
: Saint Kitts and Nevis | St Kitts and Nevis
: Saint Lucia | St Lucia
: Saint Vincent and the Grenadines | St Vincent and the Grenadines
: Suriname
: Trinidad and Tobago
: United States | USA | US | United States of America | America
: Uruguay
: Venezuela
# Oceania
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

export const countries = buildPuzzle({
  slug: "countries",
  category: "Countries",
  data,
  prompts: [
    { part: "nav", tag: "*", text: "Name a country." },
    { part: "life", tag: "e", text: "Name a country in Europe." },
    { part: "power", tag: "u", text: "Name a member of the European Union." },
    { part: "nose", tag: "z", text: "Name a country in the eurozone (an EU member that uses the euro)." },
    {
      part: "fins",
      tag: "f",
      text: "Name one of the six founding members of the European Communities (1957).",
    },
    { part: "fuel", tag: "g", text: "Name a founding member that shares a land border with Germany." },
    { part: "booster", tag: "k", text: "Name a founding member that is a monarchy." },
  ],
});
