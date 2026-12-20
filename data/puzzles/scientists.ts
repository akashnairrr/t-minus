import { defineCategory } from "./build";
import tiers from "../tiers/scientists";

// Tags: ph = physicist, ch = chemist, bi = biologist or medical scientist, ma = mathematician,
// as = astronomer, cs = computing pioneer, inv = inventor or engineer, nb = Nobel Prize winner, f = woman,
// gr = ancient Greek, el = has a chemical element named after them, in = Indian, uk = British,
// us = American, de = German or Austrian, fr = French, it = Italian
const data = `
# Physics
ph ma as uk: Isaac Newton | Newton
ph nb de us el: Albert Einstein | Einstein
ph ch nb fr f el: Marie Curie | Curie | Marie Sklodowska-Curie
ph nb fr el: Pierre Curie
ph as it: Galileo Galilei | Galileo
ph uk: Stephen Hawking | Hawking
ph nb us: Richard Feynman | Feynman
ph nb el: Niels Bohr | Bohr
ph nb de: Max Planck | Planck
ph nb de: Werner Heisenberg | Heisenberg
ph nb de: Erwin Schrodinger | Schrodinger | Schroedinger
ph nb uk: Paul Dirac | Dirac
ph ch nb uk el: Ernest Rutherford | Rutherford
ph nb uk: J. J. Thomson | JJ Thomson
ph uk: James Clerk Maxwell | Maxwell
ph ch uk: Michael Faraday | Faraday
ph nb it us el: Enrico Fermi | Fermi
ph us: J. Robert Oppenheimer | Robert Oppenheimer | Oppenheimer
ph nb us el: Ernest Lawrence
ph nb de el: Wilhelm Rontgen | Roentgen | Rontgen
ph it inv: Alessandro Volta | Volta
ph fr: Andre-Marie Ampere | Ampere
ph de f el: Lise Meitner | Meitner
ph us f: Chien-Shiung Wu
ph el: Yuri Oganessian | Oganessian
ph el: Georgy Flyorov | Flerov
ph nb in: C. V. Raman | CV Raman
ph in: Satyendra Nath Bose | S. N. Bose | SN Bose
ph in: Homi J. Bhabha | Homi Bhabha | Bhabha
ph as in: Meghnad Saha
ph in: Vikram Sarabhai | Sarabhai
ph in f: Anna Mani
ph bi in inv: Jagadish Chandra Bose | J. C. Bose | JC Bose
ph as nb in us: Subrahmanyan Chandrasekhar | Chandrasekhar
inv in: A. P. J. Abdul Kalam | APJ Abdul Kalam | Abdul Kalam
# Mathematics
ma gr: Euclid
ma gr: Pythagoras
ma ph inv gr: Archimedes
ma as gr: Eratosthenes
ma gr: Thales
ma as gr f: Hypatia
ma: Leonhard Euler | Euler
ma ph de: Carl Friedrich Gauss | Gauss
ma de: Gottfried Wilhelm Leibniz | Leibniz
ma de: Bernhard Riemann | Riemann
ma de: David Hilbert | Hilbert
ma de f: Emmy Noether | Noether
ma de us: Kurt Godel | Godel
ma fr: Pierre de Fermat | Fermat
ma fr: Rene Descartes | Descartes
ma ph fr: Blaise Pascal | Pascal
ma it fr: Joseph-Louis Lagrange | Lagrange
ma as fr: Pierre-Simon Laplace | Laplace
ma fr: Evariste Galois | Galois
ma ph fr: Henri Poincare | Poincare
ma it: Fibonacci | Leonardo of Pisa
ma: Al-Khwarizmi
ma us f: Katherine Johnson
ma in: Srinivasa Ramanujan | Ramanujan
ma as in: Aryabhata
ma as in: Brahmagupta
ma as in: Bhaskara | Bhaskaracharya
ma in: Prasanta Chandra Mahalanobis | Mahalanobis
# Computing
ma cs uk f: Ada Lovelace | Lovelace
ma cs uk: Alan Turing | Turing
ma cs inv uk: Charles Babbage | Babbage
ma cs us: John von Neumann | Von Neumann
cs us f: Grace Hopper | Hopper
cs uk: Tim Berners-Lee | Berners-Lee
ma cs us: Claude Shannon | Shannon
cs: Edsger Dijkstra | Dijkstra
cs us: Donald Knuth | Knuth
# Astronomy
as gr: Ptolemy
as gr: Aristarchus
as gr: Hipparchus
as el: Nicolaus Copernicus | Copernicus
as de: Johannes Kepler | Kepler
as: Tycho Brahe | Brahe
as us: Edwin Hubble | Hubble
as us: Carl Sagan | Sagan
as uk: Edmond Halley | Halley
as uk de: William Herschel
as uk de f: Caroline Herschel
as us f: Henrietta Swan Leavitt | Leavitt
as us f: Vera Rubin
as uk us f: Cecilia Payne-Gaposchkin | Cecilia Payne
as uk f: Jocelyn Bell Burnell
as us f: Annie Jump Cannon
# Biology and medicine
bi uk: Charles Darwin | Darwin
bi de: Gregor Mendel | Mendel
bi ch fr: Louis Pasteur | Pasteur
bi nb uk: Alexander Fleming | Fleming
bi uk: Edward Jenner | Jenner
bi nb de: Robert Koch | Koch
bi: Antonie van Leeuwenhoek | Leeuwenhoek
bi: Carl Linnaeus | Linnaeus
bi gr: Aristotle
bi gr: Hippocrates
ch bi uk f: Rosalind Franklin
bi nb us: James Watson
bi nb uk: Francis Crick | Crick
bi us: Jonas Salk | Salk
bi nb us f: Barbara McClintock | McClintock
bi uk f: Jane Goodall | Goodall
bi us f: Rachel Carson
bi uk: Alfred Russel Wallace
bi ch nb us f: Jennifer Doudna | Doudna
bi nb fr f: Emmanuelle Charpentier | Charpentier
bi nb f: Tu Youyou
bi ch nb in us: Har Gobind Khorana | Khorana
bi ch nb in uk us: Venkatraman Ramakrishnan | Venki Ramakrishnan
bi in f: Janaki Ammal | E. K. Janaki Ammal
bi ch in f: Kamala Sohonie
bi in: Salim Ali
bi in: M. S. Swaminathan | MS Swaminathan | Swaminathan
# Chemistry
ch el: Dmitri Mendeleev | Mendeleev
ch fr: Antoine Lavoisier | Lavoisier
ch ph uk: Robert Boyle | Boyle
ch ph uk: John Dalton | Dalton
ch nb us: Linus Pauling | Pauling
ch nb uk f: Dorothy Hodgkin | Hodgkin
ch inv el: Alfred Nobel | Nobel
ch uk: Humphry Davy
ch uk: Joseph Priestley | Priestley
ch it: Amedeo Avogadro | Avogadro
ch nb de: Fritz Haber | Haber
ch nb f: Ada Yonath
ch nb us f: Frances Arnold
ch nb fr f: Irene Joliot-Curie
ch nb us el: Glenn Seaborg | Seaborg
ch el: Johan Gadolin | Gadolin
ch in f: Asima Chatterjee
ch in: Prafulla Chandra Ray | P. C. Ray | PC Ray
ch in: Shanti Swarup Bhatnagar
# Inventors
inv us: Thomas Edison | Edison
inv ph us: Nikola Tesla | Tesla
inv uk: James Watt
inv uk us: Alexander Graham Bell | Graham Bell
inv ph nb it: Guglielmo Marconi | Marconi
inv ph us: Benjamin Franklin
inv us f de: Hedy Lamarr
inv de: Johannes Gutenberg | Gutenberg
inv de: Rudolf Diesel
inv de: Karl Benz
`;

