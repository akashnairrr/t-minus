import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-myths";

const themeMyths = defineDay({
  slug: "theme-myths",
  theme: "Myths and Legends",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a mythical creature.",
      notes:
        "A creature from myths, legends or folklore: dragons, unicorns, mermaids, phoenixes, griffins, centaurs, the Loch Ness Monster, yetis, vampires, werewolves, krakens, nagas, Garuda, the chupacabra, the Wolpertinger.",
    },
    {
      kind: "trait",
      text: "Name a god or goddess from a myth.",
      notes:
        "A god or goddess from any culture's myths or sacred stories: Zeus, Athena, Poseidon, Thor, Odin, Loki, Ra, Anubis, Isis, Shiva, Ganesha, Krishna, Lakshmi, Amaterasu, Quetzalcoatl, Pachamama.",
    },
    {
      kind: "connection",
      text: "Name something magic in a story that isn't a wand.",
      notes:
        "A magic object or thing from a well-known story, fairy tale or legend, other than a magic wand: a flying carpet, a magic lamp, glass slippers, the Holy Grail, Excalibur, a crystal ball, an invisibility cloak, a magic mirror, beanstalk beans, a broomstick.",
    },
    {
      kind: "trait",
      text: "Name a hero from a legend or myth.",
      notes:
        "A hero or heroine from a legend, myth, epic or folk tale anywhere in the world: Hercules, King Arthur, Robin Hood, Achilles, Odysseus, Perseus, Beowulf, Rama, Mulan, Sun Wukong, Gilgamesh, Theseus, Jason. Superheroes from comics don't count.",
    },
    {
      kind: "trait",
      text: "Name a creature from a fairy tale that isn't human.",
      notes:
        "A creature that appears in well-known fairy tales and folk tales and isn't a human being: the Big Bad Wolf, the Three Bears, a frog prince, a dragon, a goose that lays golden eggs, Puss in Boots, the Three Billy Goats Gruff, a troll, a giant, a fairy godmother.",
    },
    {
      kind: "two-way",
      text: "Name a place from a myth or legend.",
      notes:
        "A place from a myth, legend or famous story that isn't real, or a real place known for its legend: Atlantis, Camelot, Olympus, Valhalla, El Dorado, Avalon, Asgard, Shangri-La, the Underworld, Troy, Neverland, Narnia.",
    },
    {
      kind: "two-way",
      text: "Name a monster that lives in water.",
      notes:
        "A monster or mythical creature that lives in water: the Loch Ness Monster, the kraken, mermaids count, sea serpents, Leviathan, the Hydra, Charybdis, kelpies, kappas, Scylla, Jaws (a fictional shark), Godzilla.",
    },
  ],
});

export default themeMyths;
