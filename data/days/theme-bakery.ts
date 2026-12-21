import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-bakery";

const themeBakery = defineDay({
  slug: "theme-bakery",
  theme: "At the Bakery",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a bread that isn't a loaf.",
      notes:
        "A kind of bread that is usually made as something other than a loaf: rolls, baguettes, flatbreads, bagels, naan, pitta, tortillas, crumpets, English muffins. Plain sliced or tin loaves don't count, and neither do cakes or pastries such as croissants.",
    },
    {
      kind: "connection",
      text: "Name something baked that isn't sweet and isn't bread.",
      notes:
        "A baked food that is savoury rather than sweet and isn't bread: pies with savoury fillings, quiches, sausage rolls, pasties, lasagne, roast potatoes, crackers, pizza, cheese straws. Breads, cakes, biscuits and sweet pastries don't count.",
    },
    {
      kind: "trait",
      text: "Name a cake that isn't chocolate.",
      notes:
        "A kind of cake whose main flavour isn't chocolate: Victoria sponge, carrot cake, cheesecake, lemon drizzle, fruit cake, red velvet, angel food cake, cupcakes in other flavours. Chocolate cake and cakes named for chocolate (brownies, Black Forest, Sachertorte) don't count.",
    },
    {
      kind: "connection",
      text: "Name something you'd use to bake a cake that isn't an ingredient.",
      notes:
        "A tool, piece of equipment or other non-food thing used when baking a cake: an oven, a mixing bowl, a whisk, a cake tin, scales, a spatula, baking paper, a cooling rack. Ingredients (flour, eggs, sugar, butter) don't count.",
    },
    {
      kind: "connection",
      text: "Name something sticky that isn't glue.",
      notes:
        "Something usually sticky to touch that isn't glue or another adhesive sold as glue: honey, syrup, jam, toffee, sticky tape, chewing gum, sap, spider webs, candyfloss, slime. Glue of any kind (superglue, PVA, glue sticks) doesn't count.",
    },
    {
      kind: "two-way",
      text: "Name a pastry that's sweet.",
      notes:
        "A sweet pastry or pastry dessert: croissants count only with a sweet filling, so count pain au chocolat, Danish pastries, eclairs, profiteroles, baklava, apple turnovers, churros, mille-feuille, jam tarts. Savoury pastries (sausage rolls, pasties) and cakes don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you'd spread on toast that isn't butter.",
      notes:
        "Something commonly spread on toast that isn't butter (margarine and other butter-like spreads count only if the player names them, as they aren't butter): jam, marmalade, honey, peanut butter, Marmite, Nutella, avocado, cream cheese, hummus. Butter doesn't count.",
    },
  ],
});

export default themeBakery;
