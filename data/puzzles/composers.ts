import { defineCategory } from "./build";
import tiers from "../tiers/composers";

// Tags: bq = Baroque, cl = Classical era, rom = Romantic era, md = 20th century or later (concert music),
// fm = film composer, op = known for opera, pn = known for piano music, mh = the Russian "Mighty Handful",
// de = German or Austrian, it = Italian, fr = French, ru = Russian, uk = British, us = American,
// in = Indian, f = woman
const data = `
# Baroque
bq de: Johann Sebastian Bach | J. S. Bach | JS Bach | Bach
bq de uk op: George Frideric Handel | Handel
bq it op: Antonio Vivaldi | Vivaldi
bq uk op: Henry Purcell | Purcell
bq it op: Claudio Monteverdi | Monteverdi
bq it: Arcangelo Corelli | Corelli
bq it: Domenico Scarlatti
bq it op: Alessandro Scarlatti
bq de: Georg Philipp Telemann | Telemann
bq fr op: Jean-Philippe Rameau | Rameau
bq fr op: Jean-Baptiste Lully | Lully
bq fr: Francois Couperin | Couperin
bq de: Johann Pachelbel | Pachelbel
bq it: Tomaso Albinoni | Albinoni
bq de: Dieterich Buxtehude | Buxtehude
bq it op: Giovanni Battista Pergolesi | Pergolesi
bq it f: Barbara Strozzi | Strozzi
bq fr f: Elisabeth Jacquet de La Guerre
# Classical era
cl de op: Wolfgang Amadeus Mozart | Mozart
cl de: Joseph Haydn | Haydn
cl rom de: Ludwig van Beethoven | Beethoven
cl de op: Christoph Willibald Gluck | Gluck
cl it op: Antonio Salieri | Salieri
cl de: Carl Philipp Emanuel Bach | C. P. E. Bach | CPE Bach
cl it: Luigi Boccherini | Boccherini
cl it pn: Muzio Clementi | Clementi
cl de: Johann Nepomuk Hummel | Hummel
# Romantic era
rom de: Franz Schubert | Schubert
rom de: Felix Mendelssohn | Mendelssohn
rom de f: Fanny Mendelssohn | Fanny Hensel
rom de pn: Robert Schumann
rom de pn f: Clara Schumann
rom pn: Frederic Chopin | Chopin
rom pn: Franz Liszt | Liszt
rom de: Johannes Brahms | Brahms
rom de op: Richard Wagner | Wagner
rom de op: Carl Maria von Weber | Weber
rom de op: Engelbert Humperdinck | Humperdinck
rom de: Gustav Mahler | Mahler
rom de: Anton Bruckner | Bruckner
rom de: Johann Strauss II | Johann Strauss
rom md de op: Richard Strauss
rom it op: Giuseppe Verdi | Verdi
rom it op: Giacomo Puccini | Puccini
rom it op: Gioachino Rossini | Rossini
rom it op: Gaetano Donizetti | Donizetti
rom it op: Vincenzo Bellini | Bellini
rom it op: Ruggero Leoncavallo | Leoncavallo
rom it op: Pietro Mascagni | Mascagni
rom it: Niccolo Paganini | Paganini
rom fr: Hector Berlioz | Berlioz
rom fr op: Georges Bizet | Bizet
rom fr op: Charles Gounod | Gounod
rom fr: Camille Saint-Saens | Saint-Saens
rom fr op: Jules Massenet | Massenet
rom fr: Gabriel Faure | Faure
rom fr op: Jacques Offenbach | Offenbach
rom fr op: Leo Delibes | Delibes
rom fr f: Cecile Chaminade | Chaminade
rom ru op: Pyotr Ilyich Tchaikovsky | Tchaikovsky
rom ru op mh: Modest Mussorgsky | Mussorgsky
rom ru op mh: Nikolai Rimsky-Korsakov | Rimsky-Korsakov
rom ru op mh: Alexander Borodin | Borodin
rom ru mh: Mily Balakirev | Balakirev
rom ru mh: Cesar Cui | Cui
rom ru pn: Sergei Rachmaninoff | Rachmaninov | Rachmaninoff
rom: Antonin Dvorak | Dvorak
rom op: Bedrich Smetana | Smetana
rom: Edvard Grieg | Grieg
rom: Jean Sibelius | Sibelius
rom uk: Edward Elgar | Elgar
rom uk op: Arthur Sullivan | Sullivan
rom: Isaac Albeniz | Albeniz
rom: Enrique Granados | Granados
rom us f: Amy Beach
# 20th century and later
md fr pn: Claude Debussy | Debussy
md fr: Maurice Ravel | Ravel
md fr pn: Erik Satie | Satie
md fr: Olivier Messiaen | Messiaen
md fr: Francis Poulenc | Poulenc
md fr f: Lili Boulanger
md fr f: Nadia Boulanger
md fr f: Germaine Tailleferre | Tailleferre
md ru: Igor Stravinsky | Stravinsky
md ru op: Sergei Prokofiev | Prokofiev
md ru op: Dmitri Shostakovich | Shostakovich
md de: Arnold Schoenberg | Schoenberg
md de op: Alban Berg
md de: Anton Webern | Webern
md: Bela Bartok | Bartok
md: Zoltan Kodaly | Kodaly
md op: Leos Janacek | Janacek
md: Arvo Part
md uk: Gustav Holst | Holst
md uk: Ralph Vaughan Williams | Vaughan Williams
md uk op: Benjamin Britten | Britten
md uk: William Walton
md us op: George Gershwin | Gershwin
md us: Aaron Copland | Copland
md us: Leonard Bernstein | Bernstein
md us: Samuel Barber
md us: Charles Ives | Ives
md us: John Cage
md us op fm: Philip Glass
md us: Steve Reich
md us op: John Adams
md it pn: Ludovico Einaudi | Einaudi
md de uk fm: Max Richter
us pn: Scott Joplin | Joplin
de f: Hildegard of Bingen | Hildegard von Bingen
# Film
fm it: Ennio Morricone | Morricone
fm us: John Williams
fm de us: Hans Zimmer | Zimmer
fm: Howard Shore
fm us: James Horner | Horner
fm us: Danny Elfman | Elfman
fm us: Bernard Herrmann | Herrmann
fm: Max Steiner
fm: Ramin Djawadi | Djawadi
fm: Ludwig Goransson | Goransson
fm fr: Alexandre Desplat | Desplat
fm: Joe Hisaishi | Hisaishi
fm us: Michael Giacchino | Giacchino
fm f: Hildur Gudnadottir
fm uk f: Rachel Portman
fm fr: Yann Tiersen | Tiersen
fm in: A. R. Rahman | AR Rahman | Rahman
fm in: Ilaiyaraaja | Ilayaraja | Ilaiyaraja
fm in: R. D. Burman | RD Burman | Pancham
fm in: S. D. Burman | SD Burman
fm in: Pritam
fm in: Laxmikant-Pyarelal
fm in: Shankar-Jaikishan
fm in: Naushad
fm in: Madan Mohan
fm in: Salil Chowdhury
fm in: M. M. Keeravani | MM Keeravani | Keeravani | MM Kreem
fm in: Anirudh Ravichander | Anirudh
# Indian classical
in: Ravi Shankar
in: Tyagaraja | Thyagaraja
in: Muthuswami Dikshitar | Dikshitar
in: Syama Sastri
in: Purandara Dasa
in: Tansen
in: Amir Khusrau
`;

