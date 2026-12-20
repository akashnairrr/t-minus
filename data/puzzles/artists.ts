import { defineCategory } from "./build";
import tiers from "../tiers/artists";

// Tags: it = Italian, fr = French, nl = Dutch or Flemish, es = Spanish, us = American, uk = British,
// de = German or Austrian, jp = Japanese, in = Indian, ru = Russian, mx = Mexican, f = woman,
// ren = Renaissance, bq = Baroque, imp = Impressionist, pi = Post-Impressionist, cub = Cubist,
// sur = Surrealist, ab = Abstract Expressionist, pop = Pop art, sc = sculptor
const data = `
# Italian
it ren: Leonardo da Vinci | Leonardo | Da Vinci
it ren sc: Michelangelo | Michelangelo Buonarroti
it ren: Raphael | Raffaello
it ren sc: Donatello
it ren: Sandro Botticelli | Botticelli
it ren: Titian | Tiziano
it ren: Giotto
it ren: Tintoretto
it ren: Paolo Veronese | Veronese
it ren: Fra Angelico
it ren: Piero della Francesca
it ren: Masaccio
it ren: Andrea Mantegna | Mantegna
it ren: Giorgione
it ren f: Sofonisba Anguissola | Anguissola
it ren sc: Lorenzo Ghiberti | Ghiberti
it ren sc: Benvenuto Cellini | Cellini
it bq: Caravaggio
it bq sc: Gian Lorenzo Bernini | Bernini
it bq f: Artemisia Gentileschi | Gentileschi
it: Canaletto
it sc: Antonio Canova | Canova
it: Amedeo Modigliani | Modigliani
it: Giorgio de Chirico | De Chirico
# Dutch and Flemish
nl bq: Rembrandt | Rembrandt van Rijn
nl bq: Johannes Vermeer | Vermeer
nl bq: Peter Paul Rubens | Rubens
nl bq: Anthony van Dyck | Van Dyck
nl bq: Frans Hals | Hals
nl bq: Jan Steen
nl bq f: Judith Leyster | Leyster
nl pi: Vincent van Gogh | Van Gogh
nl: Piet Mondrian | Mondrian
nl ren: Hieronymus Bosch | Bosch
nl ren: Pieter Bruegel | Bruegel | Brueghel
nl ren: Jan van Eyck | Van Eyck
nl ren: Rogier van der Weyden
nl: M. C. Escher | MC Escher | Escher
nl us ab: Willem de Kooning | De Kooning
# French
fr imp: Claude Monet | Monet
fr imp: Edouard Manet | Manet
fr imp: Pierre-Auguste Renoir | Renoir
fr imp: Edgar Degas | Degas
fr imp: Camille Pissarro | Pissarro
fr imp: Alfred Sisley | Sisley
fr imp f: Berthe Morisot | Morisot
fr imp: Gustave Caillebotte | Caillebotte
fr pi: Paul Cezanne | Cezanne
fr pi: Paul Gauguin | Gauguin
fr pi: Georges Seurat | Seurat
fr pi: Henri de Toulouse-Lautrec | Toulouse-Lautrec
fr pi: Paul Signac | Signac
fr pi: Henri Rousseau | Rousseau
fr: Henri Matisse | Matisse
fr cub: Georges Braque | Braque
fr cub: Fernand Leger | Leger
fr: Marcel Duchamp | Duchamp
fr sc: Auguste Rodin | Rodin
fr sc f: Camille Claudel
fr: Eugene Delacroix | Delacroix
fr: Jacques-Louis David
fr: Jean-Francois Millet | Millet
fr: Gustave Courbet | Courbet
fr: Antoine Watteau | Watteau
fr: Jean-Honore Fragonard | Fragonard
fr f: Elisabeth Vigee Le Brun | Vigee Le Brun
fr f: Rosa Bonheur
fr f: Sonia Delaunay
fr: Pierre Bonnard | Bonnard
fr: Yves Klein
fr ru: Marc Chagall | Chagall
fr us sc f: Louise Bourgeois
# Spanish
es cub: Pablo Picasso | Picasso
es cub: Juan Gris
es sur: Salvador Dali | Dali
es sur: Joan Miro | Miro
es: Francisco Goya | Goya
es bq: Diego Velazquez | Velazquez
es: El Greco
es bq: Bartolome Esteban Murillo | Murillo
es bq: Francisco de Zurbaran | Zurbaran
es bq: Jusepe de Ribera | Ribera
es: Joaquin Sorolla | Sorolla
es sc: Eduardo Chillida | Chillida
es mx sur f: Remedios Varo
# American
us pop: Andy Warhol | Warhol
us pop: Roy Lichtenstein | Lichtenstein
us pop: Keith Haring | Haring
us pop: Jasper Johns
us pop: Robert Rauschenberg | Rauschenberg
us pop: Tom Wesselmann
us pop: James Rosenquist
us pop: Wayne Thiebaud
us pop sc: Claes Oldenburg | Oldenburg
us pop sc: Jeff Koons | Koons
us ab: Jackson Pollock | Pollock
us ab: Mark Rothko | Rothko
us ab f: Lee Krasner | Krasner
us ab f: Helen Frankenthaler | Frankenthaler
us ab: Franz Kline
us ab: Barnett Newman
us ab: Clyfford Still
us ab: Robert Motherwell | Motherwell
us imp f: Mary Cassatt | Cassatt
us f: Georgia O'Keeffe | O'Keeffe
us: Edward Hopper | Hopper
us: Norman Rockwell | Rockwell
us: Grant Wood
us: James McNeill Whistler | Whistler
us: John Singer Sargent | Sargent
us: Winslow Homer
us: Jean-Michel Basquiat | Basquiat
us f: Cindy Sherman
us f: Kara Walker
us f: Faith Ringgold
us sc f: Augusta Savage
us sc: Alexander Calder | Calder
us: Kerry James Marshall
us sur: Man Ray
us sur f: Dorothea Tanning
us sur f: Kay Sage
# British
uk: J. M. W. Turner | JMW Turner | Turner
uk: John Constable | Constable
uk: William Blake
uk: Thomas Gainsborough | Gainsborough
uk: William Hogarth | Hogarth
uk: Joshua Reynolds
uk: George Stubbs | Stubbs
uk: Dante Gabriel Rossetti | Rossetti
uk: John Everett Millais | Millais
uk: L. S. Lowry | LS Lowry | Lowry
uk: Francis Bacon
uk: Lucian Freud
uk: Banksy
uk sc: Damien Hirst | Hirst
uk sc: Henry Moore
uk sc f: Barbara Hepworth | Hepworth
uk sc: Antony Gormley | Gormley
uk pop: David Hockney | Hockney
uk pop: Richard Hamilton
uk pop: Peter Blake
uk pop sc: Eduardo Paolozzi | Paolozzi
uk f: Tracey Emin | Emin
uk f: Bridget Riley
uk f: Gwen John
uk f: Paula Rego
uk mx sur f: Leonora Carrington | Carrington
# German and Austrian
de ren: Albrecht Durer | Durer
de ren: Hans Holbein | Holbein
de ren: Lucas Cranach | Cranach
de: Gustav Klimt | Klimt
de: Egon Schiele | Schiele
de: Paul Klee | Klee
de sur: Max Ernst
de: Caspar David Friedrich
de: Gerhard Richter | Richter
de f: Kathe Kollwitz | Kollwitz
de: Franz Marc
de: Ernst Ludwig Kirchner | Kirchner
de: Otto Dix
de: George Grosz
de sc: Joseph Beuys | Beuys
de: Anselm Kiefer | Kiefer
de f: Hannah Hoch
de f: Paula Modersohn-Becker
de: Oskar Kokoschka | Kokoschka
# Russian
ru: Wassily Kandinsky | Kandinsky
ru: Kazimir Malevich | Malevich
ru: Ilya Repin | Repin
ru: Ivan Aivazovsky | Aivazovsky
ru f: Natalia Goncharova | Goncharova
ru: El Lissitzky
# Mexican
mx sur f: Frida Kahlo | Kahlo
mx: Diego Rivera | Rivera
mx: Jose Clemente Orozco | Orozco
mx: David Alfaro Siqueiros | Siqueiros
mx: Rufino Tamayo | Tamayo
# Japanese
jp: Katsushika Hokusai | Hokusai
jp: Utagawa Hiroshige | Hiroshige
jp: Kitagawa Utamaro | Utamaro
jp pop f: Yayoi Kusama | Kusama
jp pop: Takashi Murakami
jp: Sesshu | Sesshu Toyo
jp: Ogata Korin | Korin
jp: Tawaraya Sotatsu | Sotatsu
jp: Ito Jakuchu | Jakuchu
jp: Toshusai Sharaku | Sharaku
jp: Kawase Hasui | Hasui
# Indian
in: Raja Ravi Varma | Ravi Varma
in f: Amrita Sher-Gil | Sher-Gil
in: M. F. Husain | MF Husain | Husain | Hussain
in: S. H. Raza | SH Raza | Raza
in: Tyeb Mehta
in: Abanindranath Tagore
in: Rabindranath Tagore
in: Nandalal Bose
in: Jamini Roy
in: F. N. Souza | FN Souza | Souza
in: V. S. Gaitonde | VS Gaitonde | Gaitonde
in sc: Ramkinkar Baij | Ram Kinkar Baij
in: Bhupen Khakhar
in sc: Subodh Gupta
in uk sc: Anish Kapoor | Kapoor
in: Akbar Padamsee
in f sc: Bharti Kher
in f: Anjolie Ela Menon
in f: Arpita Singh
in: Krishen Khanna
in: Satish Gujral
in: Manjit Bawa
in f: Nalini Malani
# Elsewhere
sur: Rene Magritte | Magritte
sur: Paul Delvaux
sur sc: Alberto Giacometti | Giacometti
Edvard Munch | Munch
sc: Ai Weiwei
`;

