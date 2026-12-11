// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[dances-1 #1] Name a dance or dance style.
uncommon: Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Kuchipudi | Popping | Tutting | Irish Dance | Yakshagana | Dabke | Fandango | Tinikling | Dandiya Raas | Theyyam | Square Dance | Jive | Jitterbug | Odissi | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Bhangra | Electric Slide | Mohiniyattam | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Bihu | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Ghoomar | Locking | Bourree | Sattriya | Hustle | Hornpipe | Kuduro | Sirtaki | Danzon
rare: Running Man | Kalbelia | Chhau | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Dollu Kunitha | Bolero | Balboa | Boogie-woogie | Sardana | Fugdi | Karakattam | East Coast Swing | Legong | Giddha | Adumu | Sevillanas | Bunny Hop | Azonto | Cheraw | Oppana | Yangge | Turfing | Nati | Sabar | Gotipua | Eskista | Jota | Kolattam | Jaipongan | Samba | Kummi | Puli Kali | Saman | Pantsula | Muineira | Hojagiri | Harlem Shake | Manipuri | Lyrical | Forro | Koli | Rouf | Fan Dance | Clog Dance | Landler | House Dance | Pole Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-1 #2] Name a dance that isn't Indian.
uncommon: Chicken Dance | Cha-cha-cha | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Popping | Tutting | Irish Dance | Dabke | Fandango | Tinikling | Square Dance | Jive | Jitterbug | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Locking | Bourree
rare: Hustle | Hornpipe | Kuduro | Sirtaki | Danzon | Running Man | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Bolero | Balboa | Boogie-woogie | Sardana | East Coast Swing | Legong | Adumu | Sevillanas | Bunny Hop | Azonto | Yangge | Turfing | Sabar | Eskista | Jota | Jaipongan | Samba | Saman | Pantsula | Muineira | Harlem Shake | Lyrical | Forro | Fan Dance | Clog Dance | Landler | House Dance | Pole Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-1 #3] Name a Latin American, swing or street dance.
uncommon: Lindy Hop | Crip Walk | Bachata | Cha-cha-cha | Krump | Zumba | Popping | Tutting | Jive | Jitterbug | Conga | Waacking | Rumba | West Coast Swing | Zouk | Lambada
rare: Mambo | Merengue | Locking | Danzon | Jookin | Bolero | Balboa | Boogie-woogie | East Coast Swing | Turfing | Samba | Forro | House Dance

