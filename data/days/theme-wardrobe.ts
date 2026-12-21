import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-wardrobe";

const themeWardrobe = defineDay({
  slug: "theme-wardrobe",
  theme: "In the Wardrobe",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something you wear on your top half that isn't a shirt or a T-shirt.",
      notes:
        "A piece of clothing worn on the upper body that isn't a shirt or T-shirt of any kind (polo shirts and dress shirts don't count): jumpers, jackets, coats, vests, cardigans, hoodies, blouses, bras, waistcoats. Scarves and ties count.",
    },
    {
      kind: "trait",
      text: "Name a piece of clothing that's usually made of wool.",
      notes:
        "A piece of clothing or accessory usually made of wool or knitted from wool: jumpers, scarves, woolly hats, socks, gloves, cardigans, mittens, coats, shawls. Clothing usually made of other materials doesn't count.",
    },
    {
      kind: "connection",
      text: "Name something people put on their feet that isn't shoes or socks.",
      notes:
        "Something people put on or wear on their feet other than shoes and socks. Every kind of footwear (trainers, boots, sandals, slippers, flip-flops, clogs) counts as shoes, and tights and stockings count as socks, so none of them count. Count flippers, ice skates, roller skates, skis, snowshoes, anklets, toe rings, plasters, nail polish, foot cream, henna.",
    },
    {
      kind: "connection",
      text: "Name something with a zip that isn't clothing.",
      notes:
        "Something that usually has a zip and isn't a piece of clothing: bags, suitcases, tents, pencil cases, sleeping bags, cushion covers, wallets, purses, laptop cases. Jackets, jeans, dresses and other clothing don't count.",
    },
    {
      kind: "trait",
      text: "Name a fabric that isn't cotton.",
      notes:
        "A fabric clothes are commonly made from, other than cotton: silk, wool, linen, polyester, nylon, velvet, leather, lace, satin, denim, fleece, lycra. Denim, corduroy and flannel count, even though they are often made of cotton.",
    },
    {
      kind: "two-way",
      text: "Name something in a wardrobe that isn't clothes or shoes.",
      notes:
        "Something commonly kept in a wardrobe that isn't clothing or footwear: coat hangers, a mirror, mothballs, suitcases, boxes, a shelf, blankets, a rail, lavender bags, a hidden gift. Clothes and shoes of any kind don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you wear only in summer.",
      notes:
        "Something people usually wear only in summer or in hot weather: sunglasses, sun hats, swimsuits, shorts, flip-flops, sandals, sundresses, bikinis, sun cream (worn on skin), vests. Things worn all year round don't count.",
    },
  ],
});

export default themeWardrobe;
