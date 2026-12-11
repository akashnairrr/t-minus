// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[games-1 #1] Name a board, card, dice or tile game.
uncommon: Baccarat | Euchre | Craps | Teen Patti | Hanafuda | Othello | Yahtzee | Cribbage | Gin Rummy | Canasta | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Whist | Diplomacy | Ticket to Ride | Spades | Keno | Bunco | Cards Against Humanity | Knucklebones | Pinochle | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Durak | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Go Fish | Senet | Codenames | Candy Land | Hearts | FreeCell | Mahjong Solitaire | Sorry! | Crazy Eights | Liar's Dice | Pachisi | War | Peg Solitaire | Boggle | Pictionary | Taboo | Snap | Mafia | Guess Who
rare: Chaturanga | Bananagrams | Exploding Kittens | Spider Solitaire | Skat | Shut the Box | Dixit | Sic Bo | Speed | Old Maid | Azul | Scattergories | Belote | Apples to Apples | Pandemic | Balderdash | Piquet | Latrunculi | Ganjifa | Qwirkle | Twenty-eight | Bezique | Agricola | Patolli | Mehen | Bluff | Liubo | Upwords | Petteia | Spoons | Mouse Trap | Mendikot | Callbreak

[games-1 #2] Name a board game.
uncommon: Cluedo | Mancala | Othello | Yahtzee | Snakes and Ladders | Risk | Stratego | The Game of Life | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Carcassonne | Nine Men's Morris | Gomoku | Senet | Pictionary | Guess Who
rare: Chaturanga | Candy Land | Sorry! | Pachisi | Peg Solitaire | Dixit | Azul | Pandemic | Balderdash | Latrunculi | Agricola | Patolli | Mehen | Liubo | Upwords | Petteia | Mouse Trap

[games-1 #3] Name a board game that doesn't use dice.
uncommon: Mancala | Othello | Stratego | The Game of Life | Battleship | Diplomacy | Ticket to Ride | Hnefatafl | Chinese Checkers | Connect Four | Carcassonne | Nine Men's Morris | Gomoku | Candy Land | Pictionary | Guess Who
rare: Chaturanga | Sorry! | Peg Solitaire | Dixit | Azul | Pandemic | Balderdash | Latrunculi | Agricola | Upwords | Petteia

[games-1 #4] Name a game that isn't a card game.
uncommon: Craps | Mancala | Othello | Yahtzee | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Keno | Bunco | Knucklebones | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Senet | Candy Land | Mahjong Solitaire | Sorry! | Boggle | Pictionary | Mafia | Guess Who
rare: Chaturanga | Liar's Dice | Pachisi | Peg Solitaire | Bananagrams | Shut the Box | Sic Bo | Azul | Scattergories | Pandemic | Balderdash | Latrunculi | Qwirkle | Agricola | Patolli | Mehen | Liubo | Upwords | Petteia | Mouse Trap

[games-1 #5] Name a game played with dice or tiles.
uncommon: Craps | Cluedo | Yahtzee | Dominoes | Snakes and Ladders | Risk | Royal Game of Ur | Bunco | Trivial Pursuit | Farkle | Carcassonne | Senet | Mahjong Solitaire | Liar's Dice | Boggle
rare: Pachisi | Bananagrams | Shut the Box | Sic Bo | Azul | Qwirkle | Patolli | Mehen | Liubo | Upwords | Mouse Trap

[games-2 #1] Name a board, card, dice or tile game.
uncommon: Baccarat | Euchre | Craps | Teen Patti | Hanafuda | Othello | Yahtzee | Cribbage | Gin Rummy | Canasta | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Whist | Diplomacy | Ticket to Ride | Spades | Keno | Bunco | Cards Against Humanity | Knucklebones | Pinochle | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Durak | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Go Fish | Senet | Codenames | Candy Land | Hearts | FreeCell | Mahjong Solitaire | Sorry! | Crazy Eights | Liar's Dice | Pachisi | War | Peg Solitaire | Boggle | Pictionary | Taboo | Snap | Mafia | Guess Who
rare: Chaturanga | Bananagrams | Exploding Kittens | Spider Solitaire | Skat | Shut the Box | Dixit | Sic Bo | Speed | Old Maid | Azul | Scattergories | Belote | Apples to Apples | Pandemic | Balderdash | Piquet | Latrunculi | Ganjifa | Qwirkle | Twenty-eight | Bezique | Agricola | Patolli | Mehen | Bluff | Liubo | Upwords | Petteia | Spoons | Mouse Trap | Mendikot | Callbreak

[games-2 #2] Name a card game.
uncommon: Baccarat | Euchre | Teen Patti | Cribbage | Gin Rummy | Canasta | Whist | Spades | Cards Against Humanity | Pinochle | Durak | Go Fish | Codenames | Hearts | FreeCell | Crazy Eights | War | Exploding Kittens | Spider Solitaire | Skat | Taboo | Snap
rare: Dixit | Speed | Old Maid | Belote | Apples to Apples | Piquet | Ganjifa | Twenty-eight | Bezique | Bluff | Spoons | Mendikot | Callbreak

[games-2 #3] Name a card game or a party game.
uncommon: Baccarat | Euchre | Teen Patti | Canasta | Jenga | Whist | Spades | Cards Against Humanity | Pinochle | Durak | Go Fish | Codenames | Hearts | FreeCell | Crazy Eights | War | Exploding Kittens | Spider Solitaire | Skat | Dixit | Speed | Old Maid | Pictionary | Taboo | Snap | Mafia
rare: Scattergories | Belote | Apples to Apples | Balderdash | Piquet | Ganjifa | Twenty-eight | Bezique | Bluff | Spoons | Mendikot | Callbreak

[games-2 #4] Name a game that isn't a board game.
uncommon: Baccarat | Euchre | Craps | Teen Patti | Gin Rummy | Canasta | Dominoes | Hangman | Jenga | Whist | Spades | Keno | Bunco | Cards Against Humanity | Knucklebones | Pinochle | Durak | Farkle | Go Fish | Codenames | Hearts | FreeCell | Mahjong Solitaire | Crazy Eights | Liar's Dice | War | Bananagrams | Exploding Kittens | Spider Solitaire | Skat | Boggle | Taboo | Snap | Mafia
rare: Shut the Box | Sic Bo | Speed | Old Maid | Scattergories | Belote | Apples to Apples | Piquet | Ganjifa | Qwirkle | Twenty-eight | Bezique | Bluff | Spoons | Mendikot | Callbreak

[games-2 #5] Name a game that isn't a card game.
uncommon: Craps | Mancala | Othello | Yahtzee | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Keno | Bunco | Knucklebones | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Senet | Candy Land | Mahjong Solitaire | Sorry! | Boggle | Pictionary | Mafia | Guess Who
rare: Chaturanga | Liar's Dice | Pachisi | Peg Solitaire | Bananagrams | Shut the Box | Sic Bo | Azul | Scattergories | Pandemic | Balderdash | Latrunculi | Qwirkle | Agricola | Patolli | Mehen | Liubo | Upwords | Petteia | Mouse Trap

[games-3 #1] Name a board, card, dice or tile game.
uncommon: Baccarat | Euchre | Craps | Teen Patti | Hanafuda | Othello | Yahtzee | Cribbage | Gin Rummy | Canasta | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Whist | Diplomacy | Ticket to Ride | Spades | Keno | Bunco | Cards Against Humanity | Knucklebones | Pinochle | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Durak | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Go Fish | Senet | Codenames | Candy Land | Hearts | FreeCell | Mahjong Solitaire | Sorry! | Crazy Eights | Liar's Dice | Pachisi | War | Peg Solitaire | Boggle | Pictionary | Taboo | Snap | Mafia | Guess Who
rare: Chaturanga | Bananagrams | Exploding Kittens | Spider Solitaire | Skat | Shut the Box | Dixit | Sic Bo | Speed | Old Maid | Azul | Scattergories | Belote | Apples to Apples | Pandemic | Balderdash | Piquet | Latrunculi | Ganjifa | Qwirkle | Twenty-eight | Bezique | Agricola | Patolli | Mehen | Bluff | Liubo | Upwords | Petteia | Spoons | Mouse Trap | Mendikot | Callbreak

[games-3 #2] Name a game that isn't a card game.
uncommon: Craps | Mancala | Othello | Yahtzee | Dominoes | Snakes and Ladders | Risk | Stratego | Hangman | The Game of Life | Jenga | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Keno | Bunco | Knucklebones | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Farkle | Carcassonne | Nine Men's Morris | Gomoku | Senet | Candy Land | Mahjong Solitaire | Sorry! | Boggle | Pictionary | Mafia | Guess Who
rare: Chaturanga | Liar's Dice | Pachisi | Peg Solitaire | Bananagrams | Shut the Box | Sic Bo | Azul | Scattergories | Pandemic | Balderdash | Latrunculi | Qwirkle | Agricola | Patolli | Mehen | Liubo | Upwords | Petteia | Mouse Trap

[games-3 #3] Name a game played with dice or tiles.
uncommon: Craps | Cluedo | Yahtzee | Dominoes | Snakes and Ladders | Risk | Royal Game of Ur | Bunco | Trivial Pursuit | Farkle | Carcassonne | Senet | Mahjong Solitaire | Liar's Dice | Boggle
rare: Pachisi | Bananagrams | Shut the Box | Sic Bo | Azul | Qwirkle | Patolli | Mehen | Liubo | Upwords | Mouse Trap

[games-3 #4] Name a board game.
uncommon: Cluedo | Mancala | Othello | Yahtzee | Snakes and Ladders | Risk | Stratego | The Game of Life | Royal Game of Ur | Battleship | Diplomacy | Ticket to Ride | Hnefatafl | Trivial Pursuit | Chinese Checkers | Connect Four | Carcassonne | Nine Men's Morris | Gomoku | Senet | Pictionary | Guess Who
rare: Chaturanga | Candy Land | Sorry! | Pachisi | Peg Solitaire | Dixit | Azul | Pandemic | Balderdash | Latrunculi | Agricola | Patolli | Mehen | Liubo | Upwords | Petteia | Mouse Trap

[games-3 #5] Name a card game or a party game.
uncommon: Baccarat | Euchre | Teen Patti | Canasta | Jenga | Whist | Spades | Cards Against Humanity | Pinochle | Durak | Go Fish | Codenames | Hearts | FreeCell | Crazy Eights | War | Exploding Kittens | Spider Solitaire | Skat | Dixit | Speed | Old Maid | Pictionary | Taboo | Snap | Mafia
rare: Scattergories | Belote | Apples to Apples | Balderdash | Piquet | Ganjifa | Twenty-eight | Bezique | Bluff | Spoons | Mendikot | Callbreak
`;
export default tiers;
