// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[games-1 #1] Name a board, card, dice or tile game.
uncommon: Hanafuda | Othello | Yahtzee | Cribbage | Gin Rummy | Canasta | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Whist | Diplomacy | Ticket to Ride | Spades | Keno | Bunco | Cards Against Humanity | Knucklebones | Pinochle | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Durak | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Go Fish | Senet | Codenames | Candy Land | Hearts | FreeCell | Mahjong Solitaire | Sorry! | Crazy Eights | Liar's Dice | Pachisi | War | Peg Solitaire
rare: Bananagrams | Exploding Kittens | Spider Solitaire | Skat | Shut the Box | Boggle | Dixit | Sic Bo | Speed | Charades | Old Maid | Azul | Pictionary | Twister | Scattergories | Belote | Apples to Apples | Taboo | Pandemic | Balderdash | Piquet | Latrunculi | Ganjifa | Qwirkle | Twenty-eight | Bezique | Snap | Agricola | Patolli | Mehen | Mafia | Bluff | Liubo | Upwords | Bingo | Petteia | Spoons | Mouse Trap | Guess Who | Mendikot | Callbreak

[games-1 #2] Name a board game.
uncommon: Cluedo | Mancala | Othello | Yahtzee | Snakes and Ladders | Risk | Stratego | The Game of Life | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Carcassonne | Nine Men's Morris | Gomoku | Senet
rare: Candy Land | Sorry! | Pachisi | Peg Solitaire | Dixit | Azul | Pictionary | Pandemic | Balderdash | Latrunculi | Agricola | Patolli | Mehen | Liubo | Upwords | Petteia | Mouse Trap | Guess Who

[games-1 #3] Name a board game that doesn't use dice.
uncommon: Mancala | Othello | Stratego | The Game of Life | Battleship | Diplomacy | Ticket to Ride | Hnefatafl | Chinese Checkers | Connect Four | Carcassonne | Nine Men's Morris | Gomoku | Candy Land
rare: Sorry! | Peg Solitaire | Dixit | Azul | Pictionary | Pandemic | Balderdash | Latrunculi | Agricola | Upwords | Petteia | Guess Who

[games-1 #4] Name a game that isn't a card game.
uncommon: Mancala | Othello | Yahtzee | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Keno | Bunco | Knucklebones | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Senet | Candy Land | Mahjong Solitaire | Sorry!
rare: Liar's Dice | Pachisi | Peg Solitaire | Bananagrams | Shut the Box | Boggle | Sic Bo | Charades | Azul | Pictionary | Twister | Scattergories | Pandemic | Balderdash | Latrunculi | Qwirkle | Agricola | Patolli | Mehen | Mafia | Liubo | Upwords | Bingo | Petteia | Mouse Trap | Guess Who

[games-1 #5] Name a game played with dice or tiles.
uncommon: Cluedo | Yahtzee | Dominoes | Snakes and Ladders | Risk | Royal Game of Ur | Bunco | Trivial Pursuit | Farkle | Carcassonne | Senet | Mahjong Solitaire | Liar's Dice
rare: Pachisi | Bananagrams | Shut the Box | Boggle | Sic Bo | Azul | Qwirkle | Patolli | Mehen | Liubo | Upwords | Mouse Trap

[games-2 #1] Name a board, card, dice or tile game.
uncommon: Hanafuda | Othello | Yahtzee | Cribbage | Gin Rummy | Canasta | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Whist | Diplomacy | Ticket to Ride | Spades | Keno | Bunco | Cards Against Humanity | Knucklebones | Pinochle | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Durak | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Go Fish | Senet | Codenames | Candy Land | Hearts | FreeCell | Mahjong Solitaire | Sorry! | Crazy Eights | Liar's Dice | Pachisi | War | Peg Solitaire
rare: Bananagrams | Exploding Kittens | Spider Solitaire | Skat | Shut the Box | Boggle | Dixit | Sic Bo | Speed | Charades | Old Maid | Azul | Pictionary | Twister | Scattergories | Belote | Apples to Apples | Taboo | Pandemic | Balderdash | Piquet | Latrunculi | Ganjifa | Qwirkle | Twenty-eight | Bezique | Snap | Agricola | Patolli | Mehen | Mafia | Bluff | Liubo | Upwords | Bingo | Petteia | Spoons | Mouse Trap | Guess Who | Mendikot | Callbreak

[games-2 #2] Name a card game.
uncommon: Cribbage | Gin Rummy | Canasta | Whist | Spades | Cards Against Humanity | Pinochle | Durak | Go Fish | Codenames | Hearts | FreeCell | Crazy Eights | War | Exploding Kittens | Spider Solitaire | Skat
rare: Dixit | Speed | Old Maid | Belote | Apples to Apples | Taboo | Piquet | Ganjifa | Twenty-eight | Bezique | Snap | Bluff | Spoons | Mendikot | Callbreak

[games-2 #3] Name a card game or a party game.
uncommon: Canasta | Jenga | Whist | Spades | Cards Against Humanity | Pinochle | Durak | Go Fish | Codenames | Hearts | FreeCell | Crazy Eights | War | Exploding Kittens | Spider Solitaire | Skat | Dixit | Speed | Charades | Old Maid
rare: Pictionary | Twister | Scattergories | Belote | Apples to Apples | Taboo | Balderdash | Piquet | Ganjifa | Twenty-eight | Bezique | Snap | Mafia | Bluff | Spoons | Mendikot | Callbreak

[games-2 #4] Name a game that isn't a board game.
uncommon: Gin Rummy | Canasta | Dominoes | Hangman | Jenga | Whist | Spades | Keno | Bunco | Cards Against Humanity | Knucklebones | Pinochle | Durak | Farkle | Go Fish | Codenames | Hearts | FreeCell | Mahjong Solitaire | Crazy Eights | Liar's Dice | War | Bananagrams | Exploding Kittens | Spider Solitaire | Skat
rare: Shut the Box | Boggle | Sic Bo | Speed | Charades | Old Maid | Twister | Scattergories | Belote | Apples to Apples | Taboo | Piquet | Ganjifa | Qwirkle | Twenty-eight | Bezique | Snap | Mafia | Bluff | Bingo | Spoons | Mendikot | Callbreak

[games-2 #5] Name a game that isn't a card game.
uncommon: Mancala | Othello | Yahtzee | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Keno | Bunco | Knucklebones | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Senet | Candy Land | Mahjong Solitaire | Sorry!
rare: Liar's Dice | Pachisi | Peg Solitaire | Bananagrams | Shut the Box | Boggle | Sic Bo | Charades | Azul | Pictionary | Twister | Scattergories | Pandemic | Balderdash | Latrunculi | Qwirkle | Agricola | Patolli | Mehen | Mafia | Liubo | Upwords | Bingo | Petteia | Mouse Trap | Guess Who

[games-3 #1] Name a board, card, dice or tile game.
uncommon: Hanafuda | Othello | Yahtzee | Cribbage | Gin Rummy | Canasta | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Whist | Diplomacy | Ticket to Ride | Spades | Keno | Bunco | Cards Against Humanity | Knucklebones | Pinochle | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Durak | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Go Fish | Senet | Codenames | Candy Land | Hearts | FreeCell | Mahjong Solitaire | Sorry! | Crazy Eights | Liar's Dice | Pachisi | War | Peg Solitaire
rare: Bananagrams | Exploding Kittens | Spider Solitaire | Skat | Shut the Box | Boggle | Dixit | Sic Bo | Speed | Charades | Old Maid | Azul | Pictionary | Twister | Scattergories | Belote | Apples to Apples | Taboo | Pandemic | Balderdash | Piquet | Latrunculi | Ganjifa | Qwirkle | Twenty-eight | Bezique | Snap | Agricola | Patolli | Mehen | Mafia | Bluff | Liubo | Upwords | Bingo | Petteia | Spoons | Mouse Trap | Guess Who | Mendikot | Callbreak

[games-3 #2] Name a game that isn't a card game.
uncommon: Mancala | Othello | Yahtzee | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Keno | Bunco | Knucklebones | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Senet | Candy Land | Mahjong Solitaire | Sorry!
rare: Liar's Dice | Pachisi | Peg Solitaire | Bananagrams | Shut the Box | Boggle | Sic Bo | Charades | Azul | Pictionary | Twister | Scattergories | Pandemic | Balderdash | Latrunculi | Qwirkle | Agricola | Patolli | Mehen | Mafia | Liubo | Upwords | Bingo | Petteia | Mouse Trap | Guess Who

[games-3 #3] Name a game played with dice or tiles.
uncommon: Cluedo | Yahtzee | Dominoes | Snakes and Ladders | Risk | Royal Game of Ur | Bunco | Trivial Pursuit | Farkle | Carcassonne | Senet | Mahjong Solitaire | Liar's Dice
rare: Pachisi | Bananagrams | Shut the Box | Boggle | Sic Bo | Azul | Qwirkle | Patolli | Mehen | Liubo | Upwords | Mouse Trap

[games-3 #4] Name a board game.
uncommon: Cluedo | Mancala | Othello | Yahtzee | Snakes and Ladders | Risk | Stratego | The Game of Life | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Carcassonne | Nine Men's Morris | Gomoku | Senet
rare: Candy Land | Sorry! | Pachisi | Peg Solitaire | Dixit | Azul | Pictionary | Pandemic | Balderdash | Latrunculi | Agricola | Patolli | Mehen | Liubo | Upwords | Petteia | Mouse Trap | Guess Who

[games-3 #5] Name a card game or a party game.
uncommon: Canasta | Jenga | Whist | Spades | Cards Against Humanity | Pinochle | Durak | Go Fish | Codenames | Hearts | FreeCell | Crazy Eights | War | Exploding Kittens | Spider Solitaire | Skat | Dixit | Speed | Charades | Old Maid
rare: Pictionary | Twister | Scattergories | Belote | Apples to Apples | Taboo | Balderdash | Piquet | Ganjifa | Twenty-eight | Bezique | Snap | Mafia | Bluff | Spoons | Mendikot | Callbreak
`;
export default tiers;
