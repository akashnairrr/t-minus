import { defineCategory } from "./build";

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
  sets: [
    [
      ["*", "Name an item of clothing."],
      ["hd", "Name a hat or other headwear."],
      ["ft", "Name a type of footwear."],
      ["ow", "Name a coat, jacket or other outerwear."],
      ["ac", "Name a worn accessory, like a belt or scarf."],
      ["hd ^b/c", "Name a hat or headwear starting with B or C."],
      ["jp", "Name a traditional Japanese garment."],
    ],
    [
      ["*", "Name an item of clothing."],
      ["tp", "Name a top, like a shirt or sweater."],
      ["bt", "Name something worn on the lower body, like trousers or a skirt."],
      ["dr", "Name a dress or one-piece garment."],
      ["ug", "Name an item of underwear."],
      ["in", "Name a traditional Indian garment."],
      ["in bt", "Name a traditional Indian garment worn on the lower body."],
    ],
    [
      ["*", "Name an item of clothing."],
      ["ow", "Name a coat or jacket."],
      ["tr dr", "Name a traditional full-length dress or robe, like a sari."],
      ["tr ft", "Name a traditional style of footwear, like geta."],
      ["tr bt", "Name a traditional garment worn on the lower body, like a kilt."],
      ["^s", "Name an item of clothing starting with S."],
      ["^k", "Name an item of clothing starting with K."],
    ],
  ],
});
