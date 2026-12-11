// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[units-1 #1] Name a unit of measurement.
uncommon: Hectare | Are | Knot | Mile | Coulomb | Tablespoon | Stone | Kilometre | Day | Electronvolt | Radian | Tonne | Pint | League | Volt | Bit | Fortnight | Foot | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Gray | Gallon | Millennium | Lux | Roentgen | Candela | Fathom | Farad | Rankine | Megabyte | Cup | Furlong | Carat | Century | Barrel | Ton | Teaspoon | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Becquerel | Decade
rare: Arcminute | Arcsecond | Bushel | Yard | Centimetre | Chain | Dram | Hour | Quart | Siemens | Hand | Grain | Steradian | Torr | Square Metre | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Rod | Atmosphere | Hundredweight | Microsecond | Weber | Gauss | Rem | Minute | Gill | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Degree | Pound | Turn | Reaumur | Second | Square Mile | Ounce | Fluid Ounce | Square Foot

[units-1 #2] Name a metric unit (SI units count).
uncommon: Ohm | Kilogram | Milligram | Micrometre | Ampere | Hectare | Are | Coulomb | Kilometre | Electronvolt | Radian | Tonne | Volt | Bar | Lumen | Sievert | Tesla | Angstrom | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Gray
rare: Lux | Candela | Farad | Carat | Kilowatt-hour | Gram | Becquerel | Centimetre | Siemens | Steradian | Square Metre | Millisecond | Henry | Cubic Metre | Microsecond | Weber | Gauss | Nanosecond | Erg | Square Kilometre | Second

[units-1 #3] Name a unit of length or of mass (weight).
uncommon: Inch | Mile | Stone | Kilometre | Tonne | League | Foot | Dalton | Angstrom | Nanometre | Fathom | Furlong | Carat | Ton
rare: Gram | Yard | Centimetre | Chain | Dram | Hand | Grain | Rod | Hundredweight | Tola | Pound | Ounce

[units-1 #4] Name a unit that isn't imperial or US customary.
uncommon: Byte | Terabyte | Petabyte | Micrometre | Ampere | Hectare | Are | Knot | Coulomb | Kilometre | Day | Electronvolt | Radian | Tonne | Volt | Bit | Fortnight | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Gray | Millennium | Lux | Roentgen | Candela | Farad | Rankine | Megabyte | Carat | Century | Barrel | Kilowatt-hour | Gram
rare: British Thermal Unit | Kilobyte | Becquerel | Decade | Arcminute | Arcsecond | Centimetre | Hour | Siemens | Steradian | Torr | Square Metre | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Atmosphere | Microsecond | Weber | Gauss | Rem | Minute | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Degree | Turn | Reaumur | Second

[units-1 #5] Name a metric unit that isn't named after a person.
uncommon: Hectare | Are | Kilometre | Electronvolt | Radian | Tonne | Bar | Lumen | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Lux | Candela
rare: Carat | Kilowatt-hour | Gram | Centimetre | Steradian | Square Metre | Millisecond | Cubic Metre | Microsecond | Nanosecond | Erg | Square Kilometre | Second

[units-2 #1] Name a unit of measurement.
uncommon: Hectare | Are | Knot | Mile | Coulomb | Tablespoon | Stone | Kilometre | Day | Electronvolt | Radian | Tonne | Pint | League | Volt | Bit | Fortnight | Foot | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Gray | Gallon | Millennium | Lux | Roentgen | Candela | Fathom | Farad | Rankine | Megabyte | Cup | Furlong | Carat | Century | Barrel | Ton | Teaspoon | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Becquerel | Decade
rare: Arcminute | Arcsecond | Bushel | Yard | Centimetre | Chain | Dram | Hour | Quart | Siemens | Hand | Grain | Steradian | Torr | Square Metre | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Rod | Atmosphere | Hundredweight | Microsecond | Weber | Gauss | Rem | Minute | Gill | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Degree | Pound | Turn | Reaumur | Second | Square Mile | Ounce | Fluid Ounce | Square Foot

[units-2 #2] Name a unit that isn't metric.
uncommon: Pint | League | Bit | Fortnight | Foot | Gigabyte | Dalton | Month | Gallon | Millennium | Roentgen | Fathom | Rankine | Megabyte | Cup | Furlong | Century | Barrel | Ton | Teaspoon | British Thermal Unit | Kilobyte | Decade | Arcminute | Arcsecond | Bushel | Yard | Chain | Dram | Hour
rare: Quart | Hand | Grain | Torr | Millimetre of Mercury | Hogshead | Nibble | Rod | Atmosphere | Hundredweight | Rem | Minute | Gill | Curie | Gradian | Rad | Pounds per Square Inch | Tola | Bigha | Degree | Pound | Turn | Reaumur | Square Mile | Ounce | Fluid Ounce | Square Foot

[units-2 #3] Name a unit of volume or of time.
uncommon: Millilitre | Centilitre | Decilitre | Gallon | Millennium | Cup | Century | Barrel | Teaspoon | Decade | Bushel | Hour
rare: Quart | Millisecond | Hogshead | Cubic Metre | Microsecond | Minute | Gill | Nanosecond | Second | Fluid Ounce

[units-2 #4] Name a unit that isn't named after a person.
uncommon: Tablespoon | Stone | Kilometre | Day | Electronvolt | Radian | Tonne | Pint | League | Bit | Fortnight | Foot | Gigabyte | Bar | Lumen | Month | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Gallon | Millennium | Lux | Candela | Fathom | Megabyte | Cup | Furlong | Carat | Century | Barrel | Ton | Teaspoon | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Decade | Arcminute | Arcsecond | Bushel | Yard
rare: Centimetre | Chain | Dram | Hour | Quart | Hand | Grain | Steradian | Square Metre | Millisecond | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Rod | Atmosphere | Hundredweight | Microsecond | Rem | Minute | Gill | Nanosecond | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Degree | Pound | Turn | Second | Square Mile | Ounce | Fluid Ounce | Square Foot

[units-2 #5] Name a metric unit (SI units count).
uncommon: Ohm | Kilogram | Milligram | Micrometre | Ampere | Hectare | Are | Coulomb | Kilometre | Electronvolt | Radian | Tonne | Volt | Bar | Lumen | Sievert | Tesla | Angstrom | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Gray
rare: Lux | Candela | Farad | Carat | Kilowatt-hour | Gram | Becquerel | Centimetre | Siemens | Steradian | Square Metre | Millisecond | Henry | Cubic Metre | Microsecond | Weber | Gauss | Nanosecond | Erg | Square Kilometre | Second

[units-3 #1] Name a unit of measurement.
uncommon: Hectare | Are | Knot | Mile | Coulomb | Tablespoon | Stone | Kilometre | Day | Electronvolt | Radian | Tonne | Pint | League | Volt | Bit | Fortnight | Foot | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Gray | Gallon | Millennium | Lux | Roentgen | Candela | Fathom | Farad | Rankine | Megabyte | Cup | Furlong | Carat | Century | Barrel | Ton | Teaspoon | Kilowatt-hour | Gram | British Thermal Unit | Kilobyte | Becquerel | Decade
rare: Arcminute | Arcsecond | Bushel | Yard | Centimetre | Chain | Dram | Hour | Quart | Siemens | Hand | Grain | Steradian | Torr | Square Metre | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Rod | Atmosphere | Hundredweight | Microsecond | Weber | Gauss | Rem | Minute | Gill | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Degree | Pound | Turn | Reaumur | Second | Square Mile | Ounce | Fluid Ounce | Square Foot

[units-3 #2] Name a unit that isn't imperial or US customary.
uncommon: Byte | Terabyte | Petabyte | Micrometre | Ampere | Hectare | Are | Knot | Coulomb | Kilometre | Day | Electronvolt | Radian | Tonne | Volt | Bit | Fortnight | Gigabyte | Bar | Lumen | Dalton | Sievert | Month | Tesla | Angstrom | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Gray | Millennium | Lux | Roentgen | Candela | Farad | Rankine | Megabyte | Carat | Century | Barrel | Kilowatt-hour | Gram
rare: British Thermal Unit | Kilobyte | Becquerel | Decade | Arcminute | Arcsecond | Centimetre | Hour | Siemens | Steradian | Torr | Square Metre | Millisecond | Henry | Millimetre of Mercury | Hogshead | Cubic Metre | Nibble | Atmosphere | Microsecond | Weber | Gauss | Rem | Minute | Nanosecond | Curie | Gradian | Erg | Square Kilometre | Rad | Pounds per Square Inch | Tola | Bigha | Degree | Turn | Reaumur | Second

[units-3 #3] Name a metric unit that isn't named after a person.
uncommon: Hectare | Are | Kilometre | Electronvolt | Radian | Tonne | Bar | Lumen | Nanometre | Litre | Millilitre | Centilitre | Decilitre | Lux | Candela
rare: Carat | Kilowatt-hour | Gram | Centimetre | Steradian | Square Metre | Millisecond | Cubic Metre | Microsecond | Nanosecond | Erg | Square Kilometre | Second

[units-3 #4] Name a unit of length or of mass (weight).
uncommon: Inch | Mile | Stone | Kilometre | Tonne | League | Foot | Dalton | Angstrom | Nanometre | Fathom | Furlong | Carat | Ton
rare: Gram | Yard | Centimetre | Chain | Dram | Hand | Grain | Rod | Hundredweight | Tola | Pound | Ounce

[units-3 #5] Name a unit that isn't metric.
uncommon: Pint | League | Bit | Fortnight | Foot | Gigabyte | Dalton | Month | Gallon | Millennium | Roentgen | Fathom | Rankine | Megabyte | Cup | Furlong | Century | Barrel | Ton | Teaspoon | British Thermal Unit | Kilobyte | Decade | Arcminute | Arcsecond | Bushel | Yard | Chain | Dram | Hour
rare: Quart | Hand | Grain | Torr | Millimetre of Mercury | Hogshead | Nibble | Rod | Atmosphere | Hundredweight | Rem | Minute | Gill | Curie | Gradian | Rad | Pounds per Square Inch | Tola | Bigha | Degree | Pound | Turn | Reaumur | Square Mile | Ounce | Fluid Ounce | Square Foot
`;
export default tiers;