export const artists = defineCategory({
  slug: "artists",
  name: "Artists",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a famous artist (painter, sculptor, printmaker...)."],
      ["-us", "Name an artist who isn't American."],
      ["it,es,mx,jp", "Name an artist from Italy, Spain, Mexico or Japan."],
      ["ren,bq", "Name a Renaissance artist or one from the 1600s (like Rembrandt)."],
      ["fr,uk,in,mx", "Name an artist from France, the UK, India or Mexico."],
      ["ren", "Name a Renaissance artist (like Leonardo or Michelangelo)."],
      ["imp,pi", "Name an Impressionist painter (Van Gogh, Cézanne and their circle count)."],
    ],
    [
      ["*", "Name a famous artist (painter, sculptor, printmaker...)."],
      ["us,uk,mx,jp", "Name an artist from the US, the UK, Mexico or Japan."],
      ["us,ru,in", "Name an artist from the US, Russia or India."],
      ["-sc", "Name an artist who isn't mainly known as a sculptor."],
      ["imp,pi,cub,sur,pop", "Name an Impressionist (Van Gogh counts), Cubist, Surrealist or Pop artist."],
      ["sur,pop", "Name a Surrealist or a Pop artist (like Dalí or Warhol)."],
      ["cub,sur", "Name a Cubist or a Surrealist (like Picasso or Dalí)."],
    ],
    [
      ["*", "Name a famous artist (painter, sculptor, printmaker...)."],
      ["f", "Name a woman artist."],
      ["in,jp,mx,ru", "Name an artist from India, Japan, Mexico or Russia."],
      ["-f", "Name an artist who is a man."],
      ["fr,es,mx", "Name an artist from France, Spain or Mexico."],
      ["sc", "Name a sculptor (like Rodin or Michelangelo)."],
      ["sur", "Name a Surrealist (like Dalí or Magritte)."],
    ],
  ],
});
