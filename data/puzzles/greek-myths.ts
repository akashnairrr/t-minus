import { defineCategory } from "./build";

// Tags: go = god or goddess, ol = Olympian, zc = child of Zeus (as most myths tell it),
// ti = Titan, pr = primordial deity, mu = Muse, mt = mortal or demigod, he = hero,
// dg = mortal or demigod child of Zeus, tw = Trojan War, ach / tro = Greek / Trojan side,
// ar = Argonaut, mo = monster or creature, ph = part human, lb = creature from Heracles'
// labours, uw = underworld, rv = river of the underworld
const data = `
# Olympians
@ go ol
Zeus
Hera
Poseidon
Demeter
zc: Athena | Athene | Pallas Athena
zc: Apollo
zc: Artemis
zc: Ares
zc: Aphrodite
zc: Hephaestus | Hephaistos
zc: Hermes
zc: Dionysus | Dionysos | Bacchus
Hestia
# Other gods
@ go
uw: Hades | Pluto
zc uw: Persephone | Kore
Pan
Eros | Cupid
Nike
Iris
zc: Hebe
Eos
Selene
Helios
Nemesis
Tyche
uw: Hypnos
uw: Thanatos
Morpheus
uw: Hecate | Hekate
Leto
Maia
Dione
Amphitrite
ph: Triton
Proteus
Nereus
Asclepius | Asklepios
zc: Eileithyia
Harmonia
Deimos
Phobos
Eris
Aeolus
Boreas
Zephyrus
Hymen | Hymenaeus
# Titans
@ go ti
Cronus | Kronos | Cronos
Rhea
Oceanus | Okeanos
Tethys
Hyperion
Theia
Coeus
Phoebe
Mnemosyne
Themis
Crius
Iapetus
Atlas
Prometheus
Epimetheus
Menoetius
Metis
# Primordial deities
@ go pr
Chaos
Gaia | Gaea | Ge
Uranus | Ouranos
uw: Tartarus
Erebus
Nyx
Pontus
Aether
Hemera
Ourea
# Muses
@ go mu zc
Calliope
Clio
Erato
Euterpe
Melpomene
Polyhymnia
Terpsichore
Thalia
Urania
# Heroes and mortals
@ mt
he dg ar: Heracles | Hercules
he dg: Perseus
he ar: Theseus
he tw ach: Achilles
he tw ach: Odysseus | Ulysses
he ar: Jason
he: Bellerophon
he tw tro: Hector
he tw ach: Ajax | Ajax the Great
he ar: Atalanta
he ar: Orpheus
he tw tro: Aeneas
he tw ach: Diomedes
he: Cadmus
he ar: Meleager
he: Oedipus
he tw ach: Patroclus
he ar: Peleus
he ar: Castor
he ar dg: Pollux | Polydeuces
tw tro: Paris
tw dg: Helen | Helen of Troy
tw ach: Agamemnon
tw ach: Menelaus
tw tro: Priam
tw tro: Hecuba
tw tro: Cassandra
tw tro: Andromache
tw tro: Troilus
tw tro: Laocoon
tw ach: Nestor
tw ach: Philoctetes
tw ach: Neoptolemus | Pyrrhus
tw ach: Calchas
tw ach: Idomeneus
tw ach: Teucer
tw: Briseis
tw: Iphigenia
tw tro dg: Sarpedon
tw tro: Penthesilea
tw tro: Memnon
ar: Hylas
ar: Telamon
ar: Zetes
ar: Calais
ar: Tiphys
ar: Argus | Argos
dg uw: Minos
dg uw: Rhadamanthus | Rhadamanthys
dg uw: Aeacus
dg: Tantalus
dg: Dardanus
dg: Amphion
dg: Zethus
Pandora
Narcissus
Icarus
Daedalus
Midas
Sisyphus
Pygmalion
Arachne
Psyche
Ariadne
Medea
Penelope
Telemachus
Antigone
Electra
Orestes
Clytemnestra
Andromeda
Danae
Io
Europa
Leda
Semele
Ganymede
Adonis
Hyacinthus
Hippolyta
Tiresias
# Creatures
@ mo
ph: Medusa
Stheno
Euryale
ph: Minotaur
uw lb: Cerberus | Kerberos
lb: Hydra | Lernaean Hydra
Chimera | Chimaera
Cyclops | Cyclopes
Polyphemus
ph: Scylla
Charybdis
ph: Sphinx
Typhon
ph: Echidna
ph: Harpies | Harpy
ph: Sirens | Siren
ph: Centaur | Centaurs
ph: Chiron
ph: Satyr | Satyrs
ph: Lamia
Empusa
lb: Ladon
lb: Nemean Lion
lb: Ceryneian Hind
lb: Erymanthian Boar
lb: Stymphalian Birds
lb: Cretan Bull
lb: Mares of Diomedes
lb: Geryon
Python
Argus Panoptes
Talos
Cetus
Pegasus
Griffin | Gryphon
Hippocampus
uw: Erinyes | Furies | Eumenides
@
uw: Charon
Echo
# Underworld rivers
@ uw rv
Styx
Acheron
Lethe
Phlegethon
Cocytus
`;

export const greekMyths = defineCategory({
  slug: "greek-myths",
  name: "Greek Mythology",
  data,
  sets: [
    [
      ["*", "Name a figure from Greek mythology."],
      ["go", "Name a Greek god or goddess."],
      ["ol", "Name one of the Olympian gods."],
      ["ti", "Name a Titan."],
      ["zc", "Name a child of Zeus."],
      ["ol zc", "Name an Olympian who is a child of Zeus."],
      ["mu", "Name one of the nine Muses."],
    ],
    [
      ["*", "Name a figure from Greek mythology."],
      ["he", "Name a Greek hero."],
      ["tw", "Name a figure from the Trojan War."],
      ["ar", "Name one of the Argonauts."],
      ["ach", "Name someone who fought for the Greeks at Troy."],
      ["tro", "Name someone who fought for Troy."],
      ["dg", "Name a mortal or demigod child of Zeus."],
    ],
    [
      ["*", "Name a figure from Greek mythology."],
      ["mo", "Name a monster or mythical creature from Greek myth."],
      ["uw", "Name a figure or place from the Greek underworld."],
      ["lb", "Name a creature Heracles faced in his twelve labours."],
      ["rv", "Name a river of the underworld."],
      ["pr", "Name a primordial deity (the first gods, before the Titans)."],
      ["ph", "Name a Greek mythical being that is part human."],
    ],
  ],
});
