import { defineCategory } from "./build";
import tiers from "../tiers/music-genres";

// Tags: rk = rock style, mt = metal style, el = electronic, hh = hip hop style, jz = jazz style,
// la = Latin American, br = Brazilian, ca = Caribbean, af = African, in = Indian, fk = folk or country style,
// ea = East Asian pop or rock, us = began in the US, uk = began in the UK
const data = `
# Rock
rk us: Rock and Roll | Rock n Roll | Rock 'n' Roll
rk: Rock
rk us uk: Punk | Punk Rock
rk us: Grunge
rk: Indie Rock | Indie
rk us: Alternative Rock | Alt Rock | Alternative
rk: Hard Rock
rk uk: Progressive Rock | Prog Rock | Prog
rk: Psychedelic Rock | Psych Rock
rk uk: Glam Rock
rk uk: Britpop
rk uk: Shoegaze
rk us: Emo
rk uk: Post-punk
rk us: Garage Rock
rk us: Surf Rock
rk us: Rockabilly
rk us: Pop Punk
rk fk: Folk Rock
rk: Blues Rock
rk: Soft Rock
rk: Math Rock
rk: Krautrock
rk: Post-rock
rk: Stoner Rock
rk us: Southern Rock
rk uk: New Wave
rk in: Sufi Rock
# Metal
mt rk uk: Heavy Metal | Metal
mt us: Thrash Metal | Thrash
mt us: Death Metal
mt: Black Metal
mt: Doom Metal
mt: Power Metal
mt us: Nu Metal
mt us: Metalcore
mt us: Glam Metal | Hair Metal
mt: Speed Metal
mt: Symphonic Metal
mt: Folk Metal
mt: Djent
mt uk: Grindcore
mt: Sludge Metal
mt: Progressive Metal | Prog Metal
mt: Industrial Metal
mt: Gothic Metal
mt: Deathcore
# Electronic
el us: Techno
el us: House
el us: Deep House
el us: Acid House
el: Trance
el in: Goa Trance | Psytrance | Psychedelic Trance
el uk: Drum and Bass | Drum n Bass | DnB
el uk: Dubstep
el uk: UK Garage | Garage
el uk: Jungle
el uk: Trip Hop
el uk: Synth-pop | Synthpop
el: Ambient
el us: Electro
el: EDM | Electronic Dance Music
el: Hardstyle
el: Synthwave
el: Breakbeat
el: Eurodance
el: Eurobeat
el: IDM
el: Chiptune
el: Vaporwave
el: Downtempo
el: Gabber
el: Industrial
el: Moombahton
el: Future Bass
el: Hyperpop
el: Electropop
el af: Amapiano
el af: Gqom
el af: Afro House
el hh: Lo-fi | Lo-fi Hip Hop
# Hip hop
hh us: Hip Hop | Rap
hh us: Trap
hh us uk: Drill | UK Drill
hh uk el: Grime
hh us: Boom Bap
hh us: Gangsta Rap
hh us: Crunk
hh: Conscious Hip Hop | Conscious Rap
hh: Mumble Rap
hh us: G-funk
hh: Phonk
hh: Emo Rap
hh: Cloud Rap
hh us: Chopped and Screwed
hh us: Bounce
hh us: Hyphy
hh jz: Jazz Rap
hh in: Desi Hip Hop
hh in: Gully Rap
# Jazz
jz us: Jazz
jz us: Bebop | Bop
jz us: Swing
jz us: Cool Jazz
jz us: Free Jazz
jz us: Hard Bop
jz: Jazz Fusion | Fusion
jz: Smooth Jazz
jz uk: Acid Jazz
jz us: Big Band
jz us: Dixieland | Trad Jazz
jz us: Ragtime
jz us: Stride
jz la: Latin Jazz
jz la br: Bossa Nova
jz: Gypsy Jazz | Jazz Manouche
jz: Modal Jazz
jz af: Ethio-jazz
jz el: Nu Jazz
jz: Post-bop
# Latin
la ca: Salsa
la ca: Reggaeton
la ca: Bachata
la ca: Merengue
la: Cumbia
la: Tango
la br: Samba
la ca: Mambo
la ca: Cha-cha-cha | Cha-cha
la ca: Rumba
la ca: Son Cubano | Son
la: Bolero
la: Mariachi
la: Ranchera
la: Norteno
la: Banda
la us: Tejano
la br: Forro
la br: MPB | Musica Popular Brasileira
la br: Funk Carioca | Baile Funk | Brazilian Funk
la br: Axe
la br: Sertanejo
la br: Lambada
la br: Choro
la br: Tropicalia
la: Vallenato
la: Corridos
la: Latin Pop
la ca: Bomba
# Caribbean
ca: Reggae
ca: Ska
ca: Dancehall
ca: Rocksteady
ca: Dub
ca: Mento
ca: Calypso
ca: Soca
ca: Zouk
ca: Kompa | Konpa
ca: Chutney
# African
af: Afrobeats | Afrobeat
af: Highlife
af: Juju
af: Fuji
af: Soukous
af: Mbalax
af: Kwaito
af: Bongo Flava
af: Gnawa
af: Rai
af: Taarab
af: Benga
af: Chimurenga
af: Coupe-decale
af: Makossa
af: Mbaqanga
af: Isicathamiya
af: Desert Blues
af: Kizomba
af: Kuduro
af: Semba
af: Morna
af: Marrabenta
# Indian
in: Hindustani Classical | Hindustani
in: Carnatic | Carnatic Music
in: Bhangra
in: Qawwali
in: Ghazal
in: Filmi | Bollywood Music | Bollywood
in: Sufi | Sufi Music
in: Bhajan
in: Kirtan
in: Thumri
in: Khayal | Khyal
in: Dhrupad
in: Lavani
in: Baul
in: Indipop | Indi-pop
in: Gaana
in: Garba
in: Rabindra Sangeet
in: Tappa
in: Kuthu
in: Abhang
in: Natya Sangeet
# Folk and country
fk us: Country
fk us: Bluegrass
fk: Folk
fk us: Americana
fk us: Honky-tonk
fk us: Outlaw Country
fk us: Western Swing
fk us: Cajun
fk us: Zydeco
fk: Celtic | Celtic Music
fk: Flamenco
fk: Fado
fk: Rebetiko
fk: Klezmer
fk: Polka
fk: Sea Shanty | Shanty
fk uk: Skiffle
# East Asian
ea: K-pop
ea: J-pop
ea: City Pop
ea: J-rock
ea: Visual Kei
ea: Enka
ea: Anison
ea: C-pop | Mandopop
ea: Cantopop
ea: Trot
# Other
us: Blues
us: Delta Blues
us: Chicago Blues
us: Soul
us: R&B | Rhythm and Blues
us: Funk
us: Disco
us: Motown
us: Gospel
us: Doo-wop
us: Barbershop
us: Neo-soul
us: New Jack Swing
us: Go-go
Pop
Indie Pop
Dream Pop
Art Pop
Europop
Schlager
Chanson
Opera
Classical | Classical Music
Gregorian Chant
Musical Theatre | Show Tunes
A Cappella
`;

