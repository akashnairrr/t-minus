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
        "A kind of bread that is usually made as something other than a loaf: rolls, baguettes, flatbreads, bagels, naan, pitta, tortillas, crumpets, English muffins, roti, arepa, Brezel, bolillo. Loaves don't count.",
    },
    {
      kind: "trait",
      text: "Name a savoury pie or pastry.",
      notes:
        "A savoury (not sweet) pie or pastry: pork pies, sausage rolls, pasties, quiches, steak pies, chicken pies, samosas, empanadas, spanakopita, pot pies, vol-au-vents, cheese straws, burek.",
    },
    {
      kind: "trait",
      text: "Name a cake that isn't chocolate.",
      notes:
        "A kind of cake whose main flavour isn't chocolate: Victoria sponge, carrot cake, cheesecake, lemon drizzle, fruit cake, red velvet, angel food cake, cupcakes in other flavours. Chocolate cake and cakes named for chocolate (brownies, Black Forest, Sachertorte) don't count.",
    },
    {
      kind: "trait",
      text: "Name a tool you'd use to bake a cake.",
      notes:
        "A tool, piece of equipment or other non-food thing used when baking a cake: an oven, a mixing bowl, a whisk, a cake tin, scales, a spatula, baking paper, a cooling rack. Ingredients (flour, eggs, sugar, butter) don't count.",
    },
    {
      kind: "trait",
      text: "Name a food that's sticky.",
      notes:
        "A food that is usually sticky to touch: honey, syrup, jam, toffee, caramel, candyfloss, marshmallows, sticky rice, treacle, dates, chewing gum, mochi, nougat, flapjacks, peanut butter, jalebi, gulab jamun, dulce de leche.",
    },
    {
      kind: "two-way",
      text: "Name a pastry that's sweet.",
      notes:
        "A sweet pastry or pastry dessert, filled or plain: croissants, pain au chocolat, Danish pastries, eclairs, profiteroles, baklava, apple turnovers, churros, mille-feuille, jam tarts, medialunas, conchas, gujiya, Franzbrötchen. Savoury pastries (sausage rolls, pasties) don't count.",
    },
    {
      kind: "two-way",
      text: "Name something you'd spread on toast.",
      notes:
        "Something commonly spread on toast: butter, jam, marmalade, honey, peanut butter, Marmite, chocolate spread, avocado, cream cheese, margarine, hummus, ghee, chutney, dulce de leche.",
    },
  ],
});

export default themeBakery;
