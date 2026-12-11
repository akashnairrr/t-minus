import { defineCategory } from "./build";
import tiers from "../tiers/alphabets";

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
  tiers,
  sets: [
    [
      ["*", "Name a letter (Greek, Hebrew, Arabic or NATO alphabet) or a writing system."],
      ["sc", "Name a writing system or script."],
      ["gk,hb", "Name a Greek or Hebrew letter."],
      ["sc -in", "Name a writing system or script that isn't Indian."],
      ["-sc", "Name a letter (Greek, Hebrew, Arabic) or a NATO alphabet word."],
      ["in ^b/g/k/m/s/t", "Name an Indian script that starts with B, G, K, M, S or T."],
      ["ea", "Name an East Asian script."],
    ],
    [
      ["*", "Name a letter (Greek, Hebrew, Arabic or NATO alphabet) or a writing system."],
      ["-sc", "Name a letter (Greek, Hebrew, Arabic) or a NATO alphabet word."],
      ["nt,gk", "Name a NATO phonetic alphabet word or a Greek letter."],
      ["ar,hb", "Name an Arabic or Hebrew letter."],
      ["sc", "Name a writing system or script."],
      ["-sc ^a/b/k", "Name a Greek, Hebrew or Arabic letter, or a NATO word, that starts with A, B or K."],
      ["nt ^s/t/v/w/x/y/z", "Name a NATO alphabet word from S to Z."],
    ],
    [
      ["*", "Name a letter (Greek, Hebrew, Arabic or NATO alphabet) or a writing system."],
      ["ar,hb", "Name an Arabic or Hebrew letter."],
      ["sc -in", "Name a writing system or script that isn't Indian."],
      ["nt,gk", "Name a NATO phonetic alphabet word or a Greek letter."],
      ["-sc", "Name a letter (Greek, Hebrew, Arabic) or a NATO alphabet word."],
      ["an", "Name an ancient script."],
      ["hb ^s/t/z/p", "Name a Hebrew letter that starts with S, T, Z or P."],
    ],
  ],
});
