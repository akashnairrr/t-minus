import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-music";

const themeMusic = defineDay({
  slug: "theme-music",
  theme: "Music Room",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a musical instrument you don't blow into.",
      notes:
        "A musical instrument you don't play by blowing: strings (guitar, violin, harp), keyboards (piano, organ), drums and other percussion, and squeezeboxes like the accordion. Wind and brass instruments don't count.",
    },
    {
      kind: "connection",
      text: "Name something you might hear in an orchestra that isn't an instrument.",
      notes:
        "Something heard during an orchestral concert that isn't a musical instrument: applause, the conductor tapping, tuning up, a cough, a singer's voice, a choir, a page turning, silence, a phone ringing. Instruments of any kind don't count.",
    },
    {
      kind: "trait",
      text: "Name a type of music.",
      notes:
        "A genre or style of music: pop, rock, jazz, classical, hip hop, country, reggae, blues, metal, folk, opera, K-pop, Bollywood, disco, punk, techno.",
    },
    {
      kind: "connection",
      text: "Name something a singer uses.",
      notes:
        "Something singers commonly use when singing or performing: a microphone, lyrics, an earpiece, a music stand, sheet music, a piano, a stage, lemon and honey for the throat, autotune, a backing track.",
    },
    {
      kind: "trait",
      text: "Name a famous composer.",
      notes:
        "A composer of classical music or film music who is widely known: Mozart, Beethoven, Bach, Chopin, Tchaikovsky, Vivaldi, Handel, Debussy, John Williams, Hans Zimmer.",
    },
    {
      kind: "two-way",
      text: "Name a musical instrument that's made of wood.",
      notes:
        "A musical instrument usually made mostly of wood: violins, guitars, pianos (the case), clarinets, recorders, xylophones, cellos, oboes, drums with wooden shells, didgeridoos. Instruments usually made of metal or plastic (trumpets, flutes in modern form, saxophones, triangles) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a musical instrument that's smaller than a violin.",
      notes:
        "A musical instrument usually smaller than a violin: recorders, harmonicas, triangles, tambourines, ukuleles, piccolos, kazoos, castanets, ocarinas, maracas. Instruments the size of a violin or bigger don't count.",
    },
  ],
});

export default themeMusic;
