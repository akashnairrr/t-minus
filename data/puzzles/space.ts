import { defineCategory } from "./build";
import tiers from "../tiers/space";

// Tags: ss = in the solar system, pl = planet, dw = dwarf planet, mo = moon, ju / sa / ur =
// moon of Jupiter / Saturn / Uranus, sh = Uranus moon named after a Shakespeare character,
// ac = asteroid or comet, st = star, or = star in Orion, bd = star in the Big Dipper,
// cn = constellation, zo = zodiac, an = constellation named after an animal (real or mythical),
// ga = galaxy, sc = spacecraft, tl = space telescope, mr = Mars rover, lander or helicopter
const data = `
# Solar system
ss: Sun | Sol
ss pl: Mercury
ss pl: Venus
ss pl: Earth
ss pl: Mars
ss pl: Jupiter
ss pl: Saturn
ss pl: Uranus
ss pl: Neptune
ss dw: Pluto
ss dw: Eris
ss dw: Haumea
ss dw: Makemake
ss dw: Ceres
ss dw: Gonggong
ss dw: Quaoar
ss dw: Sedna
ss dw: Orcus
ss mo: Moon | The Moon | Luna
ss mo: Phobos
ss mo: Deimos
ss mo: Charon
ss mo ju: Io
ss mo ju: Europa
ss mo ju: Ganymede
ss mo ju: Callisto
ss mo ju: Amalthea
ss mo ju: Himalia
ss mo ju: Thebe
ss mo ju: Metis
ss mo ju: Adrastea
ss mo ju: Elara
ss mo ju: Carme
ss mo ju: Pasiphae
ss mo ju: Sinope
ss mo ju: Leda
ss mo ju: Lysithea
ss mo ju: Ananke
ss mo sa: Titan
ss mo sa: Enceladus
ss mo sa: Mimas
ss mo sa: Rhea
ss mo sa: Iapetus
ss mo sa: Dione
ss mo sa: Tethys
ss mo sa: Hyperion
ss mo sa: Phoebe
ss mo sa: Janus
ss mo sa: Epimetheus
ss mo sa: Pan
ss mo sa: Atlas
ss mo sa: Prometheus
ss mo sa: Pandora
ss mo ur sh: Miranda
ss mo ur sh: Ariel
ss mo ur sh: Titania
ss mo ur sh: Oberon
ss mo ur sh: Puck
ss mo ur sh: Cordelia
ss mo ur sh: Ophelia
ss mo ur sh: Bianca
ss mo ur sh: Cressida
ss mo ur sh: Desdemona
ss mo ur sh: Juliet
ss mo ur sh: Portia
ss mo ur sh: Rosalind
ss mo ur sh: Caliban
ss mo ur sh: Sycorax
ss mo ur sh: Perdita
ss mo ur sh: Mab
ss mo ur: Umbriel
ss mo ur: Belinda
ss mo: Triton
ss mo: Nereid
ss mo: Proteus
ss mo: Larissa
ss mo: Galatea
ss mo: Despina
ss mo: Thalassa
ss mo: Naiad
ss ac: Vesta
ss ac: Pallas
ss ac: Juno
ss ac: Hygiea
ss ac: Eros
ss ac: Bennu
ss ac: Ryugu
ss ac: Itokawa
ss ac: Apophis
ss ac: Halley's Comet | Halley | Comet Halley
ss ac: Hale-Bopp | Comet Hale-Bopp
ss ac: Shoemaker-Levy 9
ss ac: Comet NEOWISE | NEOWISE
ss ac: 67P | Churyumov-Gerasimenko
ss ac: Oumuamua | 'Oumuamua
# Stars
st: Sirius | Dog Star
st: Polaris | North Star | Pole Star
st: Vega
st: Arcturus
st: Antares
st: Aldebaran
st: Proxima Centauri
st: Alpha Centauri | Rigil Kentaurus
st: Canopus
st: Capella
st: Altair
st: Deneb
st: Spica
st: Pollux
st: Castor
st: Regulus
st: Fomalhaut
st: Procyon
st: Mira
st: Achernar
st or: Betelgeuse
st or: Rigel
st or: Bellatrix
st or: Saiph
st or: Alnitak
st or: Alnilam
st or: Mintaka
st or: Meissa
st bd: Dubhe
st bd: Merak
st bd: Phecda
st bd: Megrez
st bd: Alioth
st bd: Mizar
st bd: Alkaid
# Constellations
cn zo: Aries
cn zo: Gemini
cn zo: Virgo
cn zo: Libra
cn zo: Sagittarius
cn zo: Aquarius
cn zo an: Taurus
cn zo an: Cancer
cn zo an: Leo
cn zo an: Scorpius | Scorpio
cn zo an: Capricornus | Capricorn
cn zo an: Pisces
cn an: Ursa Major | Great Bear
cn an: Ursa Minor | Little Bear
cn an: Cygnus
cn an: Aquila
cn an: Lupus
cn an: Lepus
cn an: Draco
cn an: Delphinus
cn an: Columba
cn an: Corvus
cn an: Monoceros
cn an: Canis Major
cn an: Canis Minor
cn an: Pegasus
cn an: Hydra
cn an: Camelopardalis
cn an: Lynx
cn an: Vulpecula
cn an: Chamaeleon
cn an: Pavo
cn an: Tucana
cn an: Phoenix
cn an: Musca
cn an: Volans
cn an: Dorado
cn an: Apus
cn an: Lacerta
cn an: Leo Minor
cn an: Grus
cn an: Piscis Austrinus
cn an: Cetus
cn: Orion
cn: Cassiopeia
cn: Andromeda
cn: Perseus
cn: Hercules
cn: Bootes
cn: Cepheus
cn: Ophiuchus
cn: Auriga
cn: Centaurus
cn: Crux | Southern Cross
cn: Lyra
cn: Sagitta
cn: Triangulum
cn: Carina
cn: Vela
cn: Puppis
cn: Eridanus
cn: Corona Borealis
cn: Corona Australis
# Galaxies
ga: Milky Way
ga: Andromeda Galaxy | M31
ga: Triangulum Galaxy | M33
ga: Large Magellanic Cloud | LMC
ga: Small Magellanic Cloud | SMC
ga: Whirlpool Galaxy
ga: Sombrero Galaxy
ga: Pinwheel Galaxy
ga: Cartwheel Galaxy
ga: Black Eye Galaxy
ga: Centaurus A
ga: Messier 87 | M87
ga: Cigar Galaxy | M82
ga: Tadpole Galaxy
# Spacecraft
sc tl: Hubble | Hubble Space Telescope
sc tl: James Webb | James Webb Space Telescope | JWST | Webb
sc tl: Kepler
sc tl: Spitzer
sc tl: Chandra
sc tl: TESS
sc tl: Gaia
sc tl: Euclid
sc tl: Herschel
sc tl: Planck
sc tl: WISE
sc tl: XMM-Newton
sc mr: Curiosity
sc mr: Perseverance
sc mr: Opportunity
sc mr: Spirit
sc mr: Sojourner
sc mr: Viking 1
sc mr: Viking 2
sc mr: InSight
sc mr: Phoenix Lander
sc mr: Zhurong
sc mr: Ingenuity
sc mr: Mars Pathfinder | Pathfinder
sc: Voyager 1
sc: Voyager 2
sc: Pioneer 10
sc: Pioneer 11
sc: New Horizons
sc: Cassini | Cassini-Huygens
sc: Galileo
sc: Juno Probe
sc: Parker Solar Probe
sc: Rosetta
sc: Sputnik | Sputnik 1
sc: Apollo 11
sc: International Space Station | ISS | Space Station
sc: Mir
sc: Skylab
sc: Tiangong
sc: Chandrayaan-3 | Chandrayaan
sc: Mangalyaan | Mars Orbiter Mission
sc: Hayabusa
sc: OSIRIS-REx
sc: DART
`;

