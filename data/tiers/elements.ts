// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[elements-1 #1] Name a chemical element.
uncommon: Tennessine | Phosphorus | Plutonium | Zinc | Chromium | Boron | Magnesium | Argon | Radium | Nickel | Iridium | Selenium | Palladium | Manganese | Osmium | Neon | Bromine | Xenon | Molybdenum | Beryllium | Gallium | Polonium | Calcium | Fluorine | Caesium | Astatine | Thallium | Tantalum | Cadmium | Vanadium | Thorium | Technetium | Krypton | Francium | Yttrium | Rhodium | Rhenium | Niobium | Tellurium | Germanium | Zirconium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium
rare: Americium | Scandium | Einsteinium | Indium | Gadolinium | Ruthenium | Hafnium | Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium | Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Copernicium | Holmium | Actinium | Dysprosium | Roentgenium | Europium | Darmstadtium | Seaborgium | Lawrencium | Protactinium | Erbium | Fermium | Rutherfordium | Berkelium | Thulium | Nobelium | Terbium | Meitnerium | Hassium | Mendelevium | Dubnium | Bohrium

[elements-1 #2] Name a metal from the periodic table.
uncommon: Iridium | Palladium | Manganese | Osmium | Molybdenum | Beryllium | Gallium | Polonium | Calcium | Caesium | Thallium | Tantalum | Cadmium | Vanadium | Thorium | Technetium | Francium | Yttrium | Rhodium | Rhenium | Niobium | Zirconium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium | Americium | Scandium | Einsteinium | Indium | Gadolinium | Ruthenium | Hafnium | Promethium | Neptunium
rare: Ytterbium | Lanthanum | Cerium | Livermorium | Curium | Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Copernicium | Holmium | Actinium | Dysprosium | Roentgenium | Europium | Darmstadtium | Seaborgium | Lawrencium | Protactinium | Erbium | Fermium | Rutherfordium | Berkelium | Thulium | Nobelium | Terbium | Meitnerium | Hassium | Mendelevium | Dubnium | Bohrium

[elements-1 #3] Name a metal that has at least one stable (non-radioactive) isotope.
uncommon: Zinc | Chromium | Magnesium | Nickel | Iridium | Palladium | Manganese | Osmium | Molybdenum | Beryllium | Gallium | Calcium | Caesium | Thallium | Tantalum | Cadmium | Vanadium | Yttrium | Rhodium | Rhenium | Niobium | Zirconium | Strontium
rare: Neodymium | Rubidium | Barium | Scandium | Indium | Gadolinium | Ruthenium | Hafnium | Ytterbium | Lanthanum | Cerium | Praseodymium | Samarium | Lutetium | Holmium | Dysprosium | Europium | Erbium | Thulium | Terbium

[elements-1 #4] Name a transition metal.
uncommon: Chromium | Nickel | Iridium | Palladium | Manganese | Osmium | Molybdenum | Tantalum | Cadmium | Vanadium | Technetium | Yttrium | Rhodium | Rhenium | Niobium
rare: Zirconium | Scandium | Ruthenium | Hafnium | Copernicium | Roentgenium | Darmstadtium | Seaborgium | Rutherfordium | Meitnerium | Hassium | Dubnium | Bohrium

[elements-1 #5] Name a metal that isn't a transition metal.
uncommon: Calcium | Caesium | Thallium | Thorium | Francium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium | Americium | Einsteinium | Indium | Gadolinium | Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium
rare: Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Holmium | Actinium | Dysprosium | Europium | Lawrencium | Protactinium | Erbium | Fermium | Berkelium | Thulium | Nobelium | Terbium | Mendelevium

[elements-2 #1] Name a chemical element.
uncommon: Tennessine | Phosphorus | Plutonium | Zinc | Chromium | Boron | Magnesium | Argon | Radium | Nickel | Iridium | Selenium | Palladium | Manganese | Osmium | Neon | Bromine | Xenon | Molybdenum | Beryllium | Gallium | Polonium | Calcium | Fluorine | Caesium | Astatine | Thallium | Tantalum | Cadmium | Vanadium | Thorium | Technetium | Krypton | Francium | Yttrium | Rhodium | Rhenium | Niobium | Tellurium | Germanium | Zirconium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium
rare: Americium | Scandium | Einsteinium | Indium | Gadolinium | Ruthenium | Hafnium | Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium | Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Copernicium | Holmium | Actinium | Dysprosium | Roentgenium | Europium | Darmstadtium | Seaborgium | Lawrencium | Protactinium | Erbium | Fermium | Rutherfordium | Berkelium | Thulium | Nobelium | Terbium | Meitnerium | Hassium | Mendelevium | Dubnium | Bohrium

[elements-2 #2] Name an element with an atomic number above 20 (heavier than calcium).
uncommon: Selenium | Palladium | Manganese | Osmium | Bromine | Xenon | Molybdenum | Gallium | Polonium | Caesium | Astatine | Thallium | Tantalum | Cadmium | Vanadium | Thorium | Technetium | Krypton | Francium | Yttrium | Rhodium | Rhenium | Niobium | Tellurium | Germanium | Zirconium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium | Americium | Scandium | Einsteinium | Indium | Gadolinium | Ruthenium | Hafnium
rare: Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium | Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Copernicium | Holmium | Actinium | Dysprosium | Roentgenium | Europium | Darmstadtium | Seaborgium | Lawrencium | Protactinium | Erbium | Fermium | Rutherfordium | Berkelium | Thulium | Nobelium | Terbium | Meitnerium | Hassium | Mendelevium | Dubnium | Bohrium

[elements-2 #3] Name an element that has at least one stable (non-radioactive) isotope.
uncommon: Antimony | Potassium | Titanium | Arsenic | Chlorine | Iodine | Phosphorus | Zinc | Chromium | Boron | Magnesium | Argon | Nickel | Iridium | Selenium | Palladium | Manganese | Osmium | Neon | Bromine | Xenon | Molybdenum | Beryllium | Gallium | Calcium | Fluorine | Caesium | Thallium | Tantalum | Cadmium | Vanadium | Krypton
rare: Yttrium | Rhodium | Rhenium | Niobium | Tellurium | Germanium | Zirconium | Strontium | Neodymium | Rubidium | Barium | Scandium | Indium | Gadolinium | Ruthenium | Hafnium | Ytterbium | Lanthanum | Cerium | Praseodymium | Samarium | Lutetium | Holmium | Dysprosium | Europium | Erbium | Thulium | Terbium

[elements-2 #4] Name an element that isn't a transition metal.
uncommon: Iodine | Tennessine | Phosphorus | Plutonium | Boron | Magnesium | Argon | Radium | Selenium | Neon | Bromine | Xenon | Beryllium | Gallium | Polonium | Calcium | Fluorine | Caesium | Astatine | Thallium | Thorium | Krypton | Francium | Tellurium | Germanium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium | Americium
rare: Einsteinium | Indium | Gadolinium | Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium | Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Holmium | Actinium | Dysprosium | Europium | Lawrencium | Protactinium | Erbium | Fermium | Berkelium | Thulium | Nobelium | Terbium | Mendelevium

[elements-2 #5] Name a metal that isn't a transition metal.
uncommon: Calcium | Caesium | Thallium | Thorium | Francium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium | Americium | Einsteinium | Indium | Gadolinium | Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium
rare: Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Holmium | Actinium | Dysprosium | Europium | Lawrencium | Protactinium | Erbium | Fermium | Berkelium | Thulium | Nobelium | Terbium | Mendelevium

[elements-3 #1] Name a chemical element.
uncommon: Tennessine | Phosphorus | Plutonium | Zinc | Chromium | Boron | Magnesium | Argon | Radium | Nickel | Iridium | Selenium | Palladium | Manganese | Osmium | Neon | Bromine | Xenon | Molybdenum | Beryllium | Gallium | Polonium | Calcium | Fluorine | Caesium | Astatine | Thallium | Tantalum | Cadmium | Vanadium | Thorium | Technetium | Krypton | Francium | Yttrium | Rhodium | Rhenium | Niobium | Tellurium | Germanium | Zirconium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium
rare: Americium | Scandium | Einsteinium | Indium | Gadolinium | Ruthenium | Hafnium | Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium | Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Copernicium | Holmium | Actinium | Dysprosium | Roentgenium | Europium | Darmstadtium | Seaborgium | Lawrencium | Protactinium | Erbium | Fermium | Rutherfordium | Berkelium | Thulium | Nobelium | Terbium | Meitnerium | Hassium | Mendelevium | Dubnium | Bohrium

[elements-3 #2] Name an element with an atomic number above 20 (heavier than calcium).
uncommon: Selenium | Palladium | Manganese | Osmium | Bromine | Xenon | Molybdenum | Gallium | Polonium | Caesium | Astatine | Thallium | Tantalum | Cadmium | Vanadium | Thorium | Technetium | Krypton | Francium | Yttrium | Rhodium | Rhenium | Niobium | Tellurium | Germanium | Zirconium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium | Americium | Scandium | Einsteinium | Indium | Gadolinium | Ruthenium | Hafnium
rare: Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium | Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Copernicium | Holmium | Actinium | Dysprosium | Roentgenium | Europium | Darmstadtium | Seaborgium | Lawrencium | Protactinium | Erbium | Fermium | Rutherfordium | Berkelium | Thulium | Nobelium | Terbium | Meitnerium | Hassium | Mendelevium | Dubnium | Bohrium

[elements-3 #3] Name an element with no stable isotopes (it's always radioactive).
uncommon: Technetium | Francium | Californium | Moscovium | Americium | Einsteinium | Promethium | Neptunium | Livermorium | Curium | Nihonium | Flerovium | Copernicium | Actinium | Roentgenium
rare: Darmstadtium | Seaborgium | Lawrencium | Protactinium | Fermium | Rutherfordium | Berkelium | Nobelium | Meitnerium | Hassium | Mendelevium | Dubnium | Bohrium

[elements-3 #4] Name a transition metal.
uncommon: Chromium | Nickel | Iridium | Palladium | Manganese | Osmium | Molybdenum | Tantalum | Cadmium | Vanadium | Technetium | Yttrium | Rhodium | Rhenium | Niobium
rare: Zirconium | Scandium | Ruthenium | Hafnium | Copernicium | Roentgenium | Darmstadtium | Seaborgium | Rutherfordium | Meitnerium | Hassium | Dubnium | Bohrium

[elements-3 #5] Name an element that isn't a transition metal.
uncommon: Iodine | Tennessine | Phosphorus | Plutonium | Boron | Magnesium | Argon | Radium | Selenium | Neon | Bromine | Xenon | Beryllium | Gallium | Polonium | Calcium | Fluorine | Caesium | Astatine | Thallium | Thorium | Krypton | Francium | Tellurium | Germanium | Californium | Moscovium | Strontium | Neodymium | Rubidium | Barium | Americium
rare: Einsteinium | Indium | Gadolinium | Promethium | Neptunium | Ytterbium | Lanthanum | Cerium | Livermorium | Curium | Nihonium | Praseodymium | Samarium | Lutetium | Flerovium | Holmium | Actinium | Dysprosium | Europium | Lawrencium | Protactinium | Erbium | Fermium | Berkelium | Thulium | Nobelium | Terbium | Mendelevium
`;
export default tiers;
