import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-shapes";

const themeShapes = defineDay({
  slug: "theme-shapes",
  theme: "Shape Up",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something shaped like a triangle.",
      notes:
        "Something that is usually triangular: a slice of pizza, a sandwich cut in half, a road sign, a pyramid, a sail, a coat hanger, a tent, a samosa, a guitar pick, a musical triangle.",
    },
    {
      kind: "connection",
      text: "Name something round that isn't a ball.",
      notes:
        "Something usually round (circular or spherical) that isn't any kind of ball: coins, wheels, plates, clocks, the Sun, the Moon, buttons, pizzas, oranges, rings, records, doughnuts.",
    },
    {
      kind: "connection",
      text: "Name something with exactly four sides that isn't a square.",
      notes:
        "Something whose usual shape has four straight sides that isn't a square: a door, a window, a book, a phone, a kite, a TV, a credit card, a rug, a brick, a page, a diamond shape. Squares (chessboard squares, square tiles, Post-it notes) don't count.",
    },
    {
      kind: "connection",
      text: "Name something shaped like a star.",
      notes:
        "Something that is usually star-shaped: a star in the sky as drawn, a starfish, a sheriff's badge, a Christmas tree topper, star fruit slices, a medal, a biscuit cut with a star cutter, sparkler trails.",
    },
    {
      kind: "connection",
      text: "Name something shaped like a cylinder.",
      notes:
        "Something whose usual shape is a cylinder: a tin can, a candle, a pipe, a battery, a rolling pin, a toilet roll tube, a drum, a tube of crisps, a pencil (round kind), a column, a glass, a log.",
    },
    {
      kind: "two-way",
      text: "Name something that's flat and thin.",
      notes:
        "Something whose usual shape is flat and thin: paper, a coin, a credit card, a playing card, a pancake, a CD, a leaf, a sheet of glass, a ruler, a slice of ham, a tortilla, a mirror. Thick or bulky things don't count.",
    },
    {
      kind: "two-way",
      text: "Name something that's shaped like a heart.",
      notes:
        "Something whose usual shape is a heart: a Valentine's card, a heart-shaped box of chocolates, a heart emoji, a locket, playing card hearts, a balloon, a sweet like Love Hearts, a leaf in some plants, a cookie cutter.",
    },
  ],
});

export default themeShapes;
