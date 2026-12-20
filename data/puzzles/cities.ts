import { defineCategory } from "./build";
import tiers from "../tiers/cities";

// Tags: in = India, sc = capital of an Indian state or union territory, us = USA, cn = China, jp = Japan,
// uk = UK, de = Germany, fr = France, it = Italy, es = Spain, br = Brazil, au = Australia, ca = Canada,
// cap = national capital, ol = hosted the Summer Olympics, wo = hosted the Winter Olympics
const data = `
# India
in sc: Mumbai | Bombay
in sc: Delhi | New Delhi
in sc: Bengaluru | Bangalore
in sc: Chennai | Madras
in sc: Kolkata | Calcutta
in sc: Hyderabad
in: Pune | Poona
in: Ahmedabad
in sc: Jaipur
in sc: Lucknow
in: Kanpur
in: Nagpur
in: Indore
in sc: Bhopal
in: Surat
in sc: Patna
in: Varanasi | Benares | Banaras | Kashi
in: Agra
in: Amritsar
in sc: Chandigarh
in: Kochi | Cochin
in sc: Thiruvananthapuram | Trivandrum
in: Mysuru | Mysore
in: Coimbatore
in: Madurai
in: Visakhapatnam | Vizag
in: Vijayawada
in: Guwahati
in sc: Dispur
in sc: Bhubaneswar
in sc: Ranchi
in sc: Dehradun
in sc: Shimla
in sc: Srinagar
in sc: Jammu
in sc: Gandhinagar
in sc: Raipur
in sc: Panaji | Panjim
in sc: Shillong
in sc: Imphal
in sc: Gangtok
in sc: Leh
in sc: Puducherry | Pondicherry
in sc: Amaravati
in sc: Itanagar
in sc: Aizawl
in sc: Kohima
in sc: Agartala
in: Udaipur
in: Jodhpur
in: Jaisalmer
in: Mangaluru | Mangalore
in: Nashik
in: Vadodara | Baroda
in: Rajkot
in: Gwalior
in: Prayagraj | Allahabad
in: Ludhiana
in: Gurugram | Gurgaon
in: Noida
in: Rishikesh
in: Haridwar
in: Darjeeling
# USA
us: New York | New York City | NYC
us ol: Los Angeles | LA
us: Chicago
us: Houston
us: Phoenix
us: Philadelphia
us: San Antonio
us: San Diego
us: Dallas
us: San Jose
us: Austin
us: Seattle
us: San Francisco
us: Boston
us: Miami
us ol: Atlanta
us: Denver
us: Las Vegas
us: Detroit
us: New Orleans
us: Nashville
us: Portland
us cap: Washington | Washington DC
us: Baltimore
us: Minneapolis
us ol: St. Louis | Saint Louis
us: Pittsburgh
us: Cleveland
us: Honolulu
us: Anchorage
us wo: Salt Lake City
us wo: Lake Placid
us wo: Squaw Valley | Palisades Tahoe
us: Orlando
us: Memphis
us: Kansas City
# China
cn cap ol wo: Beijing | Peking
cn: Shanghai
cn: Guangzhou | Canton
cn: Shenzhen
cn: Chengdu
cn: Chongqing
cn: Wuhan
cn: Xi'an
cn: Hangzhou
cn: Nanjing
cn: Tianjin
cn: Suzhou
cn: Harbin
cn: Hong Kong
cn: Macau
cn: Kunming
cn: Qingdao
cn: Lhasa
cn: Xiamen
# Japan
jp cap ol: Tokyo
jp: Osaka
jp: Kyoto
jp: Yokohama
jp: Nagoya
jp wo: Sapporo
jp: Kobe
jp: Fukuoka
jp: Hiroshima
jp: Nagasaki
jp: Sendai
jp: Nara
jp wo: Nagano
jp: Kanazawa
jp: Naha
# UK
uk cap ol: London
uk: Manchester
uk: Birmingham
uk: Liverpool
uk: Leeds
uk: Glasgow
uk: Edinburgh
uk: Bristol
uk: Cardiff
uk: Belfast
uk: Newcastle
uk: Sheffield
uk: Oxford
uk: Cambridge
uk: Bath
uk: York
uk: Brighton
uk: Nottingham
uk: Aberdeen
uk: Southampton
uk: Leicester
# Germany
de cap ol: Berlin
de ol: Munich | Munchen
de: Hamburg
de: Frankfurt
de: Cologne | Koln
de: Stuttgart
de: Dusseldorf
de: Dresden
de: Leipzig
de: Hanover | Hannover
de: Nuremberg | Nurnberg
de: Bremen
de: Bonn
de: Heidelberg
de wo: Garmisch-Partenkirchen
# France
fr cap ol: Paris
fr: Marseille | Marseilles
fr: Lyon | Lyons
fr: Toulouse
fr: Nice
fr: Nantes
fr: Strasbourg
fr: Bordeaux
fr: Lille
fr: Montpellier
fr wo: Grenoble
fr wo: Chamonix
fr wo: Albertville
fr: Cannes
fr: Avignon
fr: Reims
# Italy
it cap ol: Rome | Roma
it wo: Milan | Milano
it: Naples | Napoli
it wo: Turin | Torino
it: Florence | Firenze
it: Venice | Venezia
it: Bologna
it: Genoa | Genova
it: Palermo
it: Verona
it: Pisa
it: Siena
it wo: Cortina d'Ampezzo | Cortina
it: Bari
it: Catania
# Spain
es cap: Madrid
es ol: Barcelona
es: Valencia
es: Seville | Sevilla
es: Bilbao
es: Malaga
es: Granada
es: Zaragoza
es: Cordoba
es: Toledo
es: Salamanca
es: San Sebastian
es: Palma
# Brazil
br ol: Rio de Janeiro | Rio
br: Sao Paulo
br cap: Brasilia
br: Salvador
br: Fortaleza
br: Belo Horizonte
br: Manaus
br: Recife
br: Curitiba
br: Porto Alegre
br: Belem
# Australia
au ol: Sydney
au ol: Melbourne
au: Brisbane
au: Perth
au: Adelaide
au cap: Canberra
au: Hobart
au: Darwin
au: Gold Coast
au: Cairns
# Canada
ca: Toronto
ca ol: Montreal
ca wo: Vancouver
ca wo: Calgary
ca cap: Ottawa
ca: Edmonton
ca: Quebec City
ca: Winnipeg
ca: Halifax
ca: Victoria
# Elsewhere
cap ol: Athens
cap ol: Stockholm
ol: Antwerp
cap ol: Amsterdam
cap ol: Helsinki
cap ol: Mexico City
cap ol: Moscow
cap ol: Seoul
cap wo: Oslo
wo: St. Moritz | Saint Moritz
wo: Innsbruck
cap wo: Sarajevo
wo: Lillehammer
wo: Sochi
wo: Pyeongchang
Istanbul
cap: Cairo
Dubai
cap: Singapore
cap: Bangkok
cap: Jakarta
cap: Manila
Karachi
Lahore
cap: Dhaka
Lagos
cap: Nairobi
Johannesburg
Cape Town
cap: Buenos Aires
cap: Lima
cap: Bogota
cap: Santiago
cap: Tehran
cap: Riyadh
cap: Kathmandu
Colombo
cap: Vienna
cap: Prague
cap: Budapest
cap: Warsaw
cap: Lisbon
cap: Dublin
cap: Brussels
cap: Copenhagen
Zurich
Geneva
cap: Kyiv | Kiev
St. Petersburg | Saint Petersburg
cap: Havana
Jerusalem
Mecca | Makkah
cap: Kuala Lumpur
Ho Chi Minh City | Saigon
cap: Hanoi
cap: Taipei
`;

