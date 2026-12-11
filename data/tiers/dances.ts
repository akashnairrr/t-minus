// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[dances-1 #1] Name a dance or dance style.
uncommon: Kabuki | Noh | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Kuchipudi | Popping | Irish Dance | Yakshagana | Dabke | Fandango | Tinikling | Dandiya Raas | Theyyam | Square Dance | Jive | Jitterbug | Odissi | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Bhangra | Electric Slide | Mohiniyattam | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Bihu | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Ghoomar | Locking | Bourree | Sattriya | Hustle | Hornpipe | Kuduro | Sirtaki | Danzon | Running Man | Bolero | Harlem Shake | Pole Dance
rare: Lavani | Butoh | Bon Odori | Crip Walk | Kalbelia | Chhau | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Dollu Kunitha | Balboa | Boogie-woogie | Sardana | Fugdi | Karakattam | East Coast Swing | Legong | Giddha | Adumu | Sevillanas | Bunny Hop | Azonto | Cheraw | Oppana | Yangge | Turfing | Nati | Sabar | Gotipua | Eskista | Jota | Kolattam | Jaipongan | Kummi | Puli Kali | Saman | Pantsula | Tutting | Muineira | Hojagiri | Manipuri | Lyrical | Forro | Koli | Rouf | Fan Dance | Clog Dance | Landler | House Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-1 #2] Name a dance that isn't Indian.
uncommon: Kabuki | Noh | Chicken Dance | Cha-cha-cha | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Popping | Irish Dance | Dabke | Fandango | Tinikling | Square Dance | Jive | Jitterbug | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Locking | Bourree | Hustle | Bolero | Harlem Shake | Pole Dance
rare: Butoh | Bon Odori | Crip Walk | Hornpipe | Kuduro | Sirtaki | Danzon | Running Man | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Balboa | Boogie-woogie | Sardana | East Coast Swing | Legong | Adumu | Sevillanas | Bunny Hop | Azonto | Yangge | Turfing | Sabar | Eskista | Jota | Jaipongan | Saman | Pantsula | Tutting | Muineira | Lyrical | Forro | Fan Dance | Clog Dance | Landler | House Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-1 #3] Name a Latin American, swing or street dance.
uncommon: Lindy Hop | Bachata | Cha-cha-cha | Krump | Zumba | Popping | Jive | Jitterbug | Conga | Waacking | Rumba | West Coast Swing | Zouk | Lambada | Mambo | Bolero
rare: Crip Walk | Merengue | Locking | Danzon | Jookin | Balboa | Boogie-woogie | East Coast Swing | Turfing | Tutting | Forro | House Dance

