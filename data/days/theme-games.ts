import { defineDay } from "@/data/puzzles/build";
import seeds from "@/data/seeds/theme-games";

const themeGames = defineDay({
  slug: "theme-games",
  theme: "Game Night",
  seeds,
  prompts: [
    {
      kind: "trait",
      text: "Name a board game that isn't chess.",
      notes:
        "A game played on a board, other than chess and its versions: Monopoly, Scrabble, Snakes and Ladders, Cluedo, draughts, backgammon, Ludo, Go, Catan, Risk. Card games without a board and video games don't count.",
    },
    {
      kind: "trait",
      text: "Name a game you can play with just a pen and paper.",
      notes:
        "A game that needs nothing more than a pen or pencil and paper: noughts and crosses, hangman, dots and boxes, battleships, consequences, sudoku, word searches, MASH, Pictionary drawn on paper.",
    },
    {
      kind: "connection",
      text: "Name something used to play a game that isn't a ball or a card.",
      notes:
        "An object used to play a game that isn't a ball or a playing card: dice, counters, a board, a controller, a spinner, a timer, chess pieces, dominoes, a cue, marbles, darts. Balls and cards of any kind don't count.",
    },
    {
      kind: "trait",
      text: "Name a game played at a children's party.",
      notes:
        "A game commonly played at children's parties: pass the parcel, musical chairs, musical statues, pin the tail on the donkey, hide and seek, sleeping lions, a treasure hunt, piñata. Games mostly played elsewhere don't count.",
    },
    {
      kind: "trait",
      text: "Name a game you play with a partner or a team.",
      notes:
        "A game played in pairs or teams: charades, Pictionary, bridge, tug of war, doubles in tennis count, Trivial Pursuit in teams, Codenames, pub quiz, relay races, Articulate. Games always played alone or one against one only (solitaire, chess) don't count.",
    },
    {
      kind: "two-way",
      text: "Name a card game that isn't poker.",
      notes:
        "A game played with a deck of cards, other than poker in any of its forms (Texas hold 'em, stud and the like don't count): snap, rummy, bridge, blackjack, solitaire, Uno, go fish, crazy eights, whist, cribbage.",
    },
    {
      kind: "two-way",
      text: "Name a video game character who isn't Mario.",
      notes:
        "A character from a video game, other than Mario himself: Luigi, Sonic, Pac-Man, Link, Pikachu, Lara Croft, Master Chief, Kirby, Donkey Kong, Steve from Minecraft. Mario doesn't count; his friends and rivals do.",
    },
  ],
});

export default themeGames;
