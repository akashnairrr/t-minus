import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-shapes";

const themeShapes = defineDay({
  slug: "theme-shapes",
  theme: "Shape Up",
  seeds,
  prompts: [
    {
      kind: "connection",
      text: "Name something shaped like a triangle that isn't food.",
      notes:
        "Something whose usual shape is a triangle or close to one that isn't food: a pyramid, a yield sign, a coat hanger, a set square, a sail, a guitar pick, a musical triangle, a tent, a roof gable. Food (pizza slices, sandwiches, samosas) doesn't count.",
    },
    {
      kind: "connection",
      text: "Name something round that isn't a ball or a coin.",
      notes:
        "Something whose usual shape is round (a circle or a sphere) that isn't a ball or a coin: a plate, a clock, a wheel, a pizza, the Sun, a CD, a ring, a button, a globe, a bubble, a doughnut, an orange.",
    },
    {
      kind: "connection",
      text: "Name something with exactly four sides that isn't a square.",
      notes:
        "Something whose usual shape has four straight sides that isn't a square: a door, a window, a book, a phone, a kite, a TV, a credit card, a rug, a brick, a page, a diamond shape. Squares (chessboard squares, square tiles, Post-it notes) don't count.",
    },
    {
      kind: "connection",
      text: "Name something shaped like a star that isn't a star in the sky.",
      notes:
        "Something whose usual shape is a star or star-like: a starfish, a sheriff's badge, a Christmas tree topper, star fruit (sliced), a star anise pod, a snowflake, a gold star sticker, a throwing star, a flag's star. Real stars in the sky don't count.",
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
