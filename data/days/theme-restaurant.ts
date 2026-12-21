import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-restaurant";

const themeRestaurant = defineDay({
  slug: "theme-restaurant",
  theme: "Eating Out",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something on a restaurant table that isn't food.",
      notes:
        "Something usually found on a restaurant table that isn't food or drink: cutlery, plates, glasses, napkins, a menu, a candle, salt and pepper shakers, a tablecloth, a vase of flowers, a bill, a number stand, chopsticks.",
    },
    {
      kind: "trait",
      text: "Name a job in a restaurant that isn't chef or waiter.",
      notes:
        "A job done in a restaurant other than chef or cook and waiter or waitress: a dishwasher, a host, a manager, a bartender, a sommelier, a cashier, a kitchen porter, a cleaner, a delivery driver, a busboy. Every kind of chef or cook (a pastry chef, a sous chef) is turned down.",
    },
    {
      kind: "trait",
      text: "Name a food you eat with your hands.",
      notes:
        "A food usually eaten with the hands rather than cutlery: burgers, pizza, sandwiches, chips, tacos, sushi, naan, dosa, chicken wings, ribs, fruit, crisps, wraps.",
    },
    {
      kind: "connection",
      text: "Name something you'd order to drink with a meal.",
      notes:
        "A drink commonly ordered with a meal in a restaurant: water, wine, beer, cola, lemonade, orange juice, iced tea, lassi, sparkling water, tea, coffee, a milkshake, a cocktail.",
    },
    {
      kind: "connection",
      text: "Name something a waiter might say.",
      notes:
        "A word or phrase waiters commonly say to customers: hello, table for two, are you ready to order, enjoy your meal, anything else, the bill, would you like dessert, sorry, specials, still or sparkling, thank you, bon appetit.",
    },
    {
      kind: "two-way",
      text: "Name a dish you'd order as a starter.",
      notes:
        "A dish commonly ordered as a starter or first course: soup, garlic bread, prawn cocktail, bruschetta, samosas, salad, spring rolls, nachos, chicken wings, calamari, pate, olives, hummus, paneer tikka.",
    },
    {
      kind: "two-way",
      text: "Name a kind of restaurant.",
      notes:
        "A kind of restaurant, by its food or its style: Italian, Chinese, Indian, Mexican, Japanese, a steakhouse, a pizzeria, a burger bar, a sushi bar, a cafe, a diner, a buffet, a fast-food place, a fish and chip shop, a dhaba.",
    },
  ],
});

export default themeRestaurant;
