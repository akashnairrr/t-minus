import { defineCategory } from "./build";
import tiers from "../tiers/drinks";

// Tags: ht = usually served hot, cf = coffee, eb = espresso-based, te = tea (from the tea plant),
// jp / cn = Japanese / Chinese tea, hb = herbal tea, al = alcoholic, sp = spirit, ws = kind of
// whisky, gp = distilled from grapes, an = anise-flavoured, as = Asian spirit, fb = fruit brandy,
// lq = liqueur, bw = beer, wine and similar, ck = cocktail, gn / rm / vd / tq / wh = based on gin /
// rum / vodka / tequila or mezcal / whisky
const data = `
# Coffee
ht cf eb: Espresso
ht cf eb: Latte | Caffe Latte | Cafe Latte
ht cf eb: Cappuccino
ht cf eb: Americano
ht cf eb: Macchiato
ht cf eb: Flat White
ht cf eb: Mocha | Caffe Mocha
ht cf eb: Cortado
ht cf eb: Ristretto
ht cf eb: Lungo
ht cf eb: Doppio
ht cf eb: Long Black
ht cf eb: Piccolo
ht cf eb: Cafe Bombon
ht cf eb: Galao
ht cf eb: Red Eye
cf eb: Affogato
ht cf: Turkish Coffee
ht cf: Filter Coffee | Drip Coffee
ht cf: South Indian Filter Coffee
ht cf: Cafe au Lait
ht cf: Dalgona Coffee
ht cf: Cafe de Olla
cf: Cold Brew
cf: Iced Coffee
cf: Vietnamese Iced Coffee
cf: Frappe
cf: Frappuccino
ht cf al ck wh: Irish Coffee
# Tea
ht te: Green Tea
ht te: Black Tea
ht te: White Tea
ht te: Earl Grey
ht te: Darjeeling
ht te: Assam
ht te: Masala Chai | Chai
ht te: English Breakfast
ht te: Ceylon Tea
ht te: Teh Tarik
ht te: Butter Tea | Po Cha
ht te jp: Matcha
ht te jp: Sencha
ht te jp: Gyokuro
ht te jp: Genmaicha
ht te jp: Hojicha
ht te jp: Bancha
ht te jp: Kukicha
ht te cn: Oolong
ht te cn: Pu-erh
ht te cn: Lapsang Souchong
ht te cn: Longjing | Dragon Well
ht te cn: Tieguanyin
ht te cn: Jasmine Tea
ht te cn: Keemun
ht te cn: Da Hong Pao
ht te cn: White Peony | Bai Mudan
ht te cn: Silver Needle
te: Iced Tea
te: Sweet Tea
te: Thai Iced Tea
te: Bubble Tea | Boba
te: Kombucha
ht hb: Rooibos
ht hb: Chamomile Tea | Chamomile
ht hb: Peppermint Tea
ht hb: Hibiscus Tea | Karkade
ht hb: Yerba Mate | Mate
ht hb: Lemon and Ginger Tea
ht hb: Rosehip Tea
ht hb: Tulsi Tea
ht hb: Barley Tea | Mugicha
ht hb: Honeybush
# Other hot drinks
ht: Hot Chocolate | Cocoa
ht: Malted Milk | Horlicks
ht: Ovaltine
ht: Golden Milk | Haldi Doodh | Turmeric Latte
ht: Sahlab | Salep
ht: Atole
ht: Champurrado
ht: Bovril
ht al: Mulled Wine | Gluhwein
ht al wh ck: Hot Toddy
# Spirits
al sp: Vodka
al sp: Gin
al sp: Rum
al sp: Tequila
al sp: Mezcal
al sp: Whisky | Whiskey
al sp: Moonshine
al sp: Schnapps
al sp: Aquavit | Akvavit
al sp: Cachaca
al sp: Genever | Jenever
al sp: Horilka
al sp ws: Scotch | Scotch Whisky
al sp ws: Bourbon
al sp ws: Rye Whiskey | Rye
al sp ws: Irish Whiskey
al sp ws: Japanese Whisky
al sp ws: Tennessee Whiskey
al sp ws: Single Malt
al sp ws: Canadian Whisky
al sp ws: Poitin
al sp gp: Brandy
al sp gp: Cognac
al sp gp: Armagnac
al sp gp: Pisco
al sp gp: Grappa
al sp gp: Singani
al sp gp: Chacha
al sp gp: Tsipouro
al sp gp: Marc
al sp an gp: Ouzo
al sp an: Raki
al sp an: Arak
al sp an: Absinthe
al sp an: Pastis
al sp as: Soju
al sp as: Baijiu
al sp as: Shochu
al sp as: Arrack
al sp as: Feni
al sp as: Awamori
al sp as: Mahua
al sp as: Lambanog
al sp fb: Calvados
al sp fb: Kirsch
al sp fb: Slivovitz
al sp fb: Palinka
al sp fb: Poire Williams
al sp fb: Applejack
al sp fb: Rakia
al sp fb: Eau de Vie
# Liqueurs
al lq: Baileys
al lq: Kahlua
al lq: Amaretto
al lq: Cointreau
al lq: Grand Marnier
al lq: Triple Sec
al lq: Limoncello
al lq: Chartreuse
al lq: Benedictine
al lq: Jagermeister
al lq: Campari
al lq: Aperol
al lq: Frangelico
al lq: Drambuie
al lq: Galliano
al lq: Midori
al lq: Chambord
al lq: Malibu
al lq: Southern Comfort
al lq: Fernet-Branca | Fernet
al lq: Creme de Menthe
al lq: Creme de Cassis
al lq: St-Germain | Elderflower Liqueur
al lq: Advocaat
al lq: Blue Curacao | Curacao
al lq: Maraschino
al lq an: Sambuca
al lq an: Anisette
# Beer, wine and more
al bw: Beer
al bw: Lager
al bw: Ale
al bw: Stout
al bw: Porter
al bw: IPA | India Pale Ale
al bw: Pilsner
al bw: Wheat Beer | Hefeweizen | Weissbier
al bw: Bock
al bw: Saison
al bw: Gose
al bw: Lambic
al bw: Kolsch
al bw: Bitter
al bw: Dunkel
al bw: Barleywine
al bw: Wine
al bw: Red Wine
al bw: White Wine
al bw: Rose | Rosé Wine
al bw: Champagne
al bw: Prosecco
al bw: Cava
al bw: Port
al bw: Sherry
al bw: Madeira
al bw: Marsala
al bw: Vermouth
al bw: Sake
al bw: Cider
al bw: Perry
al bw: Mead
al bw: Palm Wine | Toddy
# Cocktails
al ck gn: Martini | Gin Martini | Dry Martini
al ck gn: Negroni
al ck gn: Gimlet
al ck gn: Tom Collins
al ck gn: Gin Fizz
al ck gn: French 75
al ck gn: Aviation
al ck gn: Bramble
al ck gn: Gin and Tonic | G&T
al ck gn: Southside
al ck gn: Last Word
al ck gn: Bee's Knees
al ck gn: Corpse Reviver
al ck gn: Singapore Sling
al ck gn: Clover Club
al ck gn: Vesper
al ck rm: Mojito
al ck rm: Daiquiri
al ck rm: Pina Colada
al ck rm: Mai Tai
al ck rm: Dark 'n' Stormy | Dark and Stormy
al ck rm: Cuba Libre | Rum and Coke
al ck rm: Zombie
al ck rm: Painkiller
al ck rm: Hurricane
al ck rm: Planter's Punch
al ck rm: Rum Punch
al ck vd: Cosmopolitan | Cosmo
al ck vd: Moscow Mule
al ck vd: Bloody Mary
al ck vd: Screwdriver
al ck vd: White Russian
al ck vd: Black Russian
al ck vd: Sex on the Beach
al ck vd: Espresso Martini
al ck vd: Sea Breeze
al ck vd: Lemon Drop
al ck vd: Kamikaze
al ck vd: Harvey Wallbanger
al ck tq: Margarita
al ck tq: Paloma
al ck tq: Tequila Sunrise
al ck tq: Tommy's Margarita
al ck tq: El Diablo
al ck tq: Batanga
al ck tq: Matador
al ck tq: Mezcal Negroni
al ck wh: Old Fashioned
al ck wh: Manhattan
al ck wh: Whiskey Sour | Whisky Sour
al ck wh: Mint Julep
al ck wh: Sazerac
al ck wh: Boulevardier
al ck wh: Rob Roy
al ck wh: Penicillin
al ck wh: Rusty Nail
al ck wh: Godfather
al ck wh: Whiskey Smash
al ck wh: Paper Plane
al ck: Caipirinha
al ck: Pisco Sour
al ck: Aperol Spritz | Spritz
al ck: Bellini
al ck: Mimosa
al ck: Kir Royale | Kir
al ck: Sidecar
al ck: Sangria
al ck: Michelada
al ck: Long Island Iced Tea
al ck: Americano Cocktail
al ck: Pimm's Cup | Pimm's
# Soft drinks and more
Water
Milk
Orange Juice
Apple Juice
Lemonade
Coca-Cola | Coke | Cola
Pepsi
Sprite
Fanta
7 Up | Seven Up
Dr Pepper
Root Beer
Ginger Ale
Ginger Beer
Mountain Dew
Tonic Water | Tonic
Cream Soda
Irn-Bru
Thums Up
Inca Kola
Milkshake
Smoothie
Lassi
Ayran
Kvass
Horchata
Agua Fresca
Coconut Water
Buttermilk | Chaas
Jaljeera
Nimbu Pani
Sugarcane Juice
Red Bull
Gatorade
Soda Water | Club Soda | Sparkling Water
`;

