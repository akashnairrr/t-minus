import { defineCategory } from "./build";
import tiers from "../tiers/units";

// Tags: si = SI base unit, len = length, mass = mass/weight, vol = volume, tim = time,
// tmp = temperature, el = electrical, en = energy, pw = power, prs = pressure, dat = digital data,
// ang = angle, area = area, rad = radioactivity/radiation dose, met = metric (incl. SI-derived),
// imp = imperial or US customary, nm = named after a person
const data = `
# Length
si len met: Metre | Meter
len met: Kilometre | Kilometer | km
len met: Centimetre | Centimeter | cm
len met: Millimetre | Millimeter | mm
len met: Micrometre | Micrometer | Micron
len met: Nanometre | Nanometer
len met nm: Angstrom
len imp: Inch
len imp: Foot | Feet
len imp: Yard
len imp: Mile
len imp: Furlong
len imp: Chain
len imp: Fathom
len imp: Rod | Pole | Perch
len imp: League
len imp: Hand
len: Nautical Mile
len: Light-year | Light Year
len: Parsec
len: Astronomical Unit | AU
# Mass
si mass met: Kilogram | Kilo | kg
mass met: Gram
mass met: Milligram
mass met: Tonne | Metric Ton
mass met: Carat
mass imp: Pound | lb
mass imp: Ounce | oz
mass imp: Stone
mass imp: Ton | Short Ton | Long Ton
mass imp: Grain
mass imp: Dram
mass imp: Hundredweight
mass nm: Dalton | Atomic Mass Unit
mass: Tola
# Volume
vol met: Litre | Liter
vol met: Millilitre | Milliliter | ml
vol met: Centilitre | Centiliter
vol met: Decilitre | Deciliter
vol met: Cubic Metre | Cubic Meter
vol imp: Gallon
vol imp: Quart
vol imp: Pint
vol imp: Fluid Ounce
vol imp: Cup
vol imp: Tablespoon
vol imp: Teaspoon
vol imp: Bushel
vol imp: Gill
vol: Barrel
vol: Hogshead
# Time
si tim met: Second
tim met: Millisecond
tim met: Microsecond
tim met: Nanosecond
tim: Minute
tim: Hour
tim: Day
tim: Week
tim: Fortnight
tim: Month
tim: Year
tim: Decade
tim: Century
tim: Millennium
# Temperature
si tmp met nm: Kelvin
tmp met nm: Celsius | Degree Celsius | Centigrade
tmp nm: Fahrenheit
tmp nm: Rankine
tmp nm: Reaumur
# Electricity and magnetism
si el met nm: Ampere | Amp
el met nm: Volt
el met nm: Ohm
el met nm: Coulomb
el met nm: Farad
el met nm: Henry
el met nm: Siemens
el met nm: Weber
el met nm: Tesla
el met nm: Gauss
# Other SI
si met: Mole
si met: Candela
met nm: Newton
met nm: Hertz
met: Lumen
met: Lux
met nm: Decibel
# Energy and power
en met nm: Joule
en met: Calorie
en met: Kilocalorie
en met: Electronvolt | Electron Volt | eV
en met: Kilowatt-hour | Kilowatt Hour | kWh
en met: Erg
en: British Thermal Unit | BTU
pw el met nm: Watt
pw met: Kilowatt
pw met: Megawatt
pw: Horsepower
# Pressure
prs met nm: Pascal
prs met: Bar
prs: Atmosphere | atm
prs: Pounds per Square Inch | PSI
prs nm: Torr
prs: Millimetre of Mercury | mmHg
# Radiation
rad met nm: Becquerel
rad met nm: Gray
rad met nm: Sievert
rad nm: Curie
rad nm: Roentgen | Rontgen
rad: Rem
rad: Rad
# Data
dat: Bit
dat: Byte
dat: Nibble
dat: Kilobyte | KB
dat: Megabyte | MB
dat: Gigabyte | GB
dat: Terabyte | TB
dat: Petabyte | PB
# Angles
ang: Degree
ang met: Radian
ang met: Steradian
ang: Arcminute | Minute of Arc
ang: Arcsecond | Second of Arc
ang: Gradian | Gon
ang: Turn | Revolution
# Area
area met: Hectare
area met: Are
area met: Square Metre | Square Meter
area met: Square Kilometre | Square Kilometer
area imp: Acre
area imp: Square Foot | Square Feet
area imp: Square Mile
area: Bigha
# Speed
Knot
Mach
`;

export const units = defineCategory({
  slug: "units",
  name: "Units of measurement",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a unit of measurement."],
      ["met", "Name a metric unit (SI units count)."],
      ["len,mass", "Name a unit of length or of mass (weight)."],
      ["-imp", "Name a unit that isn't imperial or US customary."],
      ["met -nm", "Name a metric unit that isn't named after a person."],
      ["imp len", "Name an imperial or US customary unit of length."],
      ["mass", "Name a unit of mass (weight)."],
    ],
    [
      ["*", "Name a unit of measurement."],
      ["-met", "Name a unit that isn't metric."],
      ["vol,tim", "Name a unit of volume or of time."],
      ["-nm", "Name a unit that isn't named after a person."],
      ["met", "Name a metric unit (SI units count)."],
      ["tim", "Name a unit of time."],
      ["el", "Name an electrical or magnetic unit."],
    ],
    [
      ["*", "Name a unit of measurement."],
      ["-imp", "Name a unit that isn't imperial or US customary."],
      ["met -nm", "Name a metric unit that isn't named after a person."],
      ["len,mass", "Name a unit of length or of mass (weight)."],
      ["-met", "Name a unit that isn't metric."],
      ["imp vol", "Name an imperial or US customary unit of volume."],
      ["dat", "Name a unit of digital data."],
    ],
  ],
});
