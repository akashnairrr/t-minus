import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-prehistoric";

const themePrehistoric = defineDay({
  slug: "theme-prehistoric",
  theme: "Prehistoric",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a dinosaur that ate plants.",
      notes:
        "A dinosaur known to have eaten plants: Triceratops, Stegosaurus, Brachiosaurus, Diplodocus, Iguanodon, Ankylosaurus, Parasaurolophus. Meat-eating dinosaurs (T. rex, Velociraptor) don't count, and neither do prehistoric animals that weren't dinosaurs (mammoths, pterosaurs).",
    },
    {
      kind: "trait",
      text: "Name an animal with scales.",
      notes:
        "An animal whose body is usually covered in scales: fish of most kinds, snakes, lizards, crocodiles, alligators, tortoises, pangolins, armadillos (bony scales), butterflies and moths (scaly wings).",
    },
    {
      kind: "trait",
      text: "Name a prehistoric animal that wasn't a dinosaur.",
      notes:
        "An extinct prehistoric animal that wasn't a dinosaur: woolly mammoths, sabre-toothed cats, pterodactyls, plesiosaurs, megalodons, trilobites, giant sloths. Animals that died out in recent centuries (dodos) don't count. Dinosaurs of any kind don't count, and neither do animals alive today.",
    },
    {
      kind: "connection",
      text: "Name something you'd see in a natural history museum.",
      notes:
        "Something commonly displayed in a natural history museum: skeletons, dinosaur bones, fossils, stuffed animals, minerals, gems, meteorites, insects in cases, models, amber, eggs.",
    },
    {
      kind: "trait",
      text: "Name an animal with horns, tusks or spikes alive today.",
      notes:
        "A kind of animal alive today that usually has horns, tusks, antlers or spikes on its body: rhinos, elephants, deer, goats, porcupines, hedgehogs, walruses, narwhals, cows, thorny devils. Extinct animals don't count, and neither do animals without any of these.",
    },
    {
      kind: "two-way",
      text: "Name something made of stone.",
      notes:
        "Something usually made of stone: statues, walls, castles, gravestones, Stonehenge, worktops, bridges, pyramids, paths, fireplaces, millstones, sculptures.",
    },
    {
      kind: "two-way",
      text: "Name an animal that lays eggs.",
      notes:
        "An animal that lays eggs: birds of every kind, snakes, turtles, crocodiles, frogs, fish, insects, platypuses, echidnas, spiders, octopuses.",
    },
  ],
});

export default themePrehistoric;
