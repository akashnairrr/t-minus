import { defineCategory } from "./build";
import tiers from "../tiers/dances";

// Tags: bl = ballroom, lb = International Latin ballroom (5), sd = International Standard ballroom (5),
// la = Latin American, sw = swing, st = street dance, in = Indian, ic = Indian classical (8 recognised),
// if = Indian folk, eu = European folk, es = Spanish, ui = British or Irish, af = African,
// hs = historical court dance, fd = dance craze or viral dance, ea = East or Southeast Asian
const data = `
# Ballroom
bl sd: Waltz
bl sd: Viennese Waltz
bl sd: Foxtrot
bl sd: Quickstep
bl sd la: Tango | Argentine Tango
bl lb la: Cha-cha-cha | Cha-cha
bl lb la: Rumba
bl lb la: Samba
bl lb: Paso Doble
bl lb sw: Jive
# Latin
la: Salsa
la: Bachata
la: Merengue
la: Mambo
la: Cumbia
la fd: Lambada
la: Zouk
la: Forro
la: Capoeira
la: Danzon
la: Zumba
la fd: Conga
la es: Bolero
# Swing
sw: Lindy Hop
sw fd: Charleston
sw: Jitterbug
sw: East Coast Swing
sw: West Coast Swing
sw: Balboa
sw: Boogie-woogie
# Street
st: Breakdancing | Breaking | B-boying
st: Popping
st: Locking
st: Krump | Krumping
st: Hip Hop Dance | Hip-hop
st: House Dance
st: Voguing | Vogue
st: Waacking | Whacking
st: Tutting
st: Turfing
st: Crip Walk | C-Walk
st: Jookin
st: Twerking | Twerk
st: Dancehall
# Stage
Ballet
Contemporary | Contemporary Dance
Modern Dance
Jazz Dance
Tap Dance | Tap
Lyrical
Burlesque
Can-can
Pole Dance | Pole Dancing
Belly Dance | Raqs Sharqi
Dabke | Dabka
# Indian
in ic: Bharatanatyam
in ic: Kathak
in ic: Kathakali
in ic: Kuchipudi
in ic: Odissi
in ic: Sattriya
in ic: Manipuri
in ic: Mohiniyattam
in if: Bhangra
in if: Giddha
in if: Garba
in if: Dandiya Raas | Dandiya
in if: Ghoomar
in if: Kalbelia
in if: Lavani
in if: Bihu
in if: Chhau
in if: Yakshagana
in if: Theyyam
in if: Koli
in if: Dollu Kunitha
in if: Rouf
in if: Nati
in if: Cheraw | Bamboo Dance
in if: Karakattam
in if: Kolattam
in if: Gotipua
in if: Fugdi
in if: Hojagiri
in if: Kummi
in if: Oppana
in if: Puli Kali
in: Bollywood Dance | Bollywood
# European
eu: Polka
eu: Mazurka
eu hs: Polonaise
eu: Hopak | Gopak
eu: Hora
eu: Sirtaki | Zorba
eu: Tarantella
eu es: Flamenco
eu es: Sevillanas
eu es: Jota
eu es: Sardana
eu es: Fandango
eu es: Muineira
eu ui: Irish Dance | Irish Step Dance | Step Dance
eu ui: Highland Dance | Highland Fling
eu ui: Sword Dance
eu ui: Morris Dance | Morris Dancing
eu ui: Clog Dance | Clogging
eu ui: Ceilidh
eu ui: Jig
eu ui: Reel
eu ui: Hornpipe
eu ui: Maypole Dance
eu: Schuhplattler
eu: Landler
# Court dances
hs: Minuet
hs: Gavotte
hs: Quadrille
hs: Bourree
hs: Pavane
hs: Galliard
hs: Allemande
hs: Sarabande
hs: Courante
# African
af: Gumboot Dance
af: Pantsula
af: Azonto
af: Ndombolo
af: Kuduro
af: Kizomba
af: Gwara Gwara
af: Adumu | Maasai Jumping Dance
af: Eskista
af: Coupe-decale
af: Sabar
af: Zaouli
# East and Southeast Asian
ea: Butoh
ea: Kabuki
ea: Noh
ea: Bon Odori
ea: Lion Dance
ea: Dragon Dance
ea: Fan Dance | Buchaechum
ea: Kecak
ea: Legong
ea: Barong Dance
ea: Saman
ea: Jaipongan
ea: Tinikling
ea: Apsara Dance
ea: Yangge
# Elsewhere
Square Dance
Line Dance | Line Dancing
Contra Dance
Hula
Haka
Limbo
fd: Macarena
fd: The Twist | Twist
fd: Hustle
fd: Hokey Cokey | Hokey Pokey
fd: Chicken Dance
fd: Bunny Hop
fd: Electric Slide
fd: Cha Cha Slide
fd: Floss
fd: Moonwalk
fd: Robot
fd: Running Man
fd: Dougie
fd: Nae Nae
fd: Gangnam Style
fd: Harlem Shake
`;

export const dances = defineCategory({
  slug: "dances",
  name: "Dances",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a dance or dance style."],
      ["-in", "Name a dance that isn't Indian."],
      ["la,sw,st", "Name a Latin American, swing or street dance."],
      ["in,af,ea", "Name a dance from India, Africa or East Asia."],
      ["bl,hs,fd", "Name a ballroom dance, a historical court dance or a dance craze."],
      ["la", "Name a Latin dance (like salsa or tango)."],
      ["sw", "Name a swing dance."],
    ],
    [
      ["*", "Name a dance or dance style."],
      ["-eu -in", "Name a dance that isn't European folk or Indian."],
      ["af,ea,la", "Name an African, East or Southeast Asian, or Latin American dance."],
      ["eu,es,hs", "Name a European folk dance (flamenco counts) or a historical court dance."],
      ["bl,hs,fd", "Name a ballroom dance, a historical court dance or a dance craze."],
      ["st", "Name a street dance style."],
      ["bl", "Name a ballroom dance (like the waltz or the foxtrot)."],
    ],
    [
      ["*", "Name a dance or dance style."],
      ["in,af,es", "Name a dance from India, Africa or Spain."],
      ["af,ea,la", "Name an African, East or Southeast Asian, or Latin American dance."],
      ["-in", "Name a dance that isn't Indian."],
      ["la,sw,st", "Name a Latin American, swing or street dance."],
      ["la", "Name a Latin dance (like salsa or tango)."],
      ["bl", "Name a ballroom dance."],
    ],
  ],
});
