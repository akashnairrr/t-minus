import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-wild";

const themeWild = defineDay({
  slug: "theme-wild",
  theme: "Wild Things",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a striped animal that isn't a zebra or a tiger.",
      notes:
        "An animal whose usual coat, skin, scales or shell has stripes, other than a zebra or a tiger (any kind of tiger or zebra is turned down): bees, skunks, raccoons' tails, okapis, chipmunks, tabby cats, clownfish, badgers. Spotted or plain animals don't count.",
    },
    {
      kind: "connection",
      text: "Name something with a shell that isn't an animal.",
      notes:
        "Something that is not an animal but has a shell: eggs, nuts, tacos, pastry cases, bullets, artillery shells, computer shells, a building's shell. Animals of any kind (snails, crabs, turtles) don't count.",
    },
    {
      kind: "trait",
      text: "Name an insect that makes a sound you can hear.",
      notes:
        "An insect whose sound people can actually hear: crickets, cicadas, bees, mosquitoes, flies, grasshoppers, beetles that hiss or click. Insects that make no sound people notice (ants, butterflies, ladybirds) don't count, and spiders aren't insects.",
    },
    {
      kind: "connection",
      text: "Name something that stings but isn't an insect.",
      notes:
        "Something that can sting and isn't an insect: jellyfish, scorpions, stingrays, nettles, sea anemones, lionfish, stonefish. Caterpillars are insects, and figurative stings (antiseptic on a cut) don't count. Bees, wasps, hornets, ants and other insects don't count.",
    },
    {
      kind: "trait",
      text: "Name an animal that climbs trees but isn't a monkey or an ape.",
      notes:
        "An animal that climbs trees often or when it needs to, other than monkeys and apes (any monkey or ape is turned down): squirrels, koalas, sloths, leopards, bears, snakes, geckos, possums, tree frogs, goats in argan trees, woodpeckers clambering up trunks. Birds that only fly into trees don't count.",
    },
    {
      kind: "two-way",
      text: "Name a furry animal that spends a lot of time in water.",
      notes:
        "A furry or hairy animal that spends much of its life in or around water: otters, beavers, polar bears, seals, sea lions, water voles, platypuses, capybaras, minks. Animals without fur (fish, frogs, turtles, whales, ducks) don't count.",
    },
    {
      kind: "two-way",
      text: "Name an animal with fins that isn't a fish.",
      notes:
        "An animal that has fins or flippers and is not a fish: whales, dolphins, porpoises, seals, sea lions, walruses, sea turtles, penguins, manatees. Fish of any kind, sharks and rays included, don't count.",
    },
  ],
});

export default themeWild;
