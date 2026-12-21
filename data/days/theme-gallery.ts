import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-gallery";

const themeGallery = defineDay({
  slug: "theme-gallery",
  theme: "At the Gallery",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a famous painter who isn't Picasso or Van Gogh.",
      notes:
        "A famous painter from any country or time, other than Pablo Picasso and Vincent van Gogh: Leonardo da Vinci, Monet, Rembrandt, Frida Kahlo, Michelangelo, Dali, Warhol, Raja Ravi Varma, Hokusai, Turner, Klimt, Matisse.",
    },
    {
      kind: "connection",
      text: "Name something an artist uses that isn't a brush or paint.",
      notes:
        "Something artists commonly use other than paintbrushes and paint of any kind (oils, watercolours, acrylics and the like don't count): pencils, canvas, an easel, a palette, charcoal, clay, a sketchbook, pastels, chalk, a rubber, ink, a knife.",
    },
    {
      kind: "trait",
      text: "Name a famous artwork that isn't the Mona Lisa.",
      notes:
        "A famous painting, sculpture or other artwork, other than the Mona Lisa: The Starry Night, The Scream, The Last Supper, David, The Thinker, Sunflowers, The Birth of Venus, Guernica, Girl with a Pearl Earring, The Great Wave.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a gallery that isn't a painting.",
      notes:
        "Something commonly found in an art gallery or museum that isn't a painting: sculptures, statues, photographs, frames, benches, guards, a gift shop, a café, labels, visitors, installations, ropes, audio guides, maps.",
    },
    {
      kind: "connection",
      text: "Name something you can draw without lifting your pencil.",
      notes:
        "A shape or picture people commonly draw in one line without lifting the pencil: a circle, a square, a star, a heart, a spiral, a zigzag, a triangle, a wave, an infinity sign, a figure of eight, a squiggle, a signature.",
    },
    {
      kind: "two-way",
      text: "Name something people paint that isn't a canvas or a wall.",
      notes:
        "Something people commonly paint, as art or decoration, other than canvases and walls: nails, faces, fences, doors, eggs, pottery, cars, ceilings, models, furniture, rocks, houses' window frames, toy soldiers. Canvases and walls don't count.",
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
