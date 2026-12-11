// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[instruments-1 #1] Name a musical instrument.
uncommon: Shamisen | Tuba | Harp | Harmonica | Xylophone | Flugelhorn | Glass Harmonica | Sousaphone | Marimba | Viola da Gamba | Drum Kit | Appalachian Dulcimer | Erhu | Kalimba | Pedal Steel Guitar | Balalaika | Vibraphone | Organ | Timpani | Steel Drum | Tabla | Cornet | Melodica | Guzheng | Koto | Hammered Dulcimer | Pipa | Kora | Harmonium | Bodhran | Clavinet | Nyckelharpa | Djembe | Piccolo | Bugle | Tin Whistle | Castanets | Autoharp | Cajon | Tambourine | Drum Machine | Veena | Snare Drum | Kazoo | Clavichord | Fortepiano | Pan Flute | Guiro | Gong | Guqin | Shakuhachi | Taiko | Bass Clarinet | Fife | Saz | Tanpura | Keytar | Cymbals | Santoor | Duduk | Hang | Morin Khuur | Baritone Horn | Maracas | Bass Drum | Congas | Alphorn
rare: Twelve-string Guitar | Shawm | Triangle | Contrabassoon | Bongos | Biwa | Virginal | Charango | Bansuri | Claves | Sackbut | Sarangi | Sampler | Ney | Mridangam | Sarod | Hardanger Fiddle | Serpent | Rubab | Shehnai | Timbales | Spinet | Talking Drum | Musical Saw | Zurna | Darbuka | Balafon | Gayageum | Electric Piano | Cowbell | Dizi | Washboard | Cuatro | Kamancheh | Dhol | Wagner Tuba | Esraj | Crotales | Bass Trombone | Yangqin | Rainstick | Tom-tom | Dombra | Cabasa | Dholak | Rebec | Ektara | Conch | Quena | Handbells | Ngoni | Kanjira | Ghatam | Bombard | Shaker | Wood Block | Dundun | Spoons | Frame Drum

