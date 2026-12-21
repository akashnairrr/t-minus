import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-lab";

const themeLab = defineDay({
  slug: "theme-lab",
  theme: "In the Lab",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a famous scientist who isn't Einstein or Newton.",
      notes:
        "A famous scientist from any country or time, other than Albert Einstein and Isaac Newton: Marie Curie, Charles Darwin, Galileo, Stephen Hawking, Nikola Tesla, Ada Lovelace, C. V. Raman, Rosalind Franklin, Thomas Edison, Louis Pasteur.",
    },
    {
      kind: "connection",
      text: "Name something in a science lab that isn't glass.",
      notes:
        "Something commonly found in a science laboratory that isn't made of glass (test tubes, beakers, flasks and other glassware don't count): a microscope, a Bunsen burner, goggles, a lab coat, gloves, a fume cupboard, scales, a tripod, tongs, a fire extinguisher, a centrifuge.",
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
