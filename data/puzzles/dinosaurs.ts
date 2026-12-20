import { defineCategory } from "./build";
import tiers from "../tiers/dinosaurs";

// Tags: dn = dinosaur (birds aside), th = theropod, rp = raptor (dromaeosaur or troodontid),
// sp = sauropod, or = ornithischian, cs = ceratopsian, ak = ankylosaur, sg = stegosaur,
// hd = hadrosaur (duck-billed), pc = pachycephalosaur, pt = pterosaur, mr = marine reptile,
// pm = prehistoric mammal, ia = Ice Age mammal, sea = lived in the sea. Names without a tag are other extinct animals.
const data = `
# Theropods
dn th: Tyrannosaurus | Tyrannosaurus Rex | T. rex | T-Rex
dn th: Allosaurus
dn th: Spinosaurus
dn th: Giganotosaurus
dn th: Carnotaurus
dn th: Dilophosaurus
dn th: Baryonyx
dn th: Compsognathus
dn th: Oviraptor
dn th: Gallimimus
dn th: Therizinosaurus
dn th: Ceratosaurus
dn th: Coelophysis
dn th: Albertosaurus
dn th: Tarbosaurus
dn th: Megalosaurus
dn th: Carcharodontosaurus
dn th: Suchomimus
dn th: Yutyrannus
dn th: Guanlong
dn th: Ornithomimus
dn th: Struthiomimus
dn th: Irritator
dn th: Torvosaurus
dn th: Majungasaurus
dn th: Daspletosaurus
dn th rp: Velociraptor
dn th rp: Deinonychus
dn th rp: Utahraptor
dn th rp: Microraptor
dn th rp: Troodon
dn th rp: Dromaeosaurus
dn th rp: Austroraptor
dn th rp: Sinornithosaurus
dn th rp: Bambiraptor
dn th rp: Pyroraptor
dn th: Archaeopteryx
# Sauropods
dn sp: Brachiosaurus
dn sp: Diplodocus
dn sp: Apatosaurus
dn sp: Brontosaurus
dn sp: Argentinosaurus
dn sp: Titanosaurus
dn sp: Camarasaurus
dn sp: Mamenchisaurus
dn sp: Dreadnoughtus
dn sp: Patagotitan
dn sp: Supersaurus
dn sp: Sauroposeidon
dn sp: Amargasaurus
dn sp: Giraffatitan
dn sp: Nigersaurus
dn sp: Saltasaurus
dn: Plateosaurus
# Ornithischians
dn or cs: Triceratops
dn or cs: Styracosaurus
dn or cs: Protoceratops
dn or cs: Pachyrhinosaurus
dn or cs: Centrosaurus
dn or cs: Chasmosaurus
dn or cs: Torosaurus
dn or cs: Psittacosaurus
dn or cs: Einiosaurus
dn or cs: Kosmoceratops
dn or cs: Sinoceratops
dn or ak: Ankylosaurus
dn or ak: Euoplocephalus
dn or ak: Nodosaurus
dn or ak: Edmontonia
dn or ak: Borealopelta
dn or ak: Minmi
dn or ak: Sauropelta
dn or ak: Scelidosaurus
dn or sg: Stegosaurus
dn or sg: Kentrosaurus
dn or sg: Tuojiangosaurus
dn or sg: Huayangosaurus
dn or sg: Miragaia
dn or sg: Dacentrurus
dn or sg: Hesperosaurus
dn or sg: Gigantspinosaurus
dn or hd: Parasaurolophus
dn or hd: Edmontosaurus
dn or hd: Maiasaura
dn or hd: Corythosaurus
dn or hd: Lambeosaurus
dn or hd: Hadrosaurus
dn or hd: Saurolophus
dn or hd: Shantungosaurus
dn or hd: Brachylophosaurus
dn or hd: Gryposaurus
dn or hd: Olorotitan
dn or pc: Pachycephalosaurus
dn or pc: Stygimoloch
dn or pc: Dracorex
dn or pc: Stegoceras
dn or pc: Homalocephale
dn or pc: Prenocephale
dn or: Iguanodon
dn or: Heterodontosaurus
dn or: Leaellynasaura
dn or: Ouranosaurus
dn or: Tenontosaurus
dn or: Hypsilophodon
dn or: Muttaburrasaurus
# Not dinosaurs: flying and marine reptiles
pt: Pterodactyl | Pterodactylus
pt: Pteranodon
pt: Quetzalcoatlus
pt: Rhamphorhynchus
pt: Dimorphodon
pt: Hatzegopteryx
pt: Tupandactylus
pt: Pterosaur
mr sea: Plesiosaurus | Plesiosaur
mr sea: Mosasaurus | Mosasaur
mr sea: Ichthyosaurus | Ichthyosaur
mr sea: Elasmosaurus
mr sea: Liopleurodon
mr sea: Kronosaurus
mr sea: Shonisaurus
mr sea: Nothosaurus
mr sea: Tylosaurus
mr sea: Pliosaurus
mr sea: Tanystropheus
# Other prehistoric animals
pm ia: Woolly Mammoth | Mammoth
pm ia: Mastodon
pm ia: Smilodon | Sabre-toothed Cat | Saber-toothed Tiger | Sabretooth
pm ia: Woolly Rhinoceros | Woolly Rhino
pm ia: Giant Ground Sloth | Megatherium
pm ia: Glyptodon
pm ia: Irish Elk | Megaloceros
pm ia: Cave Bear
pm ia: Dire Wolf
pm: Paraceratherium | Indricotherium
pm: Andrewsarchus
pm ia: Diprotodon
pm: Thylacine | Tasmanian Tiger
pm ia: Macrauchenia
pm: Deinotherium
pm sea: Basilosaurus
pm: Ambulocetus
sea: Megalodon
sea: Dunkleosteus
sea: Helicoprion
sea: Anomalocaris
sea: Trilobite
sea: Ammonite
Meganeura
Arthropleura
Dimetrodon
Tiktaalik
Sarcosuchus
Deinosuchus
Titanoboa
Gorgonopsid | Gorgonops
Edaphosaurus
Lystrosaurus
sea: Coelacanth
Dodo
Moa
Terror Bird | Phorusrhacos
Gastornis | Diatryma
Argentavis
Haast's Eagle
`;

