import { defineCategory } from "./build";
import tiers from "../tiers/world-myths";

// Greek myths have their own category. Tags: no = Norse, eg = Egyptian, hi = Hindu, ro = Roman,
// jp = Japanese, cl = Celtic and Arthurian, cn = Chinese, mz = Aztec and Maya, gd = god, gs = goddess,
// cr = creature, monster or demon, hr = hero or mortal, pl = place or realm, av = avatar of Vishnu,
// pa = Pandava brother, lg = one of Japan's Seven Lucky Gods
const data = `
# Norse
no gd: Odin | Woden | Wotan
no gd: Thor
no gd: Loki
no gs: Freya | Freyja
no gs: Frigg | Frigga
no gd: Baldur | Balder | Baldr
no gd: Tyr
no gd: Heimdall
no gd: Freyr | Frey
no gd: Njord
no gs: Hel
no gs: Idun | Idunn
no gs: Sif
no gd: Bragi
no gs: Skadi
no gd: Vidar
no gd: Hodr | Hod | Hoder
no gd: Forseti
no gd: Ullr
no cr: Fenrir | Fenris
no cr: Jormungandr | Midgard Serpent
no cr: Sleipnir
no cr: Ymir
no cr: Nidhogg
no cr: Ratatoskr
no cr: Huginn
no cr: Muninn
no cr: Surtr | Surt
no cr: Valkyrie
no cr: Draugr
no cr: Kraken
no pl: Asgard
no pl: Midgard
no pl: Valhalla
no pl: Bifrost
no pl: Jotunheim
no pl: Yggdrasil
no pl: Niflheim
no pl: Muspelheim
no pl: Alfheim
no pl: Vanaheim
no pl: Helheim
no pl: Svartalfheim
no: Ragnarok
no: Mjolnir
no hr: Sigurd | Siegfried
# Egyptian
eg gd: Ra | Re
eg gd: Osiris
eg gs: Isis
eg gd: Horus
eg gd: Set | Seth
eg gd: Anubis
eg gd: Thoth
eg gs: Bastet | Bast
eg gs: Sekhmet
eg gs: Hathor
eg gd: Ptah
eg gd: Amun | Amon | Amun-Ra
eg gs: Nut
eg gd: Geb
eg gd: Shu
eg gs: Tefnut
eg gs: Nephthys
eg gd: Sobek
eg gd: Khnum
eg gd: Aten
eg gd: Atum
eg gs: Maat | Ma'at
eg gd: Bes
eg gs: Taweret
eg gd: Khonsu
eg gs: Neith
eg gs: Mut
eg gd: Hapi
eg gd: Montu
eg gs: Wadjet
eg gs: Nekhbet
eg gs: Seshat
eg gs: Serket | Selket
eg gs: Heqet
eg cr: Apep | Apophis
eg cr: Ammit
eg cr: Bennu
eg cr: Sphinx
eg pl: Duat
eg pl: Aaru | Field of Reeds
# Hindu
hi gd: Brahma
hi gd: Vishnu
hi gd: Shiva
hi gd: Ganesha | Ganesh | Ganapati | Vinayaka
hi gs: Lakshmi
hi gs: Saraswati
hi gs: Parvati
hi gs: Durga
hi gs: Kali
hi gs: Radha
hi gs: Ganga
hi gd av hr: Rama | Ram
hi gd av: Krishna
hi gd: Hanuman
hi gd: Indra
hi gd: Agni
hi gd: Surya
hi gd: Varuna
hi gd: Vayu
hi gd: Yama
hi gd: Kartikeya | Murugan | Skanda | Subramanya
hi gd: Chandra | Soma
hi gd: Kamadeva
hi gd: Ayyappa
hi av: Matsya
hi av: Kurma
hi av: Varaha
hi av: Narasimha
hi av: Vamana
hi av hr: Parashurama
hi av: Balarama
hi av: Buddha
hi av: Kalki
hi gs hr: Sita
hi hr pa: Arjuna
hi hr pa: Bhima | Bheem
hi hr pa: Yudhishthira
hi hr pa: Nakula
hi hr pa: Sahadeva
hi hr: Karna
hi hr: Bhishma
hi hr: Drona | Dronacharya
hi hr: Draupadi
hi hr: Abhimanyu
hi hr: Lakshmana
hi hr: Bharata
hi hr: Duryodhana
hi hr: Ekalavya
hi hr: Kunti
hi cr: Garuda
hi cr: Nandi
hi cr: Shesha | Sheshnag | Adishesha
hi cr: Vasuki
hi cr: Airavata
hi cr: Kamadhenu
hi cr: Jatayu
hi cr: Ravana
hi cr: Mahishasura
hi cr: Kumbhakarna
hi cr: Hiranyakashipu
hi cr: Narakasura
hi cr: Rakshasa
hi cr: Naga
hi cr: Mushika | Mooshak
# Roman
ro gd: Jupiter | Jove
ro gs: Juno
ro gd: Neptune
ro gd: Pluto
ro gd: Mars
ro gs: Venus
ro gd: Mercury
ro gs: Minerva
ro gd: Apollo
ro gs: Diana
ro gd: Vulcan
ro gs: Vesta
ro gs: Ceres
ro gd: Bacchus
ro gd: Janus
ro gd: Saturn
ro gd: Cupid
ro gs: Aurora
ro gs: Fortuna
ro gd: Faunus
ro gd: Quirinus
ro gs: Proserpina
ro gs: Bellona
ro gs: Flora
ro gs: Luna
ro gd: Sol
ro gs: Victoria
ro gd: Terminus
ro gd: Somnus
ro hr: Romulus
ro hr: Remus
ro hr: Aeneas
# Japanese
jp gs: Amaterasu
jp gd: Susanoo
jp gd: Tsukuyomi
jp gd: Izanagi
jp gs: Izanami
jp gd: Inari
jp gd: Raijin
jp gd: Fujin
jp gd: Hachiman
jp gd: Okuninushi
jp gd lg: Ebisu
jp gs lg: Benzaiten | Benten
jp gd lg: Daikokuten | Daikoku
jp gd lg: Bishamonten | Bishamon
jp gd lg: Fukurokuju
jp gd lg: Jurojin
jp gd lg: Hotei
jp cr: Kitsune
jp cr: Tanuki
jp cr: Kappa
jp cr: Tengu
jp cr: Oni
jp cr: Yamata no Orochi | Orochi
jp cr: Yuki-onna
jp cr: Kodama
jp cr: Baku
jp cr: Nue
jp cr: Rokurokubi
jp cr: Jorogumo
jp hr: Momotaro
jp hr: Urashima Taro
jp hr: Kintaro
jp hr: Yamato Takeru
# Celtic and Arthurian
cl gd: The Dagda | Dagda
cl gd: Lugh
cl gs: Brigid
cl gs: The Morrigan | Morrigan
cl gs: Danu
cl gd: Cernunnos
cl gs: Epona
cl gd: Manannan mac Lir | Manannan
cl gd: Aengus
cl gd: Nuada
cl gd: Belenus
cl gs: Rhiannon
cl hr: Cu Chulainn | Cuchulainn
cl hr: Fionn mac Cumhaill | Finn McCool
cl hr: Oisin
cl hr: Merlin
cl hr: King Arthur | Arthur
cl hr: Lancelot
cl hr: Guinevere
cl hr: Morgan le Fay
cl cr: Banshee
cl cr: Leprechaun
cl cr: Selkie
cl cr: Kelpie
cl cr: Pooka | Puca
cl cr: Dullahan
cl cr: Changeling
cl pl: Tir na nOg
cl pl: Avalon
cl: Excalibur
cl: Holy Grail
# Chinese
cn gd: Jade Emperor
cn hr: Sun Wukong | Monkey King
cn gs: Nuwa
cn gd: Pangu
cn gs: Chang'e
cn gs: Guanyin
cn hr: Houyi
cn gd: Fuxi
cn gd: Shennong
cn gs: Mazu
cn gd: Nezha
cn gd: Erlang Shen
cn gd: Guan Yu | Guan Gong
cn gd: Caishen
cn gd: Dragon King | Longwang
cn cr: Qilin | Kirin
cn cr: Fenghuang | Chinese Phoenix
cn cr: Pixiu
cn cr: Nian
cn cr: Jiangshi
cn cr: Huli Jing
cn cr: Azure Dragon | Qinglong
cn cr: White Tiger | Baihu
cn cr: Black Tortoise | Xuanwu
cn cr: Vermilion Bird | Zhuque
# Aztec and Maya
mz gd: Quetzalcoatl
mz gd: Tezcatlipoca
mz gd: Huitzilopochtli
mz gd: Tlaloc
mz gd: Xipe Totec
mz gs: Coatlicue
mz gd: Mictlantecuhtli
mz gs: Chalchiuhtlicue
mz gd: Kukulkan
mz gd: Itzamna
mz gd: Chaac
mz gs: Ixchel
mz gs: Xochiquetzal
mz gd: Tonatiuh
mz hr: Hunahpu
mz hr: Xbalanque
mz cr: Camazotz
mz pl: Mictlan
mz pl: Xibalba
`;

