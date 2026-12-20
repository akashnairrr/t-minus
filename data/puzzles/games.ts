import { defineCategory } from "./build";
import tiers from "../tiers/games";

// Tags: bd = board game, cd = card game, dc = uses dice, tl = uses tiles, ab = two-player strategy game with no luck,
// tk = trick-taking card game, cs = casino or gambling game, wd = word game, pt = party game,
// sl = played alone, in = from India, an = over 1,000 years old
const data = `
# Board games
bd ab an in: Chess
bd ab an: Chaturanga
bd ab: Checkers | Draughts
bd ab an: Go | Weiqi | Baduk
bd ab: Othello | Reversi
bd ab: Connect Four | Connect 4
bd ab an: Mancala | Oware | Kalah | Pallanguzhi
bd ab: Chinese Checkers
bd ab an: Nine Men's Morris | Mills
bd ab: Shogi
bd ab an: Xiangqi | Chinese Chess
bd ab: Tic-tac-toe | Noughts and Crosses
bd ab: Gomoku | Five in a Row
bd ab an: Hnefatafl | Tafl
bd ab an: Petteia
bd ab an: Latrunculi | Ludus Latrunculorum
bd ab: Stratego
bd dc an: Backgammon
bd dc in: Ludo
bd dc in: Pachisi | Chaupar
bd dc in: Snakes and Ladders | Chutes and Ladders
bd dc an: Senet
bd dc an: Royal Game of Ur | Game of Ur
bd dc an: Mehen
bd dc an: Patolli
bd dc an: Liubo
bd dc: Monopoly
bd dc: Risk
bd dc: Catan | Settlers of Catan
bd dc: Cluedo | Clue
bd dc: Trivial Pursuit
bd dc: Mouse Trap
bd dc: Yahtzee
bd: Ticket to Ride
bd tl: Carcassonne
bd tl: Azul
bd: Pandemic
bd: Sorry!
bd: Candy Land
bd: The Game of Life | Game of Life
bd: Battleship | Battleships
bd: Guess Who
bd: Diplomacy
bd: Agricola
bd in: Carrom
bd pt: Pictionary
bd sl: Peg Solitaire
bd tl wd: Scrabble
bd tl wd: Upwords
bd pt wd: Balderdash
# Dice games
dc cs: Craps
dc cs: Sic Bo
dc: Liar's Dice
dc: Farkle
dc: Bunco
dc sl: Shut the Box
dc wd: Boggle
an: Knucklebones | Jacks
# Card games
cd cs: Poker | Texas Hold'em
cd cs: Blackjack | Twenty-One | Pontoon
cd cs: Baccarat
cd cs in: Teen Patti | Flash
cd tk: Bridge | Contract Bridge
cd tk: Hearts
cd tk: Spades
cd tk: Euchre
cd tk: Whist
cd tk: Pinochle
cd tk: Skat
cd tk: Piquet
cd tk: Belote
cd tk in: Twenty-eight | 28
cd tk in: Mendikot
cd tk in: Callbreak | Call Break
cd: Rummy
cd: Gin Rummy
cd: Canasta
cd: Cribbage
cd: Go Fish
cd: Snap
cd: Old Maid
cd: Crazy Eights
cd: Uno
cd: War
cd: Durak
cd: Speed | Spit
cd: Bezique
cd: Hanafuda
cd in: Ganjifa
cd: Magic: The Gathering | Magic
cd sl: Solitaire | Patience | Klondike
cd sl: FreeCell
cd sl: Spider Solitaire
cd pt: Bluff | Cheat | I Doubt It
cd pt: Spoons
cd pt: Exploding Kittens
cd pt: Cards Against Humanity
cd pt: Apples to Apples
cd pt wd: Taboo
cd pt wd: Codenames
cd pt bd: Dixit
# Tile games
tl: Dominoes | Domino
tl: Mahjong
tl sl: Mahjong Solitaire
tl: Rummikub
tl: Qwirkle
tl wd: Bananagrams
# Other
wd: Hangman
wd pt: Scattergories
pt: Charades
pt: Mafia | Werewolf
pt: Twister
pt: Jenga
cs: Roulette
cs: Keno
cs: Bingo | Housie | Tambola
`;

export const games = defineCategory({
  slug: "games",
  name: "Board & card games",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a board, card, dice or tile game."],
      ["bd", "Name a board game."],
      ["bd -dc", "Name a board game that doesn't use dice."],
      ["-cd", "Name a game that isn't a card game."],
      ["dc,tl", "Name a game played with dice or tiles."],
      ["tl", "Name a game played with tiles."],
      ["an", "Name a game over 1,000 years old (like chess or Go)."],
    ],
    [
      ["*", "Name a board, card, dice or tile game."],
      ["cd", "Name a card game."],
      ["cd,pt", "Name a card game or a party game."],
      ["-bd", "Name a game that isn't a board game."],
      ["-cd", "Name a game that isn't a card game."],
      ["ab", "Name a two-player strategy game with no luck (like chess)."],
      ["cs", "Name a casino or gambling game."],
    ],
    [
      ["*", "Name a board, card, dice or tile game."],
      ["-cd", "Name a game that isn't a card game."],
      ["dc,tl", "Name a game played with dice or tiles."],
      ["bd", "Name a board game."],
      ["cd,pt", "Name a card game or a party game."],
      ["wd", "Name a word game."],
      ["pt", "Name a party game."],
    ],
  ],
});