export const composers = defineCategory({
  slug: "composers",
  name: "Composers",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a composer."],
      ["-de", "Name a composer who isn't German or Austrian."],
      ["rom", "Name a composer who lived in the 1800s (Chopin's time)."],
      ["fr,it,ru,us", "Name a composer from France, Italy, Russia or the US."],
      ["op", "Name a composer known for opera."],
      ["fm", "Name a film composer (like John Williams)."],
      ["bq", "Name a composer from the 1600s or early 1700s (Bach's time)."],
    ],
    [
      ["*", "Name a composer."],
      ["md,fm", "Name a 20th-century (or later) concert composer or a film composer."],
      ["uk,us,in", "Name a British, American or Indian composer."],
      ["fm", "Name a film composer."],
      ["-rom", "Name a composer who didn't write mainly in the 1800s."],
      ["pn", "Name a composer known for piano music (like Chopin)."],
      ["f", "Name a woman composer."],
    ],
    [
      ["*", "Name a composer."],
      ["de,ru,us", "Name a composer from Germany, Austria, Russia or the US."],
      ["-de", "Name a composer who isn't German or Austrian."],
      ["md", "Name a 20th-century (or later) concert composer."],
      ["rom", "Name a composer who lived in the 1800s (Chopin's time)."],
      ["pn", "Name a composer known for piano music (like Chopin)."],
      ["cl", "Name a composer from Mozart's time (like Haydn)."],
    ],
  ],
});