[dances-1 #4] Name an Indian dance.
uncommon: Dandiya Raas | Theyyam | Odissi | Bhangra | Mohiniyattam | Bihu | Ghoomar | Sattriya | Kalbelia | Chhau | Dollu Kunitha | Fugdi | Karakattam
rare: Lavani | Giddha | Cheraw | Oppana | Nati | Gotipua | Kolattam | Kummi | Puli Kali | Hojagiri | Manipuri | Koli | Rouf

[dances-1 #5] Name a ballroom dance, a historical court dance or a dance craze.
uncommon: Hokey Cokey | Foxtrot | Floss | Jive | Conga | Robot | Minuet | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Quadrille | Pavane | Gavotte | Harlem Shake
rare: Lambada | Allemande | Polonaise | Nae Nae | Quickstep | Bourree | Hustle | Running Man | Galliard | Courante | Bunny Hop

[dances-2 #1] Name a dance or dance style.
uncommon: Kabuki | Noh | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Kuchipudi | Popping | Irish Dance | Yakshagana | Dabke | Fandango | Tinikling | Dandiya Raas | Theyyam | Square Dance | Jive | Jitterbug | Odissi | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Bhangra | Electric Slide | Mohiniyattam | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Bihu | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Ghoomar | Locking | Bourree | Sattriya | Hustle | Hornpipe | Kuduro | Sirtaki | Danzon | Running Man | Bolero | Harlem Shake | Pole Dance
rare: Lavani | Butoh | Bon Odori | Crip Walk | Kalbelia | Chhau | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Dollu Kunitha | Balboa | Boogie-woogie | Sardana | Fugdi | Karakattam | East Coast Swing | Legong | Giddha | Adumu | Sevillanas | Bunny Hop | Azonto | Cheraw | Oppana | Yangge | Turfing | Nati | Sabar | Gotipua | Eskista | Jota | Kolattam | Jaipongan | Kummi | Puli Kali | Saman | Pantsula | Tutting | Muineira | Hojagiri | Manipuri | Lyrical | Forro | Koli | Rouf | Fan Dance | Clog Dance | Landler | House Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-2 #2] Name a dance that isn't European folk or Indian.
uncommon: Kabuki | Noh | Paso Doble | Tap Dance | Line Dance | Chicken Dance | Cha-cha-cha | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Hula | Floss | Popping | Dabke | Tinikling | Square Dance | Jive | Jitterbug | Conga | Modern Dance | Robot | Minuet | Limbo | Waacking | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Nae Nae | Merengue | Kecak | Quickstep | Bolero | Harlem Shake | Pole Dance
rare: Butoh | Bon Odori | Crip Walk | Locking | Bourree | Hustle | Kuduro | Danzon | Running Man | Galliard | Zaouli | Apsara Dance | Ndombolo | Courante | Jookin | Balboa | Boogie-woogie | East Coast Swing | Legong | Adumu | Bunny Hop | Azonto | Yangge | Turfing | Sabar | Eskista | Jaipongan | Saman | Pantsula | Tutting | Lyrical | Forro | Fan Dance | House Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-2 #3] Name an African, East or Southeast Asian, or Latin American dance.
uncommon: Kabuki | Noh | Zumba | Tinikling | Conga | Rumba | Dragon Dance | Zouk | Kizomba | Lambada | Mambo | Merengue | Kecak | Kuduro | Danzon | Zaouli | Apsara Dance | Ndombolo | Bolero | Legong
rare: Butoh | Bon Odori | Adumu | Azonto | Yangge | Sabar | Eskista | Jaipongan | Saman | Pantsula | Forro | Fan Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance

[dances-2 #4] Name a European folk dance, a Spanish dance or a historical court dance.
uncommon: Minuet | Hopak | Sarabande | Jig | Quadrille | Pavane | Gavotte | Allemande | Polonaise | Schuhplattler | Reel | Bourree | Hornpipe | Sirtaki | Bolero
rare: Galliard | Highland Dance | Courante | Sardana | Sevillanas | Jota | Muineira | Clog Dance | Landler | Sword Dance | Maypole Dance

[dances-2 #5] Name a ballroom dance, a historical court dance or a dance craze.
uncommon: Hokey Cokey | Foxtrot | Floss | Jive | Conga | Robot | Minuet | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Quadrille | Pavane | Gavotte | Harlem Shake
rare: Lambada | Allemande | Polonaise | Nae Nae | Quickstep | Bourree | Hustle | Running Man | Galliard | Courante | Bunny Hop

[dances-3 #1] Name a dance or dance style.
uncommon: Kabuki | Noh | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Kuchipudi | Popping | Irish Dance | Yakshagana | Dabke | Fandango | Tinikling | Dandiya Raas | Theyyam | Square Dance | Jive | Jitterbug | Odissi | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Bhangra | Electric Slide | Mohiniyattam | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Bihu | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Ghoomar | Locking | Bourree | Sattriya | Hustle | Hornpipe | Kuduro | Sirtaki | Danzon | Running Man | Bolero | Harlem Shake | Pole Dance
rare: Lavani | Butoh | Bon Odori | Crip Walk | Kalbelia | Chhau | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Dollu Kunitha | Balboa | Boogie-woogie | Sardana | Fugdi | Karakattam | East Coast Swing | Legong | Giddha | Adumu | Sevillanas | Bunny Hop | Azonto | Cheraw | Oppana | Yangge | Turfing | Nati | Sabar | Gotipua | Eskista | Jota | Kolattam | Jaipongan | Kummi | Puli Kali | Saman | Pantsula | Tutting | Muineira | Hojagiri | Manipuri | Lyrical | Forro | Koli | Rouf | Fan Dance | Clog Dance | Landler | House Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-3 #2] Name an Indian dance.
uncommon: Dandiya Raas | Theyyam | Odissi | Bhangra | Mohiniyattam | Bihu | Ghoomar | Sattriya | Kalbelia | Chhau | Dollu Kunitha | Fugdi | Karakattam
rare: Lavani | Giddha | Cheraw | Oppana | Nati | Gotipua | Kolattam | Kummi | Puli Kali | Hojagiri | Manipuri | Koli | Rouf

[dances-3 #3] Name an African, East or Southeast Asian, or Latin American dance.
uncommon: Kabuki | Noh | Zumba | Tinikling | Conga | Rumba | Dragon Dance | Zouk | Kizomba | Lambada | Mambo | Merengue | Kecak | Kuduro | Danzon | Zaouli | Apsara Dance | Ndombolo | Bolero | Legong
rare: Butoh | Bon Odori | Adumu | Azonto | Yangge | Sabar | Eskista | Jaipongan | Saman | Pantsula | Forro | Fan Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance

[dances-3 #4] Name a dance that isn't Indian.
uncommon: Kabuki | Noh | Chicken Dance | Cha-cha-cha | Lion Dance | Krump | Zumba | Hokey Cokey | Foxtrot | Tarantella | Hula | Floss | Mazurka | Popping | Irish Dance | Dabke | Fandango | Tinikling | Square Dance | Jive | Jitterbug | Hora | Conga | Modern Dance | Robot | Minuet | Hopak | Limbo | Waacking | Electric Slide | Dougie | Sarabande | Rumba | The Twist | Viennese Waltz | Dragon Dance | West Coast Swing | Zouk | Jazz Dance | Jig | Quadrille | Pavane | Kizomba | Gavotte | Lambada | Mambo | Allemande | Polonaise | Nae Nae | Schuhplattler | Merengue | Kecak | Quickstep | Reel | Locking | Bourree | Hustle | Bolero | Harlem Shake | Pole Dance
rare: Butoh | Bon Odori | Crip Walk | Hornpipe | Kuduro | Sirtaki | Danzon | Running Man | Galliard | Zaouli | Highland Dance | Apsara Dance | Ndombolo | Courante | Jookin | Balboa | Boogie-woogie | Sardana | East Coast Swing | Legong | Adumu | Sevillanas | Bunny Hop | Azonto | Yangge | Turfing | Sabar | Eskista | Jota | Jaipongan | Saman | Pantsula | Tutting | Muineira | Lyrical | Forro | Fan Dance | Clog Dance | Landler | House Dance | Sword Dance | Maypole Dance | Gumboot Dance | Gwara Gwara | Coupe-decale | Barong Dance | Contra Dance

[dances-3 #5] Name a Latin American, swing or street dance.
uncommon: Lindy Hop | Bachata | Cha-cha-cha | Krump | Zumba | Popping | Jive | Jitterbug | Conga | Waacking | Rumba | West Coast Swing | Zouk | Lambada | Mambo | Bolero
rare: Crip Walk | Merengue | Locking | Danzon | Jookin | Balboa | Boogie-woogie | East Coast Swing | Turfing | Tutting | Forro | House Dance
`;
export default tiers;