export const worldMyths = defineCategory({
  slug: "world-myths",
  name: "World mythology",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a figure, creature or place from world mythology (not Greek)."],
      ["gd", "Name a god from world mythology (not Greek)."],
      ["no,eg,mz", "Name a figure from Norse, Egyptian, Aztec or Maya mythology."],
      ["no,cn,mz", "Name a figure from Norse, Chinese, Aztec or Maya mythology."],
      ["-hi", "Name a figure from world mythology that isn't from Hindu mythology."],
      ["pl", "Name a mythical place or realm (like Valhalla or Avalon)."],
      ["gs no,eg,ro", "Name a goddess from Norse, Egyptian or Roman mythology."],
    ],
    [
      ["*", "Name a figure, creature or place from world mythology (not Greek)."],
      ["hi,cn,mz", "Name a figure from Hindu, Chinese, Aztec or Maya mythology."],
      ["gd -hi", "Name a god who isn't from Hindu mythology (and isn't Greek)."],
      ["cr", "Name a mythical creature, monster or demon (not Greek)."],
      ["hr,pl", "Name a mythical hero or mortal, or a mythical place."],
      ["pl", "Name a mythical place or realm (like Valhalla or Avalon)."],
      ["gs no,eg,ro", "Name a goddess from Norse, Egyptian or Roman mythology."],
    ],
    [
      ["*", "Name a figure, creature or place from world mythology (not Greek)."],
      ["gs", "Name a goddess from world mythology (not Greek)."],
      ["jp,cn,mz", "Name a figure from Japanese, Chinese, Aztec or Maya mythology."],
      ["ro,cl,jp", "Name a figure from Roman, Celtic, Arthurian or Japanese legend."],
      ["eg,cn,mz", "Name a figure from Egyptian, Chinese, Aztec or Maya mythology."],
      ["gs no,eg,ro", "Name a goddess from Norse, Egyptian or Roman mythology."],
      ["pl", "Name a mythical place or realm (like Valhalla or Avalon)."],
    ],
  ],
});
