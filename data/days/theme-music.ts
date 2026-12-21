import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-music";

const themeMusic = defineDay({
  slug: "theme-music",
  theme: "Music Room",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a musical instrument you don't blow into or hit.",
      notes:
        "A musical instrument played without blowing into it or hitting it: strings plucked or bowed (guitar, violin, harp, cello), keyboards played by pressing keys (piano counts), accordions. Wind instruments (harmonicas included), drums and other percussion that is struck don't count.",
    },
    {
      kind: "connection",
      text: "Name something you might hear in an orchestra that isn't an instrument.",
      notes:
        "Something heard during an orchestral concert that isn't a musical instrument: applause, the conductor tapping, tuning up, a cough, a singer's voice, a choir, a page turning, silence, a phone ringing. Instruments of any kind don't count.",
    },
    {
      kind: "trait",
      text: "Name a type of music that isn't pop or rock.",
      notes:
        "A style or genre of music other than pop and rock (and their sub-styles named as pop or rock, like K-pop or punk rock): jazz, classical, hip hop, reggae, country, blues, techno, opera, folk, heavy metal, salsa.",
    },
    {
      kind: "connection",
      text: "Name something a singer uses that isn't a microphone.",
      notes:
        "Something singers commonly use when singing or performing, other than a microphone or mic stand: lyrics, an earpiece, a music stand, sheet music, a voice coach, a piano, a stage, lemon and honey for the throat, autotune. Microphones of any kind don't count.",
    },
    {
      kind: "trait",
      text: "Name a famous composer who isn't Mozart or Beethoven.",
      notes:
        "A famous composer of music of any kind and from any country, other than Mozart and Beethoven: Bach, Chopin, Tchaikovsky, Vivaldi, Handel, Debussy, John Williams, Hans Zimmer, A. R. Rahman, Ennio Morricone.",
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
