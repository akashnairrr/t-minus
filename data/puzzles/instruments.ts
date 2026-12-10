import { defineCategory } from "./build";

// Tags: st = string, bw = bowed, pl = plucked, ww = woodwind, fl = flute type, rd = reed,
// br = brass, pe = percussion, dr = drum, tn = tuned percussion, kb = keyboard, or = standard
// orchestral woodwind, as = from Asia, cj = from China or Japan, in = from India, af = from Africa
const data = `
# Bowed strings
@ st bw
Violin | Fiddle
Viola
Cello | Violoncello
Double Bass | Contrabass | Upright Bass
as cj: Erhu
as in: Sarangi
as in: Esraj
Hurdy-gurdy
Viola da Gamba | Viol | Gamba
Rebec
Nyckelharpa
as: Morin Khuur | Horsehead Fiddle
Hardanger Fiddle
as: Kamancheh | Kamancha
# Plucked strings
@ st pl
Guitar | Acoustic Guitar | Classical Guitar
Electric Guitar
Bass Guitar | Bass | Electric Bass
Banjo
Mandolin
Harp
Ukulele | Uke
Lute
Zither
Lyre
Balalaika
Bouzouki
Appalachian Dulcimer | Mountain Dulcimer
Autoharp
Charango
Cuatro
Pedal Steel Guitar | Steel Guitar
Twelve-string Guitar | 12-string Guitar
af: Kora
af: Ngoni
as in: Sitar
as in: Sarod
as in: Veena | Vina
as in: Tanpura | Tambura
as in: Ektara
as cj: Pipa
as cj: Guzheng
as cj: Guqin
as cj: Koto
as cj: Shamisen
as cj: Biwa
as: Oud
as: Saz | Baglama
as: Dombra
as: Rubab
as: Gayageum
# Struck strings
@ st
Hammered Dulcimer
as in: Santoor | Santur
as cj: Yangqin
# Woodwinds: flutes
@ ww fl
or: Flute
or: Piccolo
Recorder
Pan Flute | Panpipes | Pan Pipes
Ocarina
as cj: Shakuhachi
as in: Bansuri
Tin Whistle | Penny Whistle
Fife
as: Ney
as cj: Dizi
Quena
# Woodwinds: reeds
@ ww rd
or: Oboe
or: Cor Anglais | English Horn
or: Clarinet
or: Bass Clarinet
or: Bassoon
or: Contrabassoon | Double Bassoon
Saxophone | Sax | Alto Saxophone | Tenor Saxophone
Bagpipes | Bagpipe
as in: Shehnai
as: Duduk
Harmonica | Mouth Organ
Zurna
Bombard
Shawm
Melodica
@ ww
Didgeridoo
# Brass
@ br
Trumpet
Trombone
French Horn | Horn
Tuba
Cornet
Flugelhorn
Euphonium
Sousaphone
Bugle
Baritone Horn
Bass Trombone
Wagner Tuba
Alphorn | Alpenhorn
Conch | Conch Shell
Sackbut
Serpent
# Drums
@ pe dr
Drum Kit | Drum Set | Drums
Snare Drum | Snare
Bass Drum | Kick Drum
Tom-tom | Tom
tn: Timpani | Kettle Drums
Bongos | Bongo
Congas | Conga
Cajon
Bodhran
tn: Steel Drum | Steelpan | Steel Pan
Tambourine
Frame Drum
as in: Tabla
as in: Mridangam
as in: Dhol
as in: Dholak
as in: Kanjira
as cj: Taiko
af: Djembe
af: Talking Drum
as af: Darbuka | Doumbek | Goblet Drum
af: Dundun
Timbales
# Other percussion
@ pe
tn: Xylophone
tn: Marimba
tn: Glockenspiel
tn: Vibraphone | Vibes
tn: Tubular Bells | Chimes
tn: Crotales
tn: Handbells | Handbell
af tn: Kalimba | Mbira | Thumb Piano
af tn: Balafon
tn: Hang | Handpan
Triangle
Cymbals | Cymbal
Gong
Maracas
Castanets
Cowbell
Wood Block | Woodblock
Claves
Guiro
Shaker
Washboard
Cabasa
Rainstick
Spoons
as in: Ghatam
# Keyboards
@ kb
Piano | Grand Piano | Upright Piano
Organ | Pipe Organ
Harpsichord
Clavichord
Synthesizer | Synth
tn: Celesta
Accordion
as in: Harmonium
Electric Piano | Rhodes
Keytar
Hammond Organ
Spinet
Virginal
Fortepiano
Clavinet
@
# Others
Theremin
Kazoo
Jaw Harp | Jew's Harp | Mouth Harp
Musical Saw | Saw
Glass Harmonica
Drum Machine
Sampler
Turntables | Turntable
`;

export const instruments = defineCategory({
  slug: "instruments",
  name: "Musical Instruments",
  data,
  sets: [
    [
      ["*", "Name a musical instrument."],
      ["st", "Name a string instrument."],
      ["pl", "Name a plucked string instrument."],
      ["st as", "Name a string instrument from Asia."],
      ["bw", "Name a bowed string instrument."],
      ["st in", "Name a string instrument from India."],
      ["st cj", "Name a string instrument from China or Japan."],
    ],
    [
      ["*", "Name a musical instrument."],
      ["ww,br", "Name a wind instrument (woodwind or brass)."],
      ["ww", "Name a woodwind instrument."],
      ["br", "Name a brass instrument."],
      ["rd", "Name a reed instrument."],
      ["fl", "Name a flute-type instrument (blown across or into a hole, no reed)."],
      ["or", "Name a woodwind you'd find in a symphony orchestra."],
    ],
    [
      ["*", "Name a musical instrument."],
      ["pe", "Name a percussion instrument."],
      ["dr", "Name a drum."],
      ["pe -dr", "Name a percussion instrument that isn't a drum."],
      ["kb", "Name a keyboard instrument."],
      ["tn", "Name a tuned percussion instrument (one that plays different notes)."],
      ["dr as,af", "Name a drum from Asia or Africa."],
    ],
  ],
});
