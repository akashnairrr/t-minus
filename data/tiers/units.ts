// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[units-1 #1] Name a unit of measurement.
uncommon: Parsec | Mole | Coulomb | Stone | Kilometre | Day | Electronvolt | Radian | Tonne | Pint | League | Volt | Bit | Fortnight | Foot | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Gray | Gallon | Millennium | Lux | Roentgen | Candela | Fathom | Farad | Rankine | Megabyte | Cup | Furlong | Carat | Century | Barrel | Ton | Teaspoon | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Becquerel | Decade | Arcminute | Arcsecond | Bushel | Yard | Centimetre | Chain | Dram | Hour | Quart | Siemens | Square Metre | Degree | Kilowatt | Terabyte
rare: Hand | Grain | Steradian | Torr | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Rod | Atmosphere | Hundredweight | Microsecond | Weber | Gauss | Rem | Gill | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Megawatt | Kilocalorie | Turn | Petabyte | Are | Reaumur | Centilitre | Decilitre | Square Mile | Fluid Ounce | Square Foot

[units-1 #2] Name a metric unit (SI units count).
uncommon: Mole | Ampere | Hectare | Coulomb | Kilometre | Electronvolt | Radian | Tonne | Volt | Bar | Lumen | Sievert | Tesla | Angstrom | Nanometre | Litre | Gray | Lux | Candela | Farad | Carat | Kilowatt-hour | Gram | Becquerel | Centimetre | Square Metre | Kilowatt
rare: Siemens | Steradian | Millisecond | Henry | Cubic Metre | Microsecond | Weber | Gauss | Nanosecond | Erg | Square Kilometre | Megawatt | Kilocalorie | Are | Centilitre | Decilitre

[units-1 #3] Name a unit of length or of mass (weight).
uncommon: Parsec | Mile | Stone | Kilometre | Tonne | League | Foot | Dalton | Angstrom | Nanometre | Fathom | Furlong | Carat | Ton | Gram
rare: Yard | Centimetre | Chain | Dram | Hand | Grain | Rod | Hundredweight | Tola

[units-1 #4] Name a unit that isn't imperial or US customary.
uncommon: Parsec | Mole | Knot | Coulomb | Kilometre | Day | Electronvolt | Radian | Tonne | Volt | Bit | Fortnight | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Gray | Millennium | Lux | Roentgen | Candela | Farad | Rankine | Megabyte | Carat | Century | Barrel | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Becquerel | Decade | Arcminute | Arcsecond | Centimetre | Hour | Siemens | Steradian | Square Metre | Degree | Kilowatt | Terabyte
rare: Torr | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Atmosphere | Microsecond | Weber | Gauss | Rem | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Megawatt | Kilocalorie | Turn | Petabyte | Are | Reaumur | Centilitre | Decilitre

[units-1 #5] Name a metric unit that isn't named after a person.
uncommon: Mole | Tonne | Bar | Lumen | Nanometre | Litre | Lux | Candela | Carat | Kilowatt-hour | Gram | Centimetre | Steradian | Square Metre | Millisecond | Cubic Metre | Kilowatt
rare: Microsecond | Nanosecond | Erg | Square Kilometre | Megawatt | Kilocalorie | Are | Centilitre | Decilitre

[units-2 #1] Name a unit of measurement.
uncommon: Parsec | Mole | Coulomb | Stone | Kilometre | Day | Electronvolt | Radian | Tonne | Pint | League | Volt | Bit | Fortnight | Foot | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Gray | Gallon | Millennium | Lux | Roentgen | Candela | Fathom | Farad | Rankine | Megabyte | Cup | Furlong | Carat | Century | Barrel | Ton | Teaspoon | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Becquerel | Decade | Arcminute | Arcsecond | Bushel | Yard | Centimetre | Chain | Dram | Hour | Quart | Siemens | Square Metre | Degree | Kilowatt | Terabyte
rare: Hand | Grain | Steradian | Torr | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Rod | Atmosphere | Hundredweight | Microsecond | Weber | Gauss | Rem | Gill | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Megawatt | Kilocalorie | Turn | Petabyte | Are | Reaumur | Centilitre | Decilitre | Square Mile | Fluid Ounce | Square Foot

[units-2 #2] Name a unit that isn't metric.
uncommon: Parsec | Stone | Bit | Fortnight | Foot | Gigabyte | Dalton | Month | Gallon | Millennium | Roentgen | Fathom | Rankine | Megabyte | Cup | Furlong | Century | Barrel | Ton | Teaspoon | British Thermal Unit | Kilobyte | Decade | Arcminute | Arcsecond | Bushel | Yard | Chain | Dram | Hour | Quart | Hand | Degree | Terabyte
rare: Grain | Torr | Millimetre of Mercury | Hogshead | Nibble | Rod | Atmosphere | Hundredweight | Rem | Gill | Curie | Gradian | Rad | Pounds per Square Inch | Tola | Bigha | Turn | Petabyte | Reaumur | Square Mile | Fluid Ounce | Square Foot

[units-2 #3] Name a unit of volume or of time.
uncommon: Gallon | Millennium | Cup | Century | Barrel | Teaspoon | Decade | Bushel | Hour | Quart | Millisecond | Hogshead
rare: Cubic Metre | Microsecond | Gill | Nanosecond | Centilitre | Decilitre | Fluid Ounce

[units-2 #4] Name a unit that isn't named after a person.
uncommon: Parsec | Mole | Stone | Pint | League | Bit | Fortnight | Foot | Gigabyte | Bar | Lumen | Month | Nanometre | Litre | Gallon | Millennium | Lux | Candela | Fathom | Megabyte | Cup | Furlong | Carat | Century | Barrel | Ton | Teaspoon | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Decade | Arcminute | Arcsecond | Bushel | Yard | Centimetre | Chain | Dram | Hour | Quart | Hand | Grain | Steradian | Square Metre | Millisecond | Degree | Kilowatt | Terabyte
rare: Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Rod | Atmosphere | Hundredweight | Microsecond | Rem | Gill | Nanosecond | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Megawatt | Kilocalorie | Turn | Petabyte | Are | Centilitre | Decilitre | Square Mile | Fluid Ounce | Square Foot

[units-2 #5] Name a metric unit (SI units count).
uncommon: Mole | Ampere | Hectare | Coulomb | Kilometre | Electronvolt | Radian | Tonne | Volt | Bar | Lumen | Sievert | Tesla | Angstrom | Nanometre | Litre | Gray | Lux | Candela | Farad | Carat | Kilowatt-hour | Gram | Becquerel | Centimetre | Square Metre | Kilowatt
rare: Siemens | Steradian | Millisecond | Henry | Cubic Metre | Microsecond | Weber | Gauss | Nanosecond | Erg | Square Kilometre | Megawatt | Kilocalorie | Are | Centilitre | Decilitre

[units-3 #1] Name a unit of measurement.
uncommon: Parsec | Mole | Coulomb | Stone | Kilometre | Day | Electronvolt | Radian | Tonne | Pint | League | Volt | Bit | Fortnight | Foot | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Gray | Gallon | Millennium | Lux | Roentgen | Candela | Fathom | Farad | Rankine | Megabyte | Cup | Furlong | Carat | Century | Barrel | Ton | Teaspoon | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Becquerel | Decade | Arcminute | Arcsecond | Bushel | Yard | Centimetre | Chain | Dram | Hour | Quart | Siemens | Square Metre | Degree | Kilowatt | Terabyte
rare: Hand | Grain | Steradian | Torr | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Rod | Atmosphere | Hundredweight | Microsecond | Weber | Gauss | Rem | Gill | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Megawatt | Kilocalorie | Turn | Petabyte | Are | Reaumur | Centilitre | Decilitre | Square Mile | Fluid Ounce | Square Foot

[units-3 #2] Name a unit that isn't imperial or US customary.
uncommon: Parsec | Mole | Knot | Coulomb | Kilometre | Day | Electronvolt | Radian | Tonne | Volt | Bit | Fortnight | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Gray | Millennium | Lux | Roentgen | Candela | Farad | Rankine | Megabyte | Carat | Century | Barrel | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Becquerel | Decade | Arcminute | Arcsecond | Centimetre | Hour | Siemens | Steradian | Square Metre | Degree | Kilowatt | Terabyte
rare: Torr | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Atmosphere | Microsecond | Weber | Gauss | Rem | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Megawatt | Kilocalorie | Turn | Petabyte | Are | Reaumur | Centilitre | Decilitre

[units-3 #3] Name a metric unit that isn't named after a person.
uncommon: Mole | Tonne | Bar | Lumen | Nanometre | Litre | Lux | Candela | Carat | Kilowatt-hour | Gram | Centimetre | Steradian | Square Metre | Millisecond | Cubic Metre | Kilowatt
rare: Microsecond | Nanosecond | Erg | Square Kilometre | Megawatt | Kilocalorie | Are | Centilitre | Decilitre

[units-3 #4] Name a unit of length or of mass (weight).
uncommon: Parsec | Mile | Stone | Kilometre | Tonne | League | Foot | Dalton | Angstrom | Nanometre | Fathom | Furlong | Carat | Ton | Gram
rare: Yard | Centimetre | Chain | Dram | Hand | Grain | Rod | Hundredweight | Tola

[units-3 #5] Name a unit that isn't metric.
uncommon: Parsec | Stone | Bit | Fortnight | Foot | Gigabyte | Dalton | Month | Gallon | Millennium | Roentgen | Fathom | Rankine | Megabyte | Cup | Furlong | Century | Barrel | Ton | Teaspoon | British Thermal Unit | Kilobyte | Decade | Arcminute | Arcsecond | Bushel | Yard | Chain | Dram | Hour | Quart | Hand | Degree | Terabyte
rare: Grain | Torr | Millimetre of Mercury | Hogshead | Nibble | Rod | Atmosphere | Hundredweight | Rem | Gill | Curie | Gradian | Rad | Pounds per Square Inch | Tola | Bigha | Turn | Petabyte | Reaumur | Square Mile | Fluid Ounce | Square Foot
`;
export default tiers;