export const musicGenres = defineCategory({
  slug: "music-genres",
  name: "Music genres",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a music genre or style."],
      ["us,la,af", "Name a music genre that began in the US, Latin America or Africa."],
      ["rk,mt", "Name a rock or metal style."],
      ["us,uk,in", "Name a music genre that began in the US, the UK or India."],
      ["-us", "Name a music genre that didn't begin in the US."],
      ["ca", "Name a Caribbean music genre (like reggae or calypso)."],
      ["br,ea", "Name a music genre from Brazil, Korea or Japan (like samba or K-pop)."],
    ],
    [
      ["*", "Name a music genre or style."],
      ["-us -uk", "Name a music genre that didn't begin in the US or the UK."],
      ["af,in,ea", "Name an African, Indian or East Asian music genre."],
      ["la,ca,br", "Name a Latin American, Caribbean or Brazilian genre."],
      ["el,hh", "Name an electronic or hip hop style."],
      ["la", "Name a Latin American music genre (like salsa or tango)."],
      ["jz", "Name a jazz style (like bebop or swing)."],
    ],
    [
      ["*", "Name a music genre or style."],
      ["el", "Name an electronic music genre."],
      ["jz,fk", "Name a jazz style or a folk or country style."],
      ["-us", "Name a music genre that didn't begin in the US."],
      ["rk,mt", "Name a rock or metal style."],
      ["fk", "Name a folk or country music style (like bluegrass)."],
      ["ca", "Name a Caribbean music genre (like reggae or calypso)."],
    ],
  ],
});