export const space = defineCategory({
  slug: "space",
  name: "Space",
  data,
  tiers,
  sets: [
    [
      ["*", "Name something in space: a planet, moon, star, constellation, galaxy or spacecraft."],
      ["ss", "Name something in our solar system."],
      ["mo,pl,dw", "Name a planet, dwarf planet or moon."],
      ["mo", "Name a moon."],
      ["ss -mo", "Name something in our solar system that isn't a moon."],
      ["pl,dw", "Name a planet or a dwarf planet."],
      ["dw", "Name a dwarf planet (like Pluto)."],
    ],
    [
      ["*", "Name something in space: a planet, moon, star, constellation, galaxy or spacecraft."],
      ["-ss", "Name something in space beyond our solar system (spacecraft count)."],
      ["cn,st", "Name a constellation or a star."],
      ["cn", "Name a constellation."],
      ["an", "Name a constellation named after an animal (real or mythical)."],
      ["zo", "Name a constellation of the zodiac."],
      ["pl", "Name a planet in our solar system."],
    ],
    [
      ["*", "Name something in space: a planet, moon, star, constellation, galaxy or spacecraft."],
      ["sc", "Name a spacecraft (telescopes, probes and rovers count)."],
      ["ga,st", "Name a galaxy or a star."],
      ["st", "Name a star (the Sun counts)."],
      ["sc,tl", "Name a spacecraft or space telescope."],
      ["mr", "Name a Mars rover, lander or helicopter."],
      ["tl", "Name a space telescope."],
    ],
  ],
});
