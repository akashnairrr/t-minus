import { defineCategory } from "./build";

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
  sets: [
    [
      ["*", "Name a dance or dance style."],
      ["in", "Name an Indian dance."],
      ["bl", "Name a ballroom dance."],
      ["ic", "Name one of India's eight classical dance forms."],
      ["la", "Name a Latin American dance."],
      ["sw", "Name a swing dance."],
      ["st", "Name a street dance style."],
    ],
    [
      ["*", "Name a dance or dance style."],
      ["if", "Name an Indian folk dance."],
      ["fd", "Name a dance craze or viral dance."],
      ["eu", "Name a European folk dance."],
      ["af", "Name an African dance."],
      ["hs", "Name a historical court dance, like the minuet."],
      ["ea", "Name an East or Southeast Asian dance."],
    ],
    [
      ["*", "Name a dance or dance style."],
      ["^t", "Name a dance starting with T."],
      ["bl", "Name a ballroom dance."],
      ["lb", "Name one of the five International Latin ballroom dances."],
      ["sd", "Name one of the five International Standard ballroom dances."],
      ["es", "Name a Spanish dance."],
      ["ui", "Name a British or Irish dance."],
    ],
  ],
});
