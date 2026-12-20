import { defineCategory } from "./build";
import tiers from "../tiers/languages";

// Tags: ie = Indo-European, rm = Romance, gm = Germanic, ng = North Germanic, sl = Slavic,
// ss = South Slavic, ia = Indo-Aryan, dv = Dravidian, st = Sino-Tibetan, tk = Turkic,
// se = Semitic, ur = Uralic, bt = Bantu, an = Austronesian, af = spoken mainly in Africa,
// in = in the Eighth Schedule of India's constitution, za = official in South Africa,
// un = official UN language, dd = no longer anyone's first language, cn = constructed
const data = `
# Indo-European: Romance
@ ie rm
un: Spanish | Castilian | Espanol
Portuguese
un: French | Francais
Italian
Romanian
Catalan
Galician
Occitan
Sardinian
Romansh
Corsican
Ladino | Judeo-Spanish
Walloon
Aromanian
Friulian
Neapolitan
Sicilian
# Germanic
@ ie gm
un za: English
German | Deutsch
Dutch | Flemish
za af: Afrikaans
Yiddish
Frisian | West Frisian
Luxembourgish
Scots
Low German | Plattdeutsch
dd: Old English | Anglo-Saxon
dd: Gothic
@ ie gm ng
Swedish
Norwegian | Bokmal | Nynorsk
Danish
Icelandic
Faroese
dd: Old Norse
# Slavic
@ ie sl
un: Russian
Polish
Czech
Slovak
Ukrainian
Belarusian
Sorbian
@ ie sl ss
Serbian
Croatian
Bosnian
Slovene | Slovenian
Bulgarian
Macedonian
Montenegrin
dd: Old Church Slavonic
# Other Indo-European
@ ie
Greek | Modern Greek
dd: Ancient Greek
dd: Latin
Albanian
Armenian
Lithuanian
Latvian
Welsh
Irish | Irish Gaelic
Scottish Gaelic | Gaelic
Breton
Cornish
Manx
Persian | Farsi | Dari
Pashto
Kurdish
Balochi
Tajik
Ossetian
dd: Hittite
# Indo-Aryan
@ ie ia
in: Hindi
in: Bengali | Bangla
in: Urdu
in: Punjabi
in: Marathi
in: Gujarati
in: Odia | Oriya
in: Assamese
in: Nepali
in: Sindhi
in: Kashmiri
in: Konkani
in: Maithili
in: Dogri
in: Sanskrit
dd: Pali
Sinhala | Sinhalese
Dhivehi | Maldivian
Romani | Romany
Bhojpuri
Rajasthani | Marwari
Awadhi
# Dravidian
@ dv
in: Tamil
in: Telugu
in: Kannada
in: Malayalam
Tulu
Brahui
Gondi
Kurukh
# Sino-Tibetan
@ st
un: Mandarin | Chinese | Mandarin Chinese | Putonghua
Cantonese | Yue
Tibetan
Burmese | Myanmar
Hakka
Wu | Shanghainese
Hokkien | Min Nan | Taiwanese
in: Meitei | Manipuri
in: Bodo
Dzongkha
Newari | Nepal Bhasa
Karen
# Turkic
@ tk
Turkish
Azerbaijani | Azeri
Kazakh
Uzbek
Turkmen
Kyrgyz
Uyghur
Tatar
Bashkir
Chuvash
Yakut | Sakha
# Semitic
@ se
un af: Arabic
Hebrew
af: Amharic
af: Tigrinya
Maltese
Aramaic
dd: Akkadian
dd: Phoenician
Syriac
# Uralic
@ ur
Finnish
Hungarian | Magyar
Estonian
Sami | Saami
Karelian
Udmurt
Komi
Mari
Erzya | Mordvin
Livonian
Nenets
# Bantu
@ af bt
Swahili | Kiswahili
za: Zulu | isiZulu
za: Xhosa | isiXhosa
Shona
Kinyarwanda
Lingala
za: Sesotho | Sotho | Southern Sotho
za: Setswana | Tswana
Kikuyu | Gikuyu
Luganda | Ganda
Chichewa | Nyanja
Kirundi
za: Ndebele
za: Tsonga | Xitsonga
za: Venda | Tshivenda
za: Swazi | siSwati
za: Sepedi | Northern Sotho | Pedi
Bemba
# Other African
@ af
Yoruba
Igbo
Hausa
Somali
Oromo
Wolof
Fula | Fulani | Fulfulde
Twi | Akan
Tamazight | Berber | Amazigh
an: Malagasy
Ewe
Dinka
Kanuri
dd: Coptic
dd: Ancient Egyptian | Egyptian
# Austronesian
@ an
Tagalog | Filipino
Malay | Bahasa Melayu
Indonesian | Bahasa Indonesia
Javanese
Sundanese
Cebuano
Hawaiian
Maori | Te Reo Maori
Samoan
Tongan
Fijian
Tetum
# Others
@
Japanese
Korean
Vietnamese
Thai
Lao
Khmer | Cambodian
Mongolian
Georgian
Basque | Euskara
Ainu
dd: Sumerian
dd: Etruscan
Quechua
Aymara
Guarani
Nahuatl
Navajo
Cherokee
Lakota
Cree
Inuktitut
Kiche | K'iche'
za: South African Sign Language | SASL
American Sign Language | ASL
British Sign Language | BSL
# Constructed
@ cn
Esperanto
Klingon
Dothraki
High Valyrian | Valyrian
Quenya | Elvish
Sindarin
Na'vi | Navi
Volapuk
Interlingua
Ido
Lojban
Toki Pona
`;

export const languages = defineCategory({
  slug: "languages",
  name: "Languages",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a language."],
      ["ie", "Name a language related to English, like German, Hindi or Persian."],
      ["rm,gm,sl", "Name a Romance, Germanic or Slavic language."],
      ["ie -ia", "Name a language related to English that isn't from South Asia."],
      ["-af", "Name a language that isn't mainly spoken in Africa."],
      ["un", "Name an official language of the United Nations."],
      ["sl", "Name a Slavic language (like Polish or Czech)."],
    ],
    [
      ["*", "Name a language."],
      ["-ie", "Name a language that isn't related to English (as French, Hindi and Russian are)."],
      ["af,an", "Name a language spoken mainly in Africa, or in Indonesia, the Philippines or the Pacific."],
      ["af", "Name a language spoken mainly in Africa."],
      ["st,tk,ur", "Name a language related to Chinese, Turkish or Finnish."],
      ["se", "Name a language related to Arabic or Hebrew."],
      ["tk", "Name a language related to Turkish (like Kazakh or Uzbek)."],
    ],
    [
      ["*", "Name a language."],
      ["ia,dv", "Name a language spoken mainly in South Asia (like Hindi or Tamil)."],
      ["-ie", "Name a language that isn't related to English (as French, Hindi and Russian are)."],
      ["rm,gm,sl", "Name a Romance, Germanic or Slavic language."],
      ["ie", "Name a language related to English, like German, Hindi or Persian."],
      ["dd", "Name a language that is no longer anyone's first language."],
      ["cn", "Name a constructed language (made up on purpose)."],
    ],
  ],
});
