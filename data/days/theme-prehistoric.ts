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
      text: "Name an animal with scales that isn't a fish.",
      notes:
        "An animal whose body is usually covered in scales and isn't a fish: snakes, lizards, crocodiles, alligators, tortoises, pangolins, armadillos (bony scales), butterflies and moths (scaly wings). Birds don't count. Fish of every kind don't count.",
    },
    {
      kind: "trait",
      text: "Name a prehistoric animal that wasn't a dinosaur.",
      notes:
        "An extinct prehistoric animal that wasn't a dinosaur: woolly mammoths, sabre-toothed cats, pterodactyls, plesiosaurs, megalodons, trilobites, giant sloths. Animals that died out in recent centuries (dodos) don't count. Dinosaurs of any kind don't count, and neither do animals alive today.",
    },
    {
      kind: "connection",
      text: "Name something you'd find in a museum of natural history that isn't a skeleton.",
      notes:
        "Something commonly displayed in a natural history museum that isn't a skeleton or a set of bones: fossils, stuffed animals, minerals, gems, meteorites, insects pinned in cases, models, amber. Skeletons and bones don't count.",
    },
    {
      kind: "trait",
      text: "Name an animal with horns, tusks or spikes alive today.",
      notes:
        "A kind of animal alive today that usually has horns, tusks, antlers or spikes on its body: rhinos, elephants, deer, goats, porcupines, hedgehogs, walruses, narwhals, cows, thorny devils. Extinct animals don't count, and neither do animals without any of these.",
    },
    {
      kind: "two-way",
      text: "Name something that's turned to stone or is made of stone that isn't a building.",
      notes:
        "Something made of stone, or that has turned to stone, that isn't a building: statues, fossils, petrified wood, gravestones, Stonehenge's stones, kitchen worktops, the people Medusa turned to stone. Houses, castles, churches and other buildings don't count.",
    },
    {
      kind: "two-way",
      text: "Name an animal that lays eggs and isn't a bird.",
      notes:
        "An animal alive today that lays eggs and isn't a bird: snakes, turtles, crocodiles, frogs, fish, insects, platypuses, echidnas, spiders, octopuses. Birds don't count, and neither do animals that give birth to live young.",
    },
  ],
});

export default themePrehistoric;
