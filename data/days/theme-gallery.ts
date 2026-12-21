import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-gallery";

const themeGallery = defineDay({
  slug: "theme-gallery",
  theme: "At the Gallery",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a famous painter.",
      notes:
        "A painter whose name is widely known: Picasso, Van Gogh, Da Vinci, Monet, Michelangelo, Rembrandt, Frida Kahlo, Dali, Warhol, Raja Ravi Varma.",
    },
    {
      kind: "connection",
      text: "Name something an artist uses.",
      notes:
        "Something artists commonly use: brushes, paint, pencils, canvas, an easel, a palette, charcoal, clay, a sketchbook, pastels, chalk, a rubber, ink.",
    },
    {
      kind: "trait",
      text: "Name a famous artwork.",
      notes:
        "A painting, sculpture or other artwork known around the world: the Mona Lisa, The Starry Night, The Scream, The Last Supper, David, The Thinker, Girl with a Pearl Earring.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a gallery that isn't a painting.",
      notes:
        "Something commonly found in an art gallery or museum that isn't a painting: sculptures, statues, photographs, frames, benches, guards, a gift shop, a café, labels, visitors, installations, ropes, audio guides, maps.",
    },
    {
      kind: "connection",
      text: "Name something people often doodle.",
      notes:
        "Something people commonly doodle on paper: circles, stars, hearts, spirals, zigzags, squiggles, smiley faces, flowers, houses, stick figures, clouds, their signature.",
    },
    {
      kind: "two-way",
      text: "Name something people paint.",
      notes:
        "Something people commonly paint: canvases, walls, fences, nails, faces, houses, cars, pottery, model figures, doors, Easter eggs, boats.",
    },
    {
      kind: "two-way",
      text: "Name something that's black and white.",
      notes:
        "Something that is usually black and white: zebras, pandas, penguins, chessboards, piano keys, newspapers, old films, dalmatians, magpies, skunks, footballs (classic), barcodes, orcas, dominoes.",
    },
  ],
});

export default themeGallery;