[instruments-1 #2] Name a string instrument.
uncommon: Lyre | Zither | Viola | Bouzouki | Shamisen | Harp | Viola da Gamba | Appalachian Dulcimer | Erhu | Pedal Steel Guitar | Balalaika | Guzheng | Koto | Hammered Dulcimer | Pipa | Kora | Nyckelharpa | Autoharp | Veena | Guqin | Saz
rare: Tanpura | Santoor | Morin Khuur | Twelve-string Guitar | Biwa | Charango | Sarangi | Sarod | Hardanger Fiddle | Rubab | Gayageum | Cuatro | Kamancheh | Esraj | Yangqin | Dombra | Rebec | Ektara | Ngoni

[instruments-1 #3] Name a plucked string instrument.
uncommon: Lyre | Zither | Bouzouki | Shamisen | Harp | Appalachian Dulcimer | Pedal Steel Guitar | Balalaika | Guzheng | Koto | Pipa | Kora | Autoharp | Veena
rare: Guqin | Saz | Tanpura | Twelve-string Guitar | Biwa | Charango | Sarod | Rubab | Gayageum | Cuatro | Dombra | Ektara | Ngoni

[instruments-1 #4] Name a string or keyboard instrument.
uncommon: Sitar | Lyre | Zither | Viola | Celesta | Bouzouki | Shamisen | Harp | Viola da Gamba | Appalachian Dulcimer | Erhu | Pedal Steel Guitar | Balalaika | Organ | Guzheng | Koto | Hammered Dulcimer | Pipa | Kora | Harmonium | Clavinet | Nyckelharpa | Autoharp | Veena | Clavichord | Fortepiano | Guqin
rare: Saz | Tanpura | Keytar | Santoor | Morin Khuur | Twelve-string Guitar | Biwa | Virginal | Charango | Sarangi | Sarod | Hardanger Fiddle | Rubab | Spinet | Gayageum | Electric Piano | Cuatro | Kamancheh | Esraj | Yangqin | Dombra | Rebec | Ektara | Ngoni

[instruments-1 #5] Name an instrument that doesn't come from Asia.
uncommon: Trombone | Recorder | Lyre | Zither | Viola | Celesta | Bouzouki | Tuba | Harp | Harmonica | Xylophone | Flugelhorn | Glass Harmonica | Sousaphone | Marimba | Viola da Gamba | Drum Kit | Appalachian Dulcimer | Kalimba | Pedal Steel Guitar | Balalaika | Vibraphone | Organ | Timpani | Steel Drum | Cornet | Melodica | Hammered Dulcimer | Kora | Bodhran | Clavinet | Nyckelharpa | Djembe | Piccolo | Bugle | Tin Whistle | Castanets | Autoharp | Cajon | Tambourine | Drum Machine | Snare Drum | Kazoo | Clavichord | Fortepiano | Pan Flute | Guiro | Gong | Bass Clarinet | Fife | Keytar | Cymbals
rare: Hang | Baritone Horn | Maracas | Bass Drum | Congas | Alphorn | Twelve-string Guitar | Shawm | Triangle | Contrabassoon | Bongos | Virginal | Charango | Claves | Sackbut | Sampler | Hardanger Fiddle | Serpent | Timbales | Spinet | Talking Drum | Musical Saw | Zurna | Balafon | Electric Piano | Cowbell | Washboard | Cuatro | Wagner Tuba | Crotales | Bass Trombone | Rainstick | Tom-tom | Cabasa | Rebec | Conch | Quena | Handbells | Ngoni | Bombard | Shaker | Wood Block | Dundun | Spoons | Frame Drum

[instruments-2 #1] Name a musical instrument.
uncommon: Shamisen | Tuba | Harp | Harmonica | Xylophone | Flugelhorn | Glass Harmonica | Sousaphone | Marimba | Viola da Gamba | Drum Kit | Appalachian Dulcimer | Erhu | Kalimba | Pedal Steel Guitar | Balalaika | Vibraphone | Organ | Timpani | Steel Drum | Tabla | Cornet | Melodica | Guzheng | Koto | Hammered Dulcimer | Pipa | Kora | Harmonium | Bodhran | Clavinet | Nyckelharpa | Djembe | Piccolo | Bugle | Tin Whistle | Castanets | Autoharp | Cajon | Tambourine | Drum Machine | Veena | Snare Drum | Kazoo | Clavichord | Fortepiano | Pan Flute | Guiro | Gong | Guqin | Shakuhachi | Taiko | Bass Clarinet | Fife | Saz | Tanpura | Keytar | Cymbals | Santoor | Duduk | Hang | Morin Khuur | Baritone Horn | Maracas | Bass Drum | Congas | Alphorn
rare: Twelve-string Guitar | Shawm | Triangle | Contrabassoon | Bongos | Biwa | Virginal | Charango | Bansuri | Claves | Sackbut | Sarangi | Sampler | Ney | Mridangam | Sarod | Hardanger Fiddle | Serpent | Rubab | Shehnai | Timbales | Spinet | Talking Drum | Musical Saw | Zurna | Darbuka | Balafon | Gayageum | Electric Piano | Cowbell | Dizi | Washboard | Cuatro | Kamancheh | Dhol | Wagner Tuba | Esraj | Crotales | Bass Trombone | Yangqin | Rainstick | Tom-tom | Dombra | Cabasa | Dholak | Rebec | Ektara | Conch | Quena | Handbells | Ngoni | Kanjira | Ghatam | Bombard | Shaker | Wood Block | Dundun | Spoons | Frame Drum

[instruments-2 #2] Name a woodwind or brass instrument.
uncommon: Bagpipes | Trombone | Recorder | Tuba | Harmonica | Flugelhorn | Sousaphone | Cornet | Melodica | Piccolo | Bugle | Tin Whistle | Pan Flute | Shakuhachi | Bass Clarinet | Fife | Duduk | Baritone Horn
rare: Alphorn | Shawm | Contrabassoon | Bansuri | Sackbut | Ney | Serpent | Shehnai | Zurna | Dizi | Wagner Tuba | Bass Trombone | Conch | Quena | Bombard

[instruments-2 #3] Name an instrument that isn't percussion.
uncommon: French Horn | Bagpipes | Trombone | Recorder | Sitar | Lyre | Zither | Viola | Celesta | Bouzouki | Shamisen | Tuba | Harp | Harmonica | Flugelhorn | Glass Harmonica | Sousaphone | Viola da Gamba | Appalachian Dulcimer | Erhu | Pedal Steel Guitar | Balalaika | Organ | Cornet | Melodica | Guzheng | Koto | Hammered Dulcimer | Pipa | Kora | Harmonium | Clavinet | Nyckelharpa | Piccolo | Bugle | Tin Whistle | Autoharp | Drum Machine | Veena | Kazoo | Clavichord | Fortepiano | Pan Flute | Guqin | Shakuhachi | Bass Clarinet | Fife | Saz
rare: Tanpura | Keytar | Santoor | Duduk | Morin Khuur | Baritone Horn | Alphorn | Twelve-string Guitar | Shawm | Contrabassoon | Biwa | Virginal | Charango | Bansuri | Sackbut | Sarangi | Sampler | Ney | Sarod | Hardanger Fiddle | Serpent | Rubab | Shehnai | Spinet | Musical Saw | Zurna | Gayageum | Electric Piano | Dizi | Cuatro | Kamancheh | Wagner Tuba | Esraj | Bass Trombone | Yangqin | Dombra | Rebec | Ektara | Conch | Quena | Ngoni | Bombard

[instruments-2 #4] Name a percussion or keyboard instrument.
uncommon: Tabla | Harmonium | Bodhran | Clavinet | Djembe | Castanets | Cajon | Tambourine | Snare Drum | Clavichord | Fortepiano | Guiro | Gong | Taiko | Keytar | Cymbals | Hang | Maracas | Bass Drum | Congas | Triangle | Bongos | Virginal | Claves | Mridangam
rare: Timbales | Spinet | Talking Drum | Darbuka | Balafon | Electric Piano | Cowbell | Washboard | Dhol | Crotales | Rainstick | Tom-tom | Cabasa | Dholak | Handbells | Kanjira | Ghatam | Shaker | Wood Block | Dundun | Spoons | Frame Drum

[instruments-2 #5] Name an instrument that isn't a string instrument.
uncommon: Glass Harmonica | Sousaphone | Marimba | Drum Kit | Kalimba | Vibraphone | Organ | Timpani | Steel Drum | Tabla | Cornet | Melodica | Harmonium | Bodhran | Clavinet | Djembe | Piccolo | Bugle | Tin Whistle | Castanets | Cajon | Tambourine | Drum Machine | Snare Drum | Kazoo | Clavichord | Fortepiano | Pan Flute | Guiro | Gong | Shakuhachi | Taiko | Bass Clarinet | Fife | Keytar | Cymbals | Duduk | Hang | Baritone Horn | Maracas | Bass Drum | Congas | Alphorn | Shawm | Triangle | Contrabassoon
rare: Bongos | Virginal | Bansuri | Claves | Sackbut | Sampler | Ney | Mridangam | Serpent | Shehnai | Timbales | Spinet | Talking Drum | Musical Saw | Zurna | Darbuka | Balafon | Electric Piano | Cowbell | Dizi | Washboard | Dhol | Wagner Tuba | Crotales | Bass Trombone | Rainstick | Tom-tom | Cabasa | Dholak | Conch | Quena | Handbells | Kanjira | Ghatam | Bombard | Shaker | Wood Block | Dundun | Spoons | Frame Drum

[instruments-3 #1] Name a musical instrument.
uncommon: Shamisen | Tuba | Harp | Harmonica | Xylophone | Flugelhorn | Glass Harmonica | Sousaphone | Marimba | Viola da Gamba | Drum Kit | Appalachian Dulcimer | Erhu | Kalimba | Pedal Steel Guitar | Balalaika | Vibraphone | Organ | Timpani | Steel Drum | Tabla | Cornet | Melodica | Guzheng | Koto | Hammered Dulcimer | Pipa | Kora | Harmonium | Bodhran | Clavinet | Nyckelharpa | Djembe | Piccolo | Bugle | Tin Whistle | Castanets | Autoharp | Cajon | Tambourine | Drum Machine | Veena | Snare Drum | Kazoo | Clavichord | Fortepiano | Pan Flute | Guiro | Gong | Guqin | Shakuhachi | Taiko | Bass Clarinet | Fife | Saz | Tanpura | Keytar | Cymbals | Santoor | Duduk | Hang | Morin Khuur | Baritone Horn | Maracas | Bass Drum | Congas | Alphorn
rare: Twelve-string Guitar | Shawm | Triangle | Contrabassoon | Bongos | Biwa | Virginal | Charango | Bansuri | Claves | Sackbut | Sarangi | Sampler | Ney | Mridangam | Sarod | Hardanger Fiddle | Serpent | Rubab | Shehnai | Timbales | Spinet | Talking Drum | Musical Saw | Zurna | Darbuka | Balafon | Gayageum | Electric Piano | Cowbell | Dizi | Washboard | Cuatro | Kamancheh | Dhol | Wagner Tuba | Esraj | Crotales | Bass Trombone | Yangqin | Rainstick | Tom-tom | Dombra | Cabasa | Dholak | Rebec | Ektara | Conch | Quena | Handbells | Ngoni | Kanjira | Ghatam | Bombard | Shaker | Wood Block | Dundun | Spoons | Frame Drum

[instruments-3 #2] Name a percussion instrument.
uncommon: Castanets | Cajon | Tambourine | Snare Drum | Guiro | Gong | Taiko | Cymbals | Hang | Maracas | Bass Drum | Congas | Triangle | Bongos | Claves | Mridangam | Timbales | Talking Drum | Darbuka
rare: Balafon | Cowbell | Washboard | Dhol | Crotales | Rainstick | Tom-tom | Cabasa | Dholak | Handbells | Kanjira | Ghatam | Shaker | Wood Block | Dundun | Spoons | Frame Drum

[instruments-3 #3] Name an instrument from Asia.
uncommon: Guqin | Shakuhachi | Taiko | Saz | Tanpura | Santoor | Duduk | Morin Khuur | Biwa | Bansuri | Sarangi | Ney | Mridangam | Sarod | Rubab
rare: Shehnai | Darbuka | Gayageum | Dizi | Kamancheh | Dhol | Esraj | Yangqin | Dombra | Dholak | Ektara | Kanjira | Ghatam

[instruments-3 #4] Name an instrument that isn't a string instrument.
uncommon: Glass Harmonica | Sousaphone | Marimba | Drum Kit | Kalimba | Vibraphone | Organ | Timpani | Steel Drum | Tabla | Cornet | Melodica | Harmonium | Bodhran | Clavinet | Djembe | Piccolo | Bugle | Tin Whistle | Castanets | Cajon | Tambourine | Drum Machine | Snare Drum | Kazoo | Clavichord | Fortepiano | Pan Flute | Guiro | Gong | Shakuhachi | Taiko | Bass Clarinet | Fife | Keytar | Cymbals | Duduk | Hang | Baritone Horn | Maracas | Bass Drum | Congas | Alphorn | Shawm | Triangle | Contrabassoon
rare: Bongos | Virginal | Bansuri | Claves | Sackbut | Sampler | Ney | Mridangam | Serpent | Shehnai | Timbales | Spinet | Talking Drum | Musical Saw | Zurna | Darbuka | Balafon | Electric Piano | Cowbell | Dizi | Washboard | Dhol | Wagner Tuba | Crotales | Bass Trombone | Rainstick | Tom-tom | Cabasa | Dholak | Conch | Quena | Handbells | Kanjira | Ghatam | Bombard | Shaker | Wood Block | Dundun | Spoons | Frame Drum

[instruments-3 #5] Name a woodwind or brass instrument.
uncommon: Bagpipes | Trombone | Recorder | Tuba | Harmonica | Flugelhorn | Sousaphone | Cornet | Melodica | Piccolo | Bugle | Tin Whistle | Pan Flute | Shakuhachi | Bass Clarinet | Fife | Duduk | Baritone Horn
rare: Alphorn | Shawm | Contrabassoon | Bansuri | Sackbut | Ney | Serpent | Shehnai | Zurna | Dizi | Wagner Tuba | Bass Trombone | Conch | Quena | Bombard
`;
export default tiers;
