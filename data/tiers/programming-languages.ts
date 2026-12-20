// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[programming-languages-1 #1] Name a programming language.
uncommon: Zig | OCaml | Ada | Haskell | Kotlin | MATLAB | Perl | Julia | B | Piet | Chef | Prolog | Frege | Smalltalk | Erlang | Scala | Objective-C | Malbolge | APL | Delphi | Dart | AWK | Scheme | D | Logo | Clojure | Whitespace | SAS | Tcl | Elixir | Mojo | Zsh | Common Lisp | ALGOL | Carbon | Datalog | Nim | PL/I | Racket | Q | J | Standard ML | BCPL | Groovy | Octave | V | Visual Basic
rare: Lean | Fish | Q# | Fennel | Agda | VBScript | ActionScript | Gleam | SNOBOL | AppleScript | LOLCODE | Eiffel | Simula | S | Shakespeare | Wolfram Language | Elm | INTERCAL | Idris | Stata | Haxe | CoffeeScript | K | Crystal | Befunge | Solidity | Emacs Lisp | E | Mercury | Jython | Miranda | PureScript | Hy | Curry | Turing | Ceylon | ReScript | ClojureScript | JRuby | Batch | Godel | Ook!

[programming-languages-1 #3] Name a programming language created before 2000.
uncommon: Ada | Haskell | MATLAB | Perl | B | Prolog | Smalltalk | Erlang | Objective-C | Malbolge | APL | Delphi | AWK | Scheme | Logo | SAS | Tcl | Zsh | Common Lisp | ALGOL | Datalog | PL/I | Racket | Q | J | Standard ML | BCPL | Octave | Visual Basic
rare: Agda | VBScript | ActionScript | SNOBOL | AppleScript | Eiffel | Simula | S | Wolfram Language | INTERCAL | Stata | K | Befunge | Emacs Lisp | E | Mercury | Jython | Miranda | Curry | Turing | Batch | Godel

[programming-languages-1 #4] Name a functional programming language, or one created before 1970.
uncommon: Frege | Erlang | Scala | APL | Scheme | Logo | Clojure | Elixir | Common Lisp | ALGOL | PL/I | Racket | Standard ML | BCPL | Agda | Gleam
rare: Lean | Fennel | SNOBOL | Simula | Wolfram Language | Elm | Idris | Emacs Lisp | Mercury | Miranda | PureScript | Hy | Curry | ReScript | ClojureScript

[programming-languages-1 #5] Name a programming language that isn't usually compiled to machine code.
uncommon: Perl | Julia | B | Piet | Chef | Prolog | Frege | Smalltalk | Erlang | Scala | Malbolge | APL | Dart | AWK | Scheme | Logo | Clojure | Whitespace | SAS | Tcl | Elixir | Zsh | Common Lisp | ALGOL | Datalog | PL/I | Racket | Q | J | Standard ML | BCPL | Groovy | Octave | Agda | VBScript | ActionScript | Visual Basic
rare: Lean | Fish | Q# | Fennel | Gleam | SNOBOL | AppleScript | LOLCODE | Simula | S | Shakespeare | Wolfram Language | Elm | INTERCAL | Idris | Stata | CoffeeScript | K | Befunge | Solidity | Emacs Lisp | E | Jython | Miranda | PureScript | Hy | Curry | Turing | Ceylon | ReScript | ClojureScript | JRuby | Batch | Godel | Ook!

[programming-languages-2 #1] Name a programming language.
uncommon: Zig | OCaml | Ada | Haskell | Kotlin | MATLAB | Perl | Julia | B | Piet | Chef | Prolog | Frege | Smalltalk | Erlang | Scala | Objective-C | Malbolge | APL | Delphi | Dart | AWK | Scheme | D | Logo | Clojure | Whitespace | SAS | Tcl | Elixir | Mojo | Zsh | Common Lisp | ALGOL | Carbon | Datalog | Nim | PL/I | Racket | Q | J | Standard ML | BCPL | Groovy | Octave | V | Visual Basic
rare: Lean | Fish | Q# | Fennel | Agda | VBScript | ActionScript | Gleam | SNOBOL | AppleScript | LOLCODE | Eiffel | Simula | S | Shakespeare | Wolfram Language | Elm | INTERCAL | Idris | Stata | Haxe | CoffeeScript | K | Crystal | Befunge | Solidity | Emacs Lisp | E | Mercury | Jython | Miranda | PureScript | Hy | Curry | Turing | Ceylon | ReScript | ClojureScript | JRuby | Batch | Godel | Ook!

[programming-languages-2 #3] Name a programming language created in 2000 or later.
uncommon: PowerShell | Zig | Kotlin | Julia | Piet | Chef | Frege | Scala | Dart | D | Clojure | Whitespace | Elixir | Mojo | Carbon | Nim | Groovy | V
rare: Lean | Fish | Q# | Fennel | Gleam | LOLCODE | Shakespeare | Elm | Idris | Haxe | CoffeeScript | Crystal | Solidity | PureScript | Hy | Ceylon | ReScript | ClojureScript | JRuby | Ook!

[programming-languages-3 #1] Name a programming language.
uncommon: Zig | OCaml | Ada | Haskell | Kotlin | MATLAB | Perl | Julia | B | Piet | Chef | Prolog | Frege | Smalltalk | Erlang | Scala | Objective-C | Malbolge | APL | Delphi | Dart | AWK | Scheme | D | Logo | Clojure | Whitespace | SAS | Tcl | Elixir | Mojo | Zsh | Common Lisp | ALGOL | Carbon | Datalog | Nim | PL/I | Racket | Q | J | Standard ML | BCPL | Groovy | Octave | V | Visual Basic
rare: Lean | Fish | Q# | Fennel | Agda | VBScript | ActionScript | Gleam | SNOBOL | AppleScript | LOLCODE | Eiffel | Simula | S | Shakespeare | Wolfram Language | Elm | INTERCAL | Idris | Stata | Haxe | CoffeeScript | K | Crystal | Befunge | Solidity | Emacs Lisp | E | Mercury | Jython | Miranda | PureScript | Hy | Curry | Turing | Ceylon | ReScript | ClojureScript | JRuby | Batch | Godel | Ook!

[programming-languages-3 #3] Name a functional programming language, or one created before 1970.
uncommon: Frege | Erlang | Scala | APL | Scheme | Logo | Clojure | Elixir | Common Lisp | ALGOL | PL/I | Racket | Standard ML | BCPL | Agda | Gleam
rare: Lean | Fennel | SNOBOL | Simula | Wolfram Language | Elm | Idris | Emacs Lisp | Mercury | Miranda | PureScript | Hy | Curry | ReScript | ClojureScript

[programming-languages-3 #4] Name a programming language created before 2000.
uncommon: Ada | Haskell | MATLAB | Perl | B | Prolog | Smalltalk | Erlang | Objective-C | Malbolge | APL | Delphi | AWK | Scheme | Logo | SAS | Tcl | Zsh | Common Lisp | ALGOL | Datalog | PL/I | Racket | Q | J | Standard ML | BCPL | Octave | Visual Basic
rare: Agda | VBScript | ActionScript | SNOBOL | AppleScript | Eiffel | Simula | S | Wolfram Language | INTERCAL | Stata | K | Befunge | Emacs Lisp | E | Mercury | Jython | Miranda | Curry | Turing | Batch | Godel

[programming-languages-3 #5] Name a programming language created in 2000 or later.
uncommon: PowerShell | Zig | Kotlin | Julia | Piet | Chef | Frege | Scala | Dart | D | Clojure | Whitespace | Elixir | Mojo | Carbon | Nim | Groovy | V
rare: Lean | Fish | Q# | Fennel | Gleam | LOLCODE | Shakespeare | Elm | Idris | Haxe | CoffeeScript | Crystal | Solidity | PureScript | Hy | Ceylon | ReScript | ClojureScript | JRuby | Ook!

[programming-languages-1 #2] Name a programming language created in 1990 or later.
uncommon: Ruby | Delphi | TypeScript | Crystal | Lua | Rust | Elm | PowerShell | OCaml | Chef | Haskell | Kotlin | ReScript | Frege | Mercury | Nim | Python | Malbolge | Clojure | Visual Basic | Zsh | Elixir | VBScript | ActionScript | Swift
rare: Fish | Fennel | Lean | Q# | LOLCODE | AppleScript | Haxe | CoffeeScript | Solidity | Hy | Julia | Befunge | Mojo | Dart | Groovy | Scratch | C# | Jython | PureScript | Zig | Idris | Racket | Scala | JRuby | Whitespace | ClojureScript | Piet | Ook! | Gleam

[programming-languages-2 #2] Name a programming language created in 1970 or later.
uncommon: Delphi | TypeScript | Bash | Crystal | Lua | Rust | Elm | PowerShell | OCaml | Chef | Haskell | Kotlin | Perl | Octave | MATLAB | ReScript | Prolog | Smalltalk | Frege | Mercury | Nim | Objective-C | Python | Malbolge | AWK | Clojure | Visual Basic | Zsh | Common Lisp | Wolfram Language | Datalog | SAS | Elixir | Standard ML | VBScript | ActionScript | Swift | LOLCODE | AppleScript
rare: Fish | Fennel | Lean | Q# | INTERCAL | Haxe | Stata | CoffeeScript | Solidity | Hy | Julia | Befunge | Ada | Mojo | Emacs Lisp | Pascal | Miranda | Dart | Groovy | Scratch | C# | Jython | PureScript | Zig | Tcl | Idris | Erlang | Scheme | Racket | Scala | Eiffel | JRuby | Whitespace | ClojureScript | Piet | Ook! | Batch | Agda | Gleam

[programming-languages-2 #4] Name a programming language created in 1990 or later.
uncommon: Ruby | Delphi | TypeScript | Crystal | Lua | Rust | Elm | PowerShell | OCaml | Chef | Haskell | Kotlin | ReScript | Frege | Mercury | Nim | Python | Malbolge | Clojure | Visual Basic | Zsh | Elixir | VBScript | ActionScript | Swift
rare: Fish | Fennel | Lean | Q# | LOLCODE | AppleScript | Haxe | CoffeeScript | Solidity | Hy | Julia | Befunge | Mojo | Dart | Groovy | Scratch | C# | Jython | PureScript | Zig | Idris | Racket | Scala | JRuby | Whitespace | ClojureScript | Piet | Ook! | Gleam

[programming-languages-2 #5] Name a programming language from the 1990s, or one used mainly for maths and science.
uncommon: Curry | Brainfuck | Fortran | Ruby | Delphi | Lua | OCaml | Haskell | Octave | MATLAB | Mercury | Python | Malbolge | Visual Basic
rare: Zsh | Wolfram Language | SAS | VBScript | ActionScript | AppleScript | Stata | Julia | Befunge | Jython | APL | Racket

[programming-languages-3 #2] Name a programming language that isn't a shell or scripting language.
uncommon: C | Delphi | TypeScript | BASIC | Crystal | Rust | Elm | OCaml | Chef | Haskell | Kotlin | Octave | MATLAB | ReScript | Logo | Prolog | Smalltalk | Frege | Mercury | Nim | Objective-C | Lisp | Malbolge | Clojure | Visual Basic | Common Lisp | ALGOL | Wolfram Language | Datalog | SNOBOL | PL/I | SAS | Elixir | Standard ML | BCPL | ActionScript | Swift | LOLCODE
rare: Fennel | Lean | Q# | INTERCAL | Simula | Haxe | Stata | CoffeeScript | Solidity | Hy | Julia | Befunge | Ada | Mojo | Emacs Lisp | Pascal | Miranda | Dart | Groovy | Scratch | C# | Jython | PureScript | Zig | Idris | APL | Erlang | Scheme | Racket | Scala | Eiffel | JRuby | Whitespace | ClojureScript | Piet | Ook! | Agda | Gleam
`;
export default tiers;
