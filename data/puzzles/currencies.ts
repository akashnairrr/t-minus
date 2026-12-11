import { defineCategory } from "./build";
import tiers from "../tiers/currencies";

// Tags: do = dollar, pe = peso, fr = franc, di = dinar, ru = rupee, ri = riyal or rial,
// sh = shilling, eu / as / af / am = Europe / Asia / Africa / the Americas, ea = East Asia,
// ue = EU member that doesn't use the euro, sv = former Soviet republic (not the Baltics),
// rx = replaced by the euro, e02 / e07 = replaced in 2002 / 2007 or later
const data = `
# Dollars
@ do
am: US Dollar | American Dollar | Dollar | USD
am: Canadian Dollar | Loonie
Australian Dollar
New Zealand Dollar | Kiwi Dollar
as: Singapore Dollar
as ea: Hong Kong Dollar
as ea: New Taiwan Dollar | Taiwan Dollar
am: Jamaican Dollar
am: Bahamian Dollar
am: Barbadian Dollar
am: Belize Dollar
am: Bermudian Dollar
as: Brunei Dollar
Fijian Dollar
am: Guyanese Dollar
af: Liberian Dollar
af: Namibian Dollar
Solomon Islands Dollar
am: Trinidad and Tobago Dollar
am: East Caribbean Dollar
am: Cayman Islands Dollar
am: Surinamese Dollar
af: Zimbabwean Dollar
# Pesos
@ pe am
Mexican Peso | Peso
Argentine Peso
Chilean Peso
Colombian Peso
Cuban Peso
Dominican Peso
Uruguayan Peso
@ pe as
Philippine Peso
# Francs
@ fr
eu: Swiss Franc | Franc
af: West African CFA Franc | CFA Franc
af: Central African CFA Franc
af: Congolese Franc
af: Rwandan Franc
af: Burundian Franc
af: Guinean Franc
af: Djiboutian Franc
af: Comorian Franc
CFP Franc | Pacific Franc
@ eu rx e02 fr
French Franc
Belgian Franc
Luxembourg Franc
# Dinars
@ di
as: Kuwaiti Dinar
as: Bahraini Dinar
as: Jordanian Dinar
as: Iraqi Dinar
af: Libyan Dinar
af: Tunisian Dinar
af: Algerian Dinar
eu: Serbian Dinar
# Rupees
@ ru as
Indian Rupee | Rupee | INR
Pakistani Rupee
Sri Lankan Rupee
Nepalese Rupee
@ ru af
Mauritian Rupee
Seychellois Rupee
# Europe
@ eu
ez: Euro
Pound Sterling | British Pound | Pound | Sterling | GBP
ue: Swedish Krona | Krona
Norwegian Krone
ue: Danish Krone | Krone
Icelandic Krona
ue: Polish Zloty | Zloty
ue: Czech Koruna | Koruna
ue: Hungarian Forint | Forint
ue: Romanian Leu | Leu
sv: Moldovan Leu
North Macedonian Denar | Denar
Albanian Lek | Lek
Bosnia and Herzegovina Convertible Mark | Convertible Mark
sv: Ukrainian Hryvnia | Hryvnia
sv: Belarusian Ruble
sv as: Russian Ruble | Ruble | Rouble
as: Turkish Lira | Lira
sv as: Georgian Lari | Lari
sv as: Armenian Dram | Dram
sv as: Azerbaijani Manat
# Replaced by the euro
@ eu rx e02
Deutsche Mark | German Mark | Mark
Italian Lira
Spanish Peseta | Peseta
Dutch Guilder | Guilder
Portuguese Escudo | Escudo
sh: Austrian Schilling | Schilling
Finnish Markka | Markka
Irish Pound | Punt
Greek Drachma | Drachma
@ eu rx e07
Slovenian Tolar | Tolar
Cypriot Pound
Maltese Lira
Slovak Koruna
Estonian Kroon | Kroon
Latvian Lats | Lats
Lithuanian Litas | Litas
Croatian Kuna | Kuna
Bulgarian Lev | Lev
# Asia
@ as
ea: Japanese Yen | Yen
ea: Chinese Yuan | Yuan | Renminbi | RMB
ea: South Korean Won | Won
ea: North Korean Won
ea: Macanese Pataca | Pataca
ea: Mongolian Togrog | Tugrik | Togrog
Thai Baht | Baht
Vietnamese Dong | Dong
Indonesian Rupiah | Rupiah
Malaysian Ringgit | Ringgit
Cambodian Riel | Riel
Lao Kip | Kip
Myanmar Kyat | Kyat
Bangladeshi Taka | Taka
Bhutanese Ngultrum | Ngultrum
Maldivian Rufiyaa | Rufiyaa
Afghan Afghani | Afghani
Israeli New Shekel | Shekel
Lebanese Pound
Syrian Pound
sv: Kazakhstani Tenge | Tenge
sv: Uzbekistani Som | Uzbek Som
sv: Kyrgyzstani Som | Kyrgyz Som
sv: Tajikistani Somoni | Somoni
sv: Turkmenistan Manat | Turkmen Manat
ri: Saudi Riyal | Riyal
ri: Qatari Riyal
ri: Omani Rial
ri: Yemeni Rial
ri: Iranian Rial | Rial
UAE Dirham | Emirati Dirham | Dirham
# Africa
@ af
South African Rand | Rand
Nigerian Naira | Naira
Egyptian Pound
Moroccan Dirham
Ghanaian Cedi | Cedi
Ethiopian Birr | Birr
sh: Kenyan Shilling
sh: Ugandan Shilling
sh: Tanzanian Shilling
sh: Somali Shilling
Botswana Pula | Pula
Zambian Kwacha | Kwacha
Malawian Kwacha
Mozambican Metical | Metical
Angolan Kwanza | Kwanza
Malagasy Ariary | Ariary
Gambian Dalasi | Dalasi
Sierra Leonean Leone | Leone
Eritrean Nakfa | Nakfa
Sudanese Pound
Zimbabwe Gold | ZiG
# Americas
@ am
Brazilian Real | Real
Peruvian Sol | Sol
Venezuelan Bolivar | Bolivar
Bolivian Boliviano | Boliviano
Paraguayan Guarani | Guarani
Costa Rican Colon | Colon
Guatemalan Quetzal | Quetzal
Honduran Lempira | Lempira
Nicaraguan Cordoba | Cordoba
Panamanian Balboa | Balboa
Haitian Gourde | Gourde
# Other
@
Papua New Guinean Kina | Kina
Tongan Paanga | Pa'anga
Samoan Tala | Tala
Vanuatu Vatu | Vatu
Bitcoin
`;