export const scientists = defineCategory({
  slug: "scientists",
  name: "Scientists",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a famous scientist, mathematician or inventor."],
      ["ph,ch", "Name a physicist or a chemist."],
      ["ph", "Name a physicist."],
      ["-us -uk", "Name a scientist who isn't American or British."],
      ["nb", "Name a Nobel Prize winner."],
      ["ch nb", "Name a chemist who won a Nobel Prize."],
      ["el", "Name a scientist with a chemical element named after them (like Einstein)."],
    ],
    [
      ["*", "Name a famous scientist, mathematician or inventor."],
      ["ma,as", "Name a mathematician or an astronomer."],
      ["-nb", "Name a scientist who never won a Nobel Prize."],
      ["uk,us,in", "Name a scientist from the UK, the US or India."],
      ["ma", "Name a mathematician."],
      ["as", "Name an astronomer (like Galileo)."],
      ["cs", "Name a computing pioneer."],
    ],
    [
      ["*", "Name a famous scientist, mathematician or inventor."],
      ["-ph", "Name a scientist who isn't a physicist."],
      ["bi,ch", "Name a biologist, a medical scientist or a chemist."],
      ["f", "Name a woman scientist."],
      ["de,fr,it,in", "Name a scientist from Germany, Austria, France, Italy or India."],
      ["f nb", "Name a woman who won a Nobel Prize in science."],
      ["inv -it", "Name an inventor or engineer who isn't Italian."],
    ],
  ],
});
