import { defineCategory } from "./build";
import tiers from "../tiers/elements";

// Tags: mt = metal, tm = transition metal, p45 / p4 = transition metal in period 4-5 / period 4,
// lt = symbol not from the English name, an = metal known in antiquity, t20 = atomic number 1-20,
// nm = nonmetal, gs = gas at room temperature, di = diatomic, ha = halogen, ng = noble gas,
// ra = no stable isotopes, tu = heavier than uranium, ac = actinide, pe = named after a person,
// pl = heavier than uranium and named after a place
const data = `
t20 nm gs di: Hydrogen
t20 nm gs ng: Helium
t20 mt: Lithium
t20 mt: Beryllium
t20: Boron
t20 nm: Carbon
t20 nm gs di: Nitrogen
t20 nm gs di: Oxygen
t20 nm gs di ha: Fluorine
t20 nm gs ng: Neon
lt t20 mt: Sodium
t20 mt: Magnesium
t20 mt: Aluminium | Aluminum
t20: Silicon
t20 nm: Phosphorus
t20 nm: Sulfur | Sulphur
t20 nm gs di ha: Chlorine
t20 nm gs ng: Argon
lt t20 mt: Potassium
t20 mt: Calcium
tm p45 p4 mt: Scandium
tm p45 p4 mt: Titanium
tm p45 p4 mt: Vanadium
tm p45 p4 mt: Chromium
tm p45 p4 mt: Manganese
lt an tm p45 p4 mt: Iron
tm p45 p4 mt: Cobalt
tm p45 p4 mt: Nickel
lt an tm p45 p4 mt: Copper
tm p45 p4 mt: Zinc
mt: Gallium
: Germanium
: Arsenic
nm: Selenium
nm di ha: Bromine
nm gs ng: Krypton
mt: Rubidium
mt: Strontium
tm p45 mt: Yttrium
tm p45 mt: Zirconium
tm p45 mt: Niobium
tm p45 mt: Molybdenum
ra tm p45 mt: Technetium
tm p45 mt: Ruthenium
tm p45 mt: Rhodium
tm p45 mt: Palladium
lt an tm p45 mt: Silver
tm p45 mt: Cadmium
mt: Indium
lt an mt: Tin
lt: Antimony
: Tellurium
nm di ha: Iodine
nm gs ng: Xenon
mt: Caesium | Cesium
mt: Barium
mt: Lanthanum
mt: Cerium
mt: Praseodymium
mt: Neodymium
ra mt: Promethium
pe mt: Samarium
mt: Europium
pe mt: Gadolinium
mt: Terbium
mt: Dysprosium
mt: Holmium
mt: Erbium
mt: Thulium
mt: Ytterbium
mt: Lutetium
tm mt: Hafnium
tm mt: Tantalum
lt tm mt: Tungsten | Wolfram
tm mt: Rhenium
tm mt: Osmium
tm mt: Iridium
tm mt: Platinum
lt an tm mt: Gold
lt an tm mt: Mercury
mt: Thallium
lt an mt: Lead
ra mt: Bismuth
ra mt: Polonium
ha ra: Astatine
nm gs ng ra: Radon
ra mt: Francium
ra mt: Radium
ra ac mt: Actinium
ra ac mt: Thorium
ra ac mt: Protactinium
ra ac mt: Uranium
ra tu ac mt: Neptunium
ra tu ac mt: Plutonium
ra tu ac pl mt: Americium
ra tu ac pe mt: Curium
ra tu ac pl mt: Berkelium
ra tu ac pl mt: Californium
ra tu ac pe mt: Einsteinium
ra tu ac pe mt: Fermium
ra tu ac pe mt: Mendelevium
ra tu ac pe mt: Nobelium
ra tu ac pe mt: Lawrencium
ra tu pe tm mt: Rutherfordium
ra tu pl tm mt: Dubnium
ra tu pe tm mt: Seaborgium
ra tu pe tm mt: Bohrium
ra tu pl tm mt: Hassium
ra tu pe tm mt: Meitnerium
ra tu pl tm mt: Darmstadtium
ra tu pe tm mt: Roentgenium
ra tu pe tm mt: Copernicium
ra tu pl mt: Nihonium
ra tu pe mt: Flerovium
ra tu pl mt: Moscovium
ra tu pl mt: Livermorium
ha ra tu pl: Tennessine
ng ra tu pe: Oganesson
`;

export const elements = defineCategory({
  slug: "elements",
  name: "Chemical Elements",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a chemical element."],
      ["mt", "Name a metal from the periodic table."],
      ["mt -ra", "Name a metal that isn't radioactive."],
      ["tm", "Name a metal from the middle block of the periodic table (like iron or gold)."],
      ["mt -tm", "Name a metal from outside the middle block of the periodic table (like sodium or lead)."],
      ["lt", "Name an element whose symbol doesn't come from its English name (like Fe for iron)."],
      ["an", "Name one of the seven metals known since ancient times."],
    ],
    [
      ["*", "Name a chemical element."],
      ["-t20", "Name an element with an atomic number above 20 (heavier than calcium)."],
      ["-ra", "Name an element that isn't radioactive."],
      ["-tm", "Name an element from outside the middle block of the periodic table."],
      ["mt -tm", "Name a metal from outside the middle block of the periodic table (like sodium or lead)."],
      ["ng", "Name a noble gas."],
      ["gs", "Name an element that is a gas at room temperature."],
    ],
    [
      ["*", "Name a chemical element."],
      ["-t20", "Name an element with an atomic number above 20 (heavier than calcium)."],
      ["ra", "Name a radioactive element (one with no stable form)."],
      ["tm", "Name a metal from the middle block of the periodic table (like iron or gold)."],
      ["-tm", "Name an element from outside the middle block of the periodic table."],
      ["tu", "Name an element heavier than uranium."],
      ["an", "Name one of the seven metals known since ancient times."],
    ],
  ],
});