export const currencies = defineCategory({
  slug: "currencies",
  name: "Currencies",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a currency, past or present."],
      ["eu", "Name a European currency, past or present."],
      ["-as", "Name a currency, past or present, that isn't from Asia."],
      ["eu,af", "Name a European or African currency, past or present."],
      ["-do", "Name a currency that isn't called a dollar."],
      ["e02", "Name a currency the euro replaced in 2002."],
      ["e07", "Name a currency the euro replaced in 2007 or later."],
    ],
    [
      ["*", "Name a currency, past or present."],
      ["as", "Name an Asian currency."],
      ["as,am", "Name a currency from Asia or the Americas."],
      ["am", "Name a currency from the Americas."],
      ["-eu", "Name a currency that isn't European."],
      ["ea", "Name an East Asian currency."],
      ["sv", "Name the currency of a former Soviet republic (not the Baltic states)."],
    ],
    [
      ["*", "Name a currency, past or present."],
      ["af", "Name an African currency."],
      ["do,pe", "Name a currency called a dollar or a peso."],
      ["-am", "Name a currency that isn't from the Americas."],
      ["-af", "Name a currency that isn't African."],
      ["fr", "Name a currency called a franc, past or present."],
      ["di", "Name a currency called a dinar."],
    ],
  ],
});