export const cities = defineCategory({
  slug: "cities",
  name: "Cities",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a city."],
      ["-in", "Name a city outside India."],
      ["de,fr,jp,br,ca", "Name a city in Germany, France, Japan, Brazil or Canada."],
      ["cap -in", "Name a national capital (not Delhi)."],
      ["ol,wo", "Name a city that has hosted the Olympics."],
      ["wo", "Name a city that has hosted the Winter Olympics."],
      ["ol", "Name a city that has hosted the Summer Olympics."],
    ],
    [
      ["*", "Name a city."],
      ["in,cn,us", "Name a city in India, China or the US."],
      ["us,ca,au", "Name a city in the US, Canada or Australia."],
      ["cn,jp,es,br", "Name a city in China, Japan, Spain or Brazil."],
      ["-cap", "Name a city that isn't a national capital."],
      ["ol", "Name a city that has hosted the Summer Olympics."],
      ["wo", "Name a city that has hosted the Winter Olympics."],
    ],
    [
      ["*", "Name a city."],
      ["cap", "Name a national capital."],
      ["it,es,br,au", "Name a city in Italy, Spain, Brazil or Australia."],
      ["ol,wo", "Name a city that has hosted the Olympics."],
      ["us,uk,jp", "Name a city in the US, the UK or Japan."],
      ["wo", "Name a city that has hosted the Winter Olympics."],
      ["ol", "Name a city that has hosted the Summer Olympics."],
    ],
  ],
});
