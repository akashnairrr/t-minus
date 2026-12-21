import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-bugs";

const themeBugs = defineDay({
  slug: "theme-bugs",
  theme: "Creepy Crawlies",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name an insect that isn't a fly, a bee or a beetle.",
      notes:
        "An insect (six legs as an adult) that isn't any kind of fly, bee or beetle: ants, butterflies, moths, grasshoppers, wasps, crickets, termites, cockroaches. Dragonflies, butterflies and fireflies count; mosquitoes, gnats and midges are flies, and ladybirds are beetles. Spiders, scorpions, worms and other non-insects don't count.",
    },
    {
      kind: "trait",
      text: "Name a creepy crawly with more than six legs.",
      notes:
        "A small creature, often called a creepy crawly or bug, with more than six legs: spiders, centipedes, millipedes, woodlice, scorpions, ticks, mites, crabs that live on land. Insects (six legs) and legless creatures don't count.",
    },
    {
      kind: "trait",
      text: "Name a bug that people keep or farm on purpose.",
      notes:
        "An insect, spider or other small creepy crawly that people keep as a pet, farm or breed on purpose: honeybees, silkworms, stick insects, tarantulas, ladybirds for gardens, mealworms, crickets for feeding pets or food. Bugs kept only by accident don't count.",
    },
    {
      kind: "connection",
      text: "Name something an insect makes that people use.",
      notes:
        "Something insects make that people use or eat: honey, beeswax, silk, royal jelly, propolis, lacquer (shellac), carmine dye from cochineal, wax. Insects themselves don't count.",
    },
    {
      kind: "trait",
      text: "Name an insect that's usually brightly coloured.",
      notes:
        "An insect whose usual colouring is bright (red, yellow, orange, blue, green or metallic): ladybirds, many butterflies, wasps, bees, dragonflies, jewel beetles, monarchs. Insects usually dull brown, black or grey (cockroaches, flies, earwigs) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a creepy crawly that lives in water.",
      notes:
        "A small creepy crawly (insect, spider, worm or the like) that lives in water for all or part of its life: water boatmen, pond skaters, mosquito larvae, dragonfly nymphs, leeches, water spiders, diving beetles. Fish, frogs and other bigger animals don't count.",
    },
    {
      kind: "two-way",
      text: "Name a creepy crawly that can fly.",
      notes:
        "A creepy crawly (insect or similar small creature) that can fly as an adult: flies, bees, wasps, mosquitoes, moths, butterflies, ladybirds, dragonflies, flying ants, beetles that fly. Creatures that can't fly (spiders, ants without wings, woodlice, worms) don't count.",
    },
  ],
});

export default themeBugs;