export const drinks = defineCategory({
  slug: "drinks",
  name: "Drinks",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a drink."],
      ["-al", "Name a non-alcoholic drink."],
      ["ht", "Name a drink usually served hot."],
      ["te,cf", "Name a kind of tea or a coffee drink."],
      ["-ht", "Name a drink usually served cold or at room temperature."],
      ["hb", "Name a herbal tea (not from the tea plant)."],
      ["eb", "Name a coffee drink made with espresso (like a latte)."],
    ],
    [
      ["*", "Name a drink."],
      ["al", "Name an alcoholic drink."],
      ["al -ck", "Name an alcoholic drink that isn't a cocktail."],
      ["sp,lq", "Name a spirit or a liqueur."],
      ["sp", "Name a spirit."],
      ["ws", "Name a kind of whisky or whiskey."],
      ["gp", "Name a spirit distilled from grapes."],
    ],
    [
      ["*", "Name a drink."],
      ["ck", "Name a cocktail."],
      ["ck -vd", "Name a cocktail that isn't based on vodka."],
      ["bw,lq", "Name a beer, wine (or similar) or a liqueur."],
      ["-ht", "Name a drink usually served cold or at room temperature."],
      ["rm", "Name a rum-based cocktail."],
      ["wh", "Name a whisky-based cocktail."],
    ],
  ],
});