[dances-1 #4] Name an Indian dance.
uncommon: Dandiya Raas | Theyyam | Odissi | Bhangra | Mohiniyattam | Bihu | Ghoomar | Sattriya | Kalbelia | Chhau | Dollu Kunitha | Fugdi | Karakattam
rare: Giddha | Cheraw | Oppana | Nati | Gotipua | Kolattam | Kummi | Puli Kali | Hojagiri | Manipuri | Koli | Rouf

[dances-1 #5] Name a ballroom dance, a historical court dance or a dance craze.
uncommon: Hokey Cokey | Foxtrot | Floss | Jive | Conga | Robot | Minuet | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Quadrille | Pavane | Gavotte
rare: Lambada | Allemande | Polonaise | Nae Nae | Quickstep | Bourree | Hustle | Running Man | Galliard | Courante | Bunny Hop | Samba | Harlem Shake

[dances-2 #1] Name a dance or dance style.
uncommon: Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Kuchipudi | Popping | Tutting | Irish Dance | Yakshagana | Dabke | Fandango | Tinikling | Dandiya Raas | Theyyam | Square Dance | Jive | Jitterbug | Odissi | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Bhangra | Electric Slide | Mohiniyattam | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Bihu | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Ghoomar | Locking | Bourree | Sattriya | Hustle | Hornpipe | Kuduro | Sirtaki | Danzon
rare: Running Man | Kalbelia | Chhau | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Dollu Kunitha | Bolero | Balboa | Boogie-woogie | Sardana | Fugdi | Karakattam | East Coast Swing | Legong | Giddha | Adumu | Sevillanas | Bunny Hop | Azonto | Cheraw | Oppana | Yangge | Turfing | Nati | Sabar | Gotipua | Eskista | Jota | Kolattam | Jaipongan | Samba | Kummi | Puli Kali | Saman | Pantsula | Muineira | Hojagiri | Harlem Shake | Manipuri | Lyrical | Forro | Koli | Rouf | Fan Dance | Clog Dance | Landler | House Dance | Pole Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-2 #2] Name a dance that isn't European folk or Indian.
uncommon: Paso Doble | Tap Dance | Line Dance | Chicken Dance | Cha-cha-cha | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Hula | Floss | Popping | Tutting | Dabke | Tinikling | Square Dance | Jive | Jitterbug | Conga | Modern Dance | Robot | Minuet | Limbo | Waacking | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Nae Nae | Merengue | Kecak
rare: Quickstep | Locking | Bourree | Hustle | Kuduro | Danzon | Running Man | Galliard | Zaouli | Apsara Dance | Ndombolo | Courante | Jookin | Bolero | Balboa | Boogie-woogie | East Coast Swing | Legong | Adumu | Bunny Hop | Azonto | Yangge | Turfing | Sabar | Eskista | Jaipongan | Samba | Saman | Pantsula | Harlem Shake | Lyrical | Forro | Fan Dance | House Dance | Pole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-2 #3] Name an African, East or Southeast Asian, or Latin American dance.
uncommon: Zumba | Tinikling | Conga | Rumba | Dragon Dance | Zouk | Kizomba | Lambada | Mambo | Merengue | Kecak | Kuduro | Danzon | Zaouli | Apsara Dance | Ndombolo | Bolero | Legong
rare: Adumu | Azonto | Yangge | Sabar | Eskista | Jaipongan | Samba | Saman | Pantsula | Forro | Fan Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance

[dances-2 #4] Name a European folk dance, a Spanish dance or a historical court dance.
uncommon: Minuet | Hopak | Sarabande | Jig | Quadrille | Pavane | Gavotte | Allemande | Polonaise | Schuhplattler | Reel | Bourree | Hornpipe | Sirtaki
rare: Galliard | Highland Dance | Courante | Bolero | Sardana | Sevillanas | Jota | Muineira | Clog Dance | Landler | Sword Dance | Maypole Dance

[dances-2 #5] Name a ballroom dance, a historical court dance or a dance craze.
uncommon: Hokey Cokey | Foxtrot | Floss | Jive | Conga | Robot | Minuet | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Quadrille | Pavane | Gavotte
rare: Lambada | Allemande | Polonaise | Nae Nae | Quickstep | Bourree | Hustle | Running Man | Galliard | Courante | Bunny Hop | Samba | Harlem Shake

[dances-3 #1] Name a dance or dance style.
uncommon: Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Kuchipudi | Popping | Tutting | Irish Dance | Yakshagana | Dabke | Fandango | Tinikling | Dandiya Raas | Theyyam | Square Dance | Jive | Jitterbug | Odissi | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Bhangra | Electric Slide | Mohiniyattam | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Bihu | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Ghoomar | Locking | Bourree | Sattriya | Hustle | Hornpipe | Kuduro | Sirtaki | Danzon
rare: Running Man | Kalbelia | Chhau | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Dollu Kunitha | Bolero | Balboa | Boogie-woogie | Sardana | Fugdi | Karakattam | East Coast Swing | Legong | Giddha | Adumu | Sevillanas | Bunny Hop | Azonto | Cheraw | Oppana | Yangge | Turfing | Nati | Sabar | Gotipua | Eskista | Jota | Kolattam | Jaipongan | Samba | Kummi | Puli Kali | Saman | Pantsula | Muineira | Hojagiri | Harlem Shake | Manipuri | Lyrical | Forro | Koli | Rouf | Fan Dance | Clog Dance | Landler | House Dance | Pole Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-3 #2] Name an Indian dance.
uncommon: Dandiya Raas | Theyyam | Odissi | Bhangra | Mohiniyattam | Bihu | Ghoomar | Sattriya | Kalbelia | Chhau | Dollu Kunitha | Fugdi | Karakattam
rare: Giddha | Cheraw | Oppana | Nati | Gotipua | Kolattam | Kummi | Puli Kali | Hojagiri | Manipuri | Koli | Rouf

[dances-3 #3] Name an African, East or Southeast Asian, or Latin American dance.
uncommon: Zumba | Tinikling | Conga | Rumba | Dragon Dance | Zouk | Kizomba | Lambada | Mambo | Merengue | Kecak | Kuduro | Danzon | Zaouli | Apsara Dance | Ndombolo | Bolero | Legong
rare: Adumu | Azonto | Yangge | Sabar | Eskista | Jaipongan | Samba | Saman | Pantsula | Forro | Fan Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance

[dances-3 #4] Name a dance that isn't Indian.
uncommon: Chicken Dance | Cha-cha-cha | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Popping | Tutting | Irish Dance | Dabke | Fandango | Tinikling | Square Dance | Jive | Jitterbug | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Locking | Bourree
rare: Hustle | Hornpipe | Kuduro | Sirtaki | Danzon | Running Man | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Bolero | Balboa | Boogie-woogie | Sardana | East Coast Swing | Legong | Adumu | Sevillanas | Bunny Hop | Azonto | Yangge | Turfing | Sabar | Eskista | Jota | Jaipongan | Samba | Saman | Pantsula | Muineira | Harlem Shake | Lyrical | Forro | Fan Dance | Clog Dance | Landler | House Dance | Pole Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-3 #5] Name a Latin American, swing or street dance.
uncommon: Lindy Hop | Crip Walk | Bachata | Cha-cha-cha | Krump | Zumba | Popping | Tutting | Jive | Jitterbug | Conga | Waacking | Rumba | West Coast Swing | Zouk | Lambada
rare: Mambo | Merengue | Locking | Danzon | Jookin | Bolero | Balboa | Boogie-woogie | East Coast Swing | Turfing | Samba | Forro | House Dance
`;
export default tiers;
