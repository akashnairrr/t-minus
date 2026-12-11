import { defineCategory } from "./build";
import tiers from "../tiers/clothing";

// Tags: hd = headwear, ft = footwear, tp = top, bt = worn on the lower body, ow = coat or jacket,
// dr = dress or full-body garment, ug = underwear, ac = worn accessory (belt, scarf, tie...),
// in = Indian garment, jp = Japanese garment, tr = traditional garment of a particular culture
const data = `
@ hd
Hat
Cap
Baseball Cap
Flat Cap
Beanie
Beret
Fedora
Bowler Hat | Bowler
Top Hat
Cowboy Hat | Stetson
Panama Hat
Trilby
Boater
Bucket Hat
Deerstalker
Cloche
Bonnet
Balaclava
Bandana | Bandanna
Visor | Sun Visor
Helmet
Crown
Tiara
Pith Helmet
Mitre | Miter
tr: Sombrero
tr: Fez
tr: Turban | Pagri | Pagdi
tr: Hijab
tr: Keffiyeh | Kufiya | Shemagh
tr: Kippah | Yarmulke
tr: Tam o' Shanter
tr: Kufi
tr in: Gandhi Cap | Gandhi Topi
@ ft
Shoe
Boot
Sneaker | Trainer | Running Shoe
Sandal
Slipper
Loafer
Oxford
Brogue
Derby Shoe
Monk Strap
Stiletto
High Heels | Heels
Pump | Court Shoe
Wedge
Platform Shoe | Platforms
Mule
Mary Jane
Ballet Flat | Ballet Pump
Flip-flop | Thongs
Wellington Boot | Wellies | Wellington | Rain Boot | Gumboot
Chelsea Boot
Cowboy Boot
Hiking Boot
Ski Boot
Football Boot | Cleats
tr: Clog | Sabot
tr: Moccasin
tr: Espadrille
tr: Huarache
tr jp: Geta
tr jp: Zori
tr jp: Tabi
tr in: Kolhapuri | Kolhapuri Chappal
tr in: Mojari | Jutti
@ tp
Shirt
T-shirt | Tee
Blouse
Sweater | Jumper | Pullover
Cardigan
Hoodie | Hooded Sweatshirt
Sweatshirt
Polo Shirt | Polo
Tank Top | Singlet
Waistcoat | Vest
Turtleneck | Polo Neck | Roll Neck
Crop Top
Tunic
Camisole | Cami
Henley
Jersey
tr in: Kurta
tr in: Choli
tr: Dashiki
tr: Guayabera
@ bt
Trousers | Pants
Jeans
Shorts
Bermuda Shorts
Skirt
Miniskirt
Pencil Skirt
Leggings
Chinos
Cargo Pants | Cargo Trousers | Cargos
Sweatpants | Joggers | Tracksuit Bottoms
Culottes
Capri Pants | Capris
Palazzo Pants | Palazzos
Jodhpurs
Corduroys | Cords
Dungarees | Overalls
tr: Kilt
tr: Sarong
tr: Lederhosen
tr jp: Hakama
tr in: Lungi
tr in: Dhoti | Veshti
tr in: Mundu
tr in: Salwar | Shalwar
tr in: Churidar
tr in: Lehenga
tr in: Sharara
tr in: Gharara
@ ow
Coat
Jacket
Blazer
Parka
Anorak
Raincoat | Mackintosh | Mac
Trench Coat
Peacoat | Pea Coat
Duffle Coat | Duffel Coat
Overcoat
Cape
Cloak
Windbreaker | Windcheater
Bomber Jacket
Leather Jacket
Denim Jacket
Puffer Jacket | Puffer
Fleece
Gilet | Body Warmer
Tuxedo | Dinner Jacket
Tailcoat
Shawl
tr: Poncho
tr in: Sherwani
tr in: Nehru Jacket
tr in: Achkan
tr jp: Haori
@ dr
Dress
Gown
Sundress
Jumpsuit
Romper | Playsuit
Tracksuit
Wetsuit
Pyjamas | Pajamas | PJs
Onesie
Bathrobe | Dressing Gown | Robe
Nightgown | Nightdress | Nightie
tr in: Sari | Saree
tr in: Anarkali
tr jp: Kimono
tr jp: Yukata
tr: Cheongsam | Qipao
tr: Hanbok
tr: Abaya
tr: Burqa | Burka
tr: Kaftan | Caftan
tr: Ao Dai
tr: Dirndl
tr: Djellaba
tr: Thobe | Thawb | Dishdasha
tr: Muumuu
tr: Toga
tr: Kebaya
@ ac
Scarf
Tie | Necktie
Bow Tie
Cravat
Belt
Gloves | Glove
Mittens | Mitten
Socks | Sock
Tights | Pantyhose
Stockings
Suspenders | Braces
Cufflinks
Sash
Stole
Handkerchief
Apron
tr in: Dupatta | Chunni
tr jp: Obi
@ ug
Bra
Boxers | Boxer Shorts
Briefs
Underpants | Underwear | Knickers
Petticoat
Slip
Corset
Long Johns | Thermals
Bloomers
Lingerie
tr jp: Fundoshi
`;

export const clothing = defineCategory({
  slug: "clothing",
  name: "Clothing",
  data,
  tiers,
  sets: [
    [
      ["*", "Name an item of clothing (shoes, hats and accessories count)."],
      ["-tr", "Name an item of clothing that isn't a traditional garment of one culture."],
      ["hd,ft", "Name something you wear on your head or your feet."],
      ["hd", "Name a kind of headwear."],
      ["tp,bt", "Name a top, or something worn on the lower body."],
      ["ug", "Name an item of underwear."],
      ["jp", "Name a Japanese garment."],
    ],
    [
      ["*", "Name an item of clothing (shoes, hats and accessories count)."],
      ["tr", "Name a traditional garment from a particular culture."],
      ["-hd -ft", "Name an item of clothing that isn't headwear or footwear."],
      ["ow,dr", "Name a coat or jacket, or a dress or full-body garment."],
      ["ft", "Name a kind of footwear."],
      ["in ^d/k/s", "Name an Indian garment that starts with D, K or S."],
      ["ac ^s/t/c", "Name a worn accessory that starts with S, T or C."],
    ],
    [
      ["*", "Name an item of clothing (shoes, hats and accessories count)."],
      ["ac,ug,hd", "Name an accessory, an item of underwear or a kind of headwear."],
      ["tr -in -jp", "Name a traditional garment that isn't Indian or Japanese."],
      ["-tr", "Name an item of clothing that isn't a traditional garment of one culture."],
      ["hd,ft", "Name something you wear on your head or your feet."],
      ["ow ^p/t/b", "Name a coat or jacket that starts with P, T or B."],
      ["hd ^b/c", "Name a kind of headwear that starts with B or C."],
    ],
  ],
});