export const dinosaurs = defineCategory({
  slug: "dinosaurs",
  name: "Dinosaurs & Prehistoric Life",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a dinosaur or other prehistoric creature."],
      ["dn", "Name a dinosaur (not counting birds)."],
      ["th", "Name a meat-eating dinosaur that walked on two legs (like T. rex)."],
      ["th,sp", "Name a two-legged meat-eating dinosaur or a long-necked giant (like Brachiosaurus)."],
      ["-or", "Name a prehistoric creature that isn't an armoured, horned, plated or duck-billed dinosaur."],
      ["ia", "Name an Ice Age mammal (like the woolly mammoth)."],
      ["cs", "Name a horned or frilled dinosaur (like Triceratops)."],
    ],
    [
      ["*", "Name a dinosaur or other prehistoric creature."],
      ["-dn", "Name a prehistoric creature that isn't a dinosaur."],
      ["dn -th", "Name a plant-eating dinosaur."],
      ["or", "Name a plant-eating dinosaur that didn't have a long neck."],
      ["or -cs", "Name a plant-eating dinosaur with no long neck and no horns or frill."],
      ["ak,sg", "Name an armoured or plated dinosaur (like Stegosaurus)."],
      ["hd", "Name a duck-billed dinosaur (like Parasaurolophus)."],
    ],
    [
      ["*", "Name a dinosaur or other prehistoric creature."],
      ["-or", "Name a prehistoric creature that isn't an armoured, horned, plated or duck-billed dinosaur."],
      ["-dn", "Name a prehistoric creature that isn't a dinosaur."],
      ["or", "Name a plant-eating dinosaur that didn't have a long neck."],
      ["th", "Name a meat-eating dinosaur that walked on two legs (like T. rex)."],
      ["mr", "Name a sea reptile from dinosaur times (like Plesiosaurus)."],
      ["ia", "Name an Ice Age mammal."],
    ],
  ],
});
