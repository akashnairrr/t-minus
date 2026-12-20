import { defineCategory } from "./build";
import tiers from "../tiers/car-brands";

// Tags: eu = European, de / it / fr / uk / se = German / Italian / French / British / Swedish,
// as = Asian, jp / kr / cn = Japanese / Korean / Chinese, us = American, vw = Volkswagen Group,
// stl = Stellantis, gm = owned by General Motors now or in the past, lx = luxury brand,
// sc = supercar or hypercar maker, bs = British sports car maker, ev = sells only electric
// cars, df = defunct (no longer sells new cars)
const data = `
# Germany
@ eu de
vw: Volkswagen | VW
vw: Audi
vw sc: Porsche
BMW
Mercedes-Benz | Mercedes | Merc
stl gm: Opel
Maybach | Mercedes-Maybach
Smart
df: Trabant
df: Wartburg
Borgward
# Italy
@ eu it
sc: Ferrari
vw sc: Lamborghini
stl: Maserati
stl: Alfa Romeo
stl: Fiat
stl: Lancia
stl: Abarth
sc: Pagani
De Tomaso
# France
@ eu fr
stl: Peugeot
stl: Citroen
stl: DS | DS Automobiles
Renault
Alpine
sc: Bugatti
df: Simca
df: Talbot
Venturi
# UK
@ eu uk
lx: Rolls-Royce
lx vw: Bentley
bs sc: Aston Martin
lx: Jaguar
lx: Land Rover | Range Rover
bs sc: McLaren
bs: Lotus
Mini
stl gm: Vauxhall
bs: Morgan
MG
df: Rover
df: Triumph
df: Austin
df: Morris
bs: Caterham
bs: Noble
bs: TVR
bs: Ariel
bs sc: Gordon Murray | Gordon Murray Automotive
# Rest of Europe
@ eu
se: Volvo
se ev: Polestar
se sc: Koenigsegg
se df gm: Saab
vw: Skoda
vw: SEAT
vw: Cupra
Dacia
sc ev: Rimac
Spyker
sc: Zenvo
Lada
df: Yugo
# Japan
@ as jp
Toyota
Honda
Nissan
Mazda
Subaru
Mitsubishi
Suzuki
lx: Lexus
lx: Infiniti
lx: Acura
Daihatsu
Isuzu
df: Datsun
df: Scion
# Korea
@ as kr
Hyundai
Kia
lx: Genesis
SsangYong | KGM
df gm: Daewoo
# China
@ as cn
BYD
Geely
Chery
Great Wall | GWM
ev: NIO
ev: XPeng
Li Auto
Haval
Hongqi
SAIC
Wuling
Zeekr
Xiaomi
Lynk & Co | Lynk and Co
# India
@ as
Tata | Tata Motors
Mahindra
Maruti Suzuki | Maruti
# USA
@ us
Ford
gm: Chevrolet | Chevy
lx gm: Cadillac
gm: Buick
gm: GMC
lx: Lincoln
stl: Dodge
stl: Jeep
stl: Chrysler
stl: Ram
ev: Tesla
ev: Rivian
ev: Lucid
gm: Hummer
df gm: Pontiac
df gm: Oldsmobile
df gm: Saturn
df: Plymouth
df: Mercury
df: DeLorean
df: Studebaker
df: AMC | American Motors
df: Packard
df: Hudson
df: Edsel
ev df: Fisker
sc: Hennessey
sc: SSC
@
gm: Holden
`;

export const carBrands = defineCategory({
  slug: "car-brands",
  name: "Car Brands",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a car brand."],
      ["eu", "Name a European car brand."],
      ["-df", "Name a car brand that still sells new cars."],
      ["uk,de,jp", "Name a car brand from Britain, Germany or Japan."],
      ["-as", "Name a car brand that isn't Asian."],
      ["sc", "Name a supercar or hypercar maker (like Ferrari)."],
      ["ev", "Name a car brand that sells only electric cars (like Tesla)."],
    ],
    [
      ["*", "Name a car brand."],
      ["as,us,se", "Name a car brand from Asia, the US or Sweden."],
      ["as", "Name an Asian car brand."],
      ["-eu", "Name a car brand that isn't European."],
      ["eu -df", "Name a European car brand that still sells new cars."],
      ["se,kr,fr", "Name a car brand from Sweden, Korea or France."],
      ["ev", "Name a car brand that sells only electric cars (like Tesla)."],
    ],
    [
      ["*", "Name a car brand."],
      ["-us", "Name a car brand that isn't American."],
      ["uk,it,fr,kr", "Name a car brand from Britain, Italy, France or Korea."],
      ["eu", "Name a European car brand."],
      ["as,us,se", "Name a car brand from Asia, the US or Sweden."],
      ["sc", "Name a supercar or hypercar maker."],
      ["se,kr,fr", "Name a car brand from Sweden, Korea or France."],
    ],
  ],
});
