// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[alphabets-1 #1] Name a letter (Greek, Hebrew, Arabic or NATO alphabet) or a writing system.
uncommon: Epsilon | Theta | Braille | Thai | Arabic | Bopomofo | Georgian | Tango | Gamma | Aleph | Glagolitic | Tau | Indus Script | Maya Script | Oracle Bone Script | Ge'ez | Cherokee | Bengali | Tifinagh | Dal | Rho | Eta | Zeta | Tamil | Syriac | Sin | Tibetan | Beta | Dad | Khmer | Upsilon | Burmese | Romaji | Nu | Gurmukhi | Coptic | Javanese | Iota | Romeo | Sad | Malayalam | Ayin | Foxtrot | Kappa | Omicron | Telugu | Delta | Kharosthi | Thaana | Sinhala | Kannada | Mike | Gimel | Gujarati | Lao | Grantha | Tsadi | Chi | Uniform
rare: Modi | Mem | Sharada | Meitei Mayek | Samekh | Zayin | Dalet | Zulu | Echo | He | Ha | Jim | Waw | Ol Chiki | Charlie | Sierra | Psi | Resh | Oscar | Lamed | Papa | Shin | Ghayn | Mu | Xi | Victor | Ba | Ya | Fa | Bet | Tet | Pe | Ta | Bravo | Dhal | Kilo | Lam | Ayn | Alif | Mim | Tha | Qaf | Odia | Tav | Het | Kha | Yod | Juliett | Vav | Zay | Kaf | Qof

