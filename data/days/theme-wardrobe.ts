import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-wardrobe";

const themeWardrobe = defineDay({
  slug: "theme-wardrobe",
  theme: "In the Wardrobe",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something you wear on your top half.",
      notes:
        "Something worn on the upper body: shirts, T-shirts, jumpers, jackets, coats, blouses, hoodies, vests, cardigans, scarves, bras, waistcoats, ties.",
    },
    {
      kind: "trait",
      text: "Name a piece of clothing that's usually made of wool.",
      notes:
        "A piece of clothing or accessory usually made of wool or knitted from wool: jumpers, scarves, woolly hats, socks, gloves, cardigans, mittens, coats, shawls. Clothing usually made of other materials doesn't count.",
    },
    {
      kind: "connection",
      text: "Name something you wear on your feet.",
      notes:
        "Something worn on the feet: shoes, socks, trainers, boots, sandals, slippers, flip-flops, wellies, high heels, flippers, tights, ice skates, roller skates.",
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
      text: "Name something you'd keep in a wardrobe.",
      notes:
        "Something commonly kept in a wardrobe: clothes, shoes, coats, dresses, suits, hangers, bags, belts, ties, scarves, hats, boxes, spare bedding, a mirror.",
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
