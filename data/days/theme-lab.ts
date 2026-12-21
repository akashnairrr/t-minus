import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-lab";

const themeLab = defineDay({
  slug: "theme-lab",
  theme: "In the Lab",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a famous scientist who isn't Einstein.",
      notes:
        "A scientist whose name is widely known, other than Einstein: Newton, Marie Curie, Darwin, Galileo, Stephen Hawking, Tesla, Pasteur, Rosalind Franklin, C. V. Raman.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a science lab.",
      notes:
        "Something commonly found in a science laboratory: test tubes, beakers, flasks, microscopes, Bunsen burners, goggles, lab coats, gloves, fume cupboards, scales, tripods, Petri dishes.",
    },
    {
      kind: "connection",
      text: "Name something that's magnetic.",
      notes:
        "Something that is attracted to magnets or is itself a magnet: iron, steel, nickel, cobalt, fridge magnets, a compass needle, the Earth, paperclips, nails, screws, scissors, credit card strips, magnetite.",
    },
    {
      kind: "connection",
      text: "Name something that changes when you heat it.",
      notes:
        "Something that changes noticeably when it is heated: ice melts, water boils, bread toasts, eggs set, chocolate melts, wax melts, metal glows, popcorn pops, butter melts, sugar caramelises, clay hardens, glass softens, cheese melts.",
    },
    {
      kind: "connection",
      text: "Name something that floats on water.",
      notes:
        "Something that usually floats on water: boats, wood, ducks, ice, leaves, corks, rubber ducks, oil, lily pads, balloons, beach balls, coconuts, pumice, life jackets, icebergs.",
    },
    {
      kind: "two-way",
      text: "Name something you need a microscope to see.",
      notes:
        "Something too small to see properly with the naked eye, for which people use a microscope: bacteria, cells, germs, viruses, atoms, pollen, dust mites, blood cells, plankton, DNA, amoebas, tardigrades.",
    },
    {
      kind: "two-way",
      text: "Name something that's a liquid at room temperature.",
      notes:
        "Something that is usually a liquid at ordinary room temperature: water, milk, oil, juice, honey, petrol, mercury, vinegar, ink, shampoo, blood, wine, soy sauce, nail varnish remover.",
    },
  ],
});

export default themeLab;
