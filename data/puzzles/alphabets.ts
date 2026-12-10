import { defineCategory } from "./build";

// Tags: gk = Greek letter, nt = NATO phonetic alphabet word, hb = Hebrew letter, ar = Arabic letter,
// sc = writing system or script, in = Indian script, an = ancient script, ea = East Asian script
const data = `
# Greek letters (Alpha and Delta are also NATO words)
gk nt: Alpha | Alfa
gk: Beta
gk: Gamma
gk nt: Delta
gk: Epsilon
gk: Zeta
gk: Eta
gk: Theta
gk: Iota
gk: Kappa
gk: Lambda
gk: Mu
gk: Nu
gk: Xi
gk: Omicron
gk: Pi
gk: Rho
gk: Sigma
gk: Tau
gk: Upsilon
gk: Phi
gk: Chi
gk: Psi
gk: Omega
# NATO phonetic alphabet
nt: Bravo
nt: Charlie
nt: Echo
nt: Foxtrot
nt: Golf
nt: Hotel
nt: India
nt: Juliett | Juliet
nt: Kilo
nt: Lima
nt: Mike
nt: November
nt: Oscar
nt: Papa
nt: Quebec
nt: Romeo
nt: Sierra
nt: Tango
nt: Uniform
nt: Victor
nt: Whiskey | Whisky
nt: X-ray | Xray
nt: Yankee
nt: Zulu
# Hebrew letters
hb: Aleph | Alef
hb: Bet | Beth
hb: Gimel
hb: Dalet | Daleth
hb: He
hb: Vav
hb: Zayin
hb: Het | Chet
hb: Tet
hb: Yod | Yud
hb: Kaf | Kaph
hb: Lamed
hb: Mem
hb: Nun
hb: Samekh
hb: Ayin
hb: Pe
hb: Tsadi | Tzadi
hb: Qof | Kuf
hb: Resh
hb: Shin
hb: Tav
# Arabic letters
ar: Alif
ar: Ba
ar: Ta
ar: Tha
ar: Jim
ar: Ha
ar: Kha
ar: Dal
ar: Dhal
ar: Ra
ar: Zay
ar: Sin
ar: Sad
ar: Dad
ar: Ayn
ar: Ghayn
ar: Fa
ar: Qaf
ar: Lam
ar: Mim
ar: Waw
ar: Ya
# Writing systems
sc: Latin | Roman
sc: Cyrillic
sc: Greek
sc: Arabic
sc: Hebrew
sc: Georgian
sc: Armenian
sc: Ge'ez | Ethiopic | Amharic
sc: Tibetan
sc: Burmese | Myanmar
sc: Khmer
sc: Lao
sc: Thai
sc: Sinhala
sc: Mongolian
sc: Thaana
sc: Javanese
sc: Tifinagh
sc: Cherokee
sc: Syriac
sc: Coptic
sc: Glagolitic
sc: Braille
sc in: Devanagari
sc in: Bengali | Bangla
sc in: Gurmukhi
sc in: Gujarati
sc in: Tamil
sc in: Telugu
sc in: Kannada
sc in: Malayalam
sc in: Odia | Oriya
sc in: Ol Chiki
sc in: Meitei Mayek
sc in: Modi
sc in: Sharada
sc in: Grantha
sc in an: Brahmi
sc in an: Kharosthi
sc in an: Indus Script
sc an: Cuneiform
sc an: Hieroglyphs | Egyptian Hieroglyphs | Hieroglyph
sc an: Linear A
sc an: Linear B
sc an: Phoenician
sc an: Maya Script | Maya Glyphs
sc an: Runes | Runic | Futhark | Rune
sc an: Ogham
sc an ea: Oracle Bone Script
sc ea: Hiragana
sc ea: Katakana
sc ea: Kanji
sc ea: Romaji
sc ea: Hangul
sc ea: Chinese Characters | Hanzi
sc ea: Bopomofo | Zhuyin
`;

export const alphabets = defineCategory({
  slug: "alphabets",
  name: "Alphabets & scripts",
  data,
  sets: [
    [
      ["*", "Name a letter, alphabet or writing system."],
      ["gk", "Name a letter of the Greek alphabet."],
      ["nt", "Name a word from the NATO phonetic alphabet."],
      ["hb", "Name a letter of the Hebrew alphabet."],
      ["sc", "Name a writing system or script."],
      ["in", "Name a script used in India."],
      ["an", "Name an ancient script."],
    ],
    [
      ["*", "Name a letter, alphabet or writing system."],
      ["sc", "Name a writing system or script."],
      ["gk", "Name a letter of the Greek alphabet."],
      ["gk ^a/e/i/o/u", "Name a Greek letter that starts with a vowel."],
      ["ea", "Name an East Asian script."],
      ["nt", "Name a word from the NATO phonetic alphabet."],
      ["ar", "Name a letter of the Arabic alphabet."],
    ],
    [
      ["*", "Name a letter, alphabet or writing system."],
      ["nt", "Name a word from the NATO phonetic alphabet."],
      ["in", "Name a script used in India."],
      ["an", "Name an ancient script."],
      ["hb", "Name a letter of the Hebrew alphabet."],
      ["ar", "Name a letter of the Arabic alphabet."],
      ["^k", "Name a letter or script starting with K."],
    ],
  ],
});
