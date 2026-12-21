import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-wild";

const themeWild = defineDay({
  slug: "theme-wild",
  theme: "Wild Things",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name an animal with stripes.",
      notes:
        "An animal whose usual coat, skin, scales or shell has stripes: zebras, tigers, bees, skunks, raccoons' tails, okapis, chipmunks, tabby cats, clownfish, badgers, wasps.",
    },
    {
      kind: "trait",
      text: "Name an animal with a shell.",
      notes:
        "An animal that has a shell: snails, tortoises, turtles, crabs, lobsters, oysters, mussels, clams, hermit crabs, armadillos (armour), scallops, prawns, limpets, barnacles.",
    },
    {
      kind: "trait",
      text: "Name an insect that makes a sound you can hear.",
      notes:
        "An insect whose sound people can actually hear: crickets, cicadas, bees, mosquitoes, flies, grasshoppers, beetles that hiss or click. Insects that make no sound people notice (ants, butterflies, ladybirds) don't count, and spiders aren't insects.",
    },
    {
      kind: "trait",
      text: "Name an animal that can sting.",
      notes:
        "An animal that can sting: bees, wasps, hornets, scorpions, jellyfish, stingrays, fire ants, sea anemones, lionfish, stonefish, box jellyfish.",
    },
    {
      kind: "trait",
      text: "Name an animal that climbs trees.",
      notes:
        "An animal that climbs trees often or when it needs to: monkeys, apes, squirrels, koalas, sloths, leopards, cats, bears, snakes, geckos, possums, tree frogs, woodpeckers on trunks.",
    },
    {
      kind: "two-way",
      text: "Name a furry animal that spends a lot of time in water.",
      notes:
        "A furry or hairy animal that spends much of its life in or around water: otters, beavers, polar bears, seals, sea lions, water voles, platypuses, capybaras, minks. Animals without fur (fish, frogs, turtles, whales, ducks) don't count.",
    },
    {
      kind: "two-way",
      text: "Name an animal with fins.",
      notes:
        "An animal with fins or flippers: every kind of fish (sharks and rays included), whales, dolphins, porpoises, seals, sea lions, walruses, sea turtles, penguins, manatees.",
    },
  ],
});

export default themeWild;