[alphabets-1 #2] Name a writing system or script.
uncommon: Ogham | Linear B | Linear A | Mongolian | Brahmi | Armenian | Braille | Thai | Arabic | Bopomofo | Georgian | Glagolitic | Indus Script | Maya Script | Oracle Bone Script | Ge'ez | Cherokee | Bengali | Tifinagh | Tamil | Syriac | Tibetan
rare: Khmer | Burmese | Romaji | Gurmukhi | Coptic | Javanese | Malayalam | Telugu | Kharosthi | Thaana | Sinhala | Kannada | Gujarati | Lao | Grantha | Modi | Sharada | Meitei Mayek | Ol Chiki | Odia

[alphabets-1 #3] Name a Greek or Hebrew letter.
uncommon: Rho | Eta | Zeta | Beta | Upsilon | Nu | Iota | Ayin | Kappa | Omicron | Delta | Gimel | Tsadi | Chi | Mem | Samekh | Zayin | Dalet
rare: He | Psi | Resh | Lamed | Shin | Mu | Xi | Bet | Tet | Pe | Tav | Het | Yod | Vav | Kaf | Qof

[alphabets-1 #4] Name a writing system or script that isn't Indian.
uncommon: Runes | Hebrew | Chinese Characters | Ogham | Linear B | Linear A | Mongolian | Armenian | Braille | Thai | Arabic | Bopomofo | Georgian | Glagolitic | Maya Script | Oracle Bone Script
rare: Ge'ez | Cherokee | Tifinagh | Syriac | Tibetan | Khmer | Burmese | Romaji | Coptic | Javanese | Thaana | Sinhala | Lao

[alphabets-1 #5] Name a letter (Greek, Hebrew, Arabic) or a NATO alphabet word.
uncommon: Dal | Rho | Eta | Zeta | Sin | Beta | Dad | Upsilon | Nu | Iota | Romeo | Sad | Ayin | Foxtrot | Kappa | Omicron | Delta | Mike | Gimel | Tsadi | Chi | Uniform | Mem | Samekh | Zayin | Dalet | Zulu | Echo | He | Ha | Jim | Waw | Charlie | Sierra | Psi | Resh | Oscar
rare: Lamed | Papa | Shin | Ghayn | Mu | Xi | Victor | Ba | Ya | Fa | Bet | Tet | Pe | Ta | Bravo | Dhal | Kilo | Lam | Ayn | Alif | Mim | Tha | Qaf | Tav | Het | Kha | Yod | Juliett | Vav | Zay | Kaf | Qof

[alphabets-2 #1] Name a letter (Greek, Hebrew, Arabic or NATO alphabet) or a writing system.
uncommon: Epsilon | Theta | Braille | Thai | Arabic | Bopomofo | Georgian | Tango | Gamma | Aleph | Glagolitic | Tau | Indus Script | Maya Script | Oracle Bone Script | Ge'ez | Cherokee | Bengali | Tifinagh | Dal | Rho | Eta | Zeta | Tamil | Syriac | Sin | Tibetan | Beta | Dad | Khmer | Upsilon | Burmese | Romaji | Nu | Gurmukhi | Coptic | Javanese | Iota | Romeo | Sad | Malayalam | Ayin | Foxtrot | Kappa | Omicron | Telugu | Delta | Kharosthi | Thaana | Sinhala | Kannada | Mike | Gimel | Gujarati | Lao | Grantha | Tsadi | Chi | Uniform
rare: Modi | Mem | Sharada | Meitei Mayek | Samekh | Zayin | Dalet | Zulu | Echo | He | Ha | Jim | Waw | Ol Chiki | Charlie | Sierra | Psi | Resh | Oscar | Lamed | Papa | Shin | Ghayn | Mu | Xi | Victor | Ba | Ya | Fa | Bet | Tet | Pe | Ta | Bravo | Dhal | Kilo | Lam | Ayn | Alif | Mim | Tha | Qaf | Odia | Tav | Het | Kha | Yod | Juliett | Vav | Zay | Kaf | Qof

[alphabets-2 #2] Name a letter (Greek, Hebrew, Arabic) or a NATO alphabet word.
uncommon: Dal | Rho | Eta | Zeta | Sin | Beta | Dad | Upsilon | Nu | Iota | Romeo | Sad | Ayin | Foxtrot | Kappa | Omicron | Delta | Mike | Gimel | Tsadi | Chi | Uniform | Mem | Samekh | Zayin | Dalet | Zulu | Echo | He | Ha | Jim | Waw | Charlie | Sierra | Psi | Resh | Oscar
rare: Lamed | Papa | Shin | Ghayn | Mu | Xi | Victor | Ba | Ya | Fa | Bet | Tet | Pe | Ta | Bravo | Dhal | Kilo | Lam | Ayn | Alif | Mim | Tha | Qaf | Tav | Het | Kha | Yod | Juliett | Vav | Zay | Kaf | Qof

[alphabets-2 #3] Name a NATO phonetic alphabet word or a Greek letter.
uncommon: Phi | Hotel | Alpha | Epsilon | Theta | Tango | Gamma | Tau | Rho | Eta | Zeta | Beta | Upsilon | Nu | Iota | Romeo | Foxtrot | Kappa | Omicron
rare: Delta | Mike | Chi | Uniform | Zulu | Echo | Charlie | Sierra | Psi | Oscar | Papa | Mu | Xi | Victor | Bravo | Kilo | Juliett

[alphabets-2 #4] Name an Arabic or Hebrew letter.
uncommon: Samekh | Zayin | Dalet | He | Ha | Jim | Waw | Resh | Lamed | Shin | Ghayn | Ba | Ya | Fa | Bet | Tet | Pe | Ta
rare: Dhal | Lam | Ayn | Alif | Mim | Tha | Qaf | Tav | Het | Kha | Yod | Vav | Zay | Kaf | Qof

[alphabets-2 #5] Name a writing system or script.
uncommon: Ogham | Linear B | Linear A | Mongolian | Brahmi | Armenian | Braille | Thai | Arabic | Bopomofo | Georgian | Glagolitic | Indus Script | Maya Script | Oracle Bone Script | Ge'ez | Cherokee | Bengali | Tifinagh | Tamil | Syriac | Tibetan
rare: Khmer | Burmese | Romaji | Gurmukhi | Coptic | Javanese | Malayalam | Telugu | Kharosthi | Thaana | Sinhala | Kannada | Gujarati | Lao | Grantha | Modi | Sharada | Meitei Mayek | Ol Chiki | Odia

[alphabets-3 #1] Name a letter (Greek, Hebrew, Arabic or NATO alphabet) or a writing system.
uncommon: Epsilon | Theta | Braille | Thai | Arabic | Bopomofo | Georgian | Tango | Gamma | Aleph | Glagolitic | Tau | Indus Script | Maya Script | Oracle Bone Script | Ge'ez | Cherokee | Bengali | Tifinagh | Dal | Rho | Eta | Zeta | Tamil | Syriac | Sin | Tibetan | Beta | Dad | Khmer | Upsilon | Burmese | Romaji | Nu | Gurmukhi | Coptic | Javanese | Iota | Romeo | Sad | Malayalam | Ayin | Foxtrot | Kappa | Omicron | Telugu | Delta | Kharosthi | Thaana | Sinhala | Kannada | Mike | Gimel | Gujarati | Lao | Grantha | Tsadi | Chi | Uniform
rare: Modi | Mem | Sharada | Meitei Mayek | Samekh | Zayin | Dalet | Zulu | Echo | He | Ha | Jim | Waw | Ol Chiki | Charlie | Sierra | Psi | Resh | Oscar | Lamed | Papa | Shin | Ghayn | Mu | Xi | Victor | Ba | Ya | Fa | Bet | Tet | Pe | Ta | Bravo | Dhal | Kilo | Lam | Ayn | Alif | Mim | Tha | Qaf | Odia | Tav | Het | Kha | Yod | Juliett | Vav | Zay | Kaf | Qof

[alphabets-3 #2] Name an Arabic or Hebrew letter.
uncommon: Samekh | Zayin | Dalet | He | Ha | Jim | Waw | Resh | Lamed | Shin | Ghayn | Ba | Ya | Fa | Bet | Tet | Pe | Ta
rare: Dhal | Lam | Ayn | Alif | Mim | Tha | Qaf | Tav | Het | Kha | Yod | Vav | Zay | Kaf | Qof

[alphabets-3 #3] Name a writing system or script that isn't Indian.
uncommon: Runes | Hebrew | Chinese Characters | Ogham | Linear B | Linear A | Mongolian | Armenian | Braille | Thai | Arabic | Bopomofo | Georgian | Glagolitic | Maya Script | Oracle Bone Script
rare: Ge'ez | Cherokee | Tifinagh | Syriac | Tibetan | Khmer | Burmese | Romaji | Coptic | Javanese | Thaana | Sinhala | Lao

[alphabets-3 #4] Name a NATO phonetic alphabet word or a Greek letter.
uncommon: Phi | Hotel | Alpha | Epsilon | Theta | Tango | Gamma | Tau | Rho | Eta | Zeta | Beta | Upsilon | Nu | Iota | Romeo | Foxtrot | Kappa | Omicron
rare: Delta | Mike | Chi | Uniform | Zulu | Echo | Charlie | Sierra | Psi | Oscar | Papa | Mu | Xi | Victor | Bravo | Kilo | Juliett

[alphabets-3 #5] Name a letter (Greek, Hebrew, Arabic) or a NATO alphabet word.
uncommon: Dal | Rho | Eta | Zeta | Sin | Beta | Dad | Upsilon | Nu | Iota | Romeo | Sad | Ayin | Foxtrot | Kappa | Omicron | Delta | Mike | Gimel | Tsadi | Chi | Uniform | Mem | Samekh | Zayin | Dalet | Zulu | Echo | He | Ha | Jim | Waw | Charlie | Sierra | Psi | Resh | Oscar
rare: Lamed | Papa | Shin | Ghayn | Mu | Xi | Victor | Ba | Ya | Fa | Bet | Tet | Pe | Ta | Bravo | Dhal | Kilo | Lam | Ayn | Alif | Mim | Tha | Qaf | Tav | Het | Kha | Yod | Juliett | Vav | Zay | Kaf | Qof
`;
export default tiers;
