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
        "A game played on a board, other than chess and its versions: Monopoly, Scrabble, Snakes and Ladders, Cluedo, draughts, backgammon, Ludo, carrom, Go, Catan, Risk. Card games without a board and video games don't count.",
    },
    {
      kind: "trait",
      text: "Name a game you can play with just a pen and paper.",
      notes:
        "A game that needs nothing more than a pen or pencil and paper: noughts and crosses, hangman, dots and boxes, battleships, consequences, sudoku, word searches, MASH, Pictionary drawn on paper, name place animal thing, Stadt Land Fluss, raja mantri chor sipahi, tutti frutti.",
    },
    {
      kind: "connection",
      text: "Name something used to play a game that isn't a ball.",
      notes:
        "An object used to play a game that isn't a ball of any kind: cards, dice, counters, a board, a controller, a spinner, a timer, chess pieces, dominoes, a cue, marbles, darts.",
    },
    {
      kind: "trait",
      text: "Name a game played at a children's party.",
      notes:
        "A game commonly played at children's parties: pass the parcel, musical chairs, musical statues, pin the tail on the donkey, hide and seek, sleeping lions, a treasure hunt, piñata.",
    },
    {
      kind: "trait",
      text: "Name a game you play with a partner or a team.",
      notes:
        "A game played in pairs or teams: charades, Pictionary, bridge, tug of war, doubles in tennis count, Trivial Pursuit in teams, Codenames, pub quiz, relay races, Articulate. Games only ever played alone don't count.",
    },
    {
      kind: "two-way",
      text: "Name a card game.",
      notes:
        "A game played with cards: poker, snap, rummy, solitaire, blackjack, Uno, bridge, go fish, crazy eights, whist, cheat, old maid, teen patti.",
    },
    {
      kind: "two-way",
      text: "Name a video game character.",
      notes:
        "A well-known character from a video game: Mario, Luigi, Sonic, Pikachu, Link, Lara Croft, Pac-Man, Master Chief, Kirby, Donkey Kong, Steve from Minecraft.",
    },
  ],
});

export default themeGames;
