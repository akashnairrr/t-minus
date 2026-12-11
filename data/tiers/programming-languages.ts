// Answer tiers for the scored prompts (see data/puzzles/build.ts). Drafted from Wikipedia page
// views by scripts/tiers.ts, then edited by hand. Answers not listed are obvious.
const tiers = `
[programming-languages-1 #1] Name a programming language.
uncommon: Zig | OCaml | Ada | Haskell | Kotlin | MATLAB | Perl | Julia | B | Piet | Chef | Prolog | Frege | Smalltalk | Erlang | Scala | Objective-C | Malbolge | APL | Delphi | Dart | AWK | Scheme | D | Logo | Clojure | Whitespace | SAS | Tcl | Elixir | Mojo | Zsh | Common Lisp | ALGOL | Carbon | Datalog | Nim | PL/I | Racket | Q | J | Standard ML | BCPL | Groovy | Octave | V | Visual Basic
rare: Lean | Fish | Q# | Fennel | Agda | VBScript | ActionScript | Gleam | SNOBOL | AppleScript | LOLCODE | Eiffel | Simula | S | Shakespeare | Wolfram Language | Elm | INTERCAL | Idris | Stata | Haxe | CoffeeScript | K | Crystal | Befunge | Solidity | Emacs Lisp | E | Mercury | Jython | Miranda | PureScript | Hy | Curry | Turing | Ceylon | ReScript | ClojureScript | JRuby | Batch | Godel | Ook!

[programming-languages-1 #2] Name a statically typed programming language.
uncommon: Swift | Pascal | Zig | OCaml | Ada | Haskell | Kotlin | Frege | Scala | Objective-C | Delphi | Dart | D | Mojo | ALGOL | Carbon | Nim | PL/I | Standard ML | Visual Basic
rare: Lean | Q# | V | Agda | Gleam | Eiffel | Simula | Elm | Idris | Haxe | Crystal | Solidity | Mercury | Miranda | PureScript | Ceylon | ReScript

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

[programming-languages-2 #2] Name a dynamically typed programming language.
uncommon: BASIC | PowerShell | MATLAB | Perl | Julia | Prolog | Smalltalk | Erlang | APL | AWK | Scheme | Logo | Clojure | Tcl | Elixir | Zsh | Common Lisp
rare: Fish | Fennel | Racket | Groovy | Octave | VBScript | ActionScript | SNOBOL | AppleScript | S | CoffeeScript | Emacs Lisp | Jython | Hy | ClojureScript | JRuby | Batch

[programming-languages-2 #3] Name a programming language created in 2000 or later.
uncommon: PowerShell | Zig | Kotlin | Julia | Piet | Chef | Frege | Scala | Dart | D | Clojure | Whitespace | Elixir | Mojo | Carbon | Nim | Groovy | V
rare: Lean | Fish | Q# | Fennel | Gleam | LOLCODE | Shakespeare | Elm | Idris | Haxe | CoffeeScript | Crystal | Solidity | PureScript | Hy | Ceylon | ReScript | ClojureScript | JRuby | Ook!

[programming-languages-2 #4] Name a programming language that isn't statically typed.
uncommon: Julia | B | Piet | Chef | Prolog | Smalltalk | Erlang | Malbolge | APL | AWK | Scheme | Logo | Clojure | Whitespace | SAS | Tcl | Elixir | Zsh | Common Lisp | Datalog | Racket | Q | J | BCPL | Groovy | Octave | VBScript
rare: Fish | Fennel | ActionScript | SNOBOL | AppleScript | LOLCODE | S | Shakespeare | Wolfram Language | INTERCAL | Stata | CoffeeScript | K | Befunge | Emacs Lisp | E | Jython | Hy | Curry | Turing | ClojureScript | JRuby | Batch | Godel | Ook!

[programming-languages-2 #5] Name a dynamically typed or functional programming language.
uncommon: OCaml | Haskell | MATLAB | Perl | Julia | Prolog | Frege | Smalltalk | Erlang | Scala | APL | AWK | Scheme | Logo | Clojure | Tcl | Elixir | Zsh | Common Lisp | Racket | Standard ML | Groovy | Octave | Agda
rare: Lean | Fish | Fennel | VBScript | ActionScript | Gleam | SNOBOL | AppleScript | S | Wolfram Language | Elm | Idris | CoffeeScript | Emacs Lisp | Mercury | Jython | Miranda | PureScript | Hy | Curry | ReScript | ClojureScript | JRuby | Batch

[programming-languages-3 #1] Name a programming language.
uncommon: Zig | OCaml | Ada | Haskell | Kotlin | MATLAB | Perl | Julia | B | Piet | Chef | Prolog | Frege | Smalltalk | Erlang | Scala | Objective-C | Malbolge | APL | Delphi | Dart | AWK | Scheme | D | Logo | Clojure | Whitespace | SAS | Tcl | Elixir | Mojo | Zsh | Common Lisp | ALGOL | Carbon | Datalog | Nim | PL/I | Racket | Q | J | Standard ML | BCPL | Groovy | Octave | V | Visual Basic
rare: Lean | Fish | Q# | Fennel | Agda | VBScript | ActionScript | Gleam | SNOBOL | AppleScript | LOLCODE | Eiffel | Simula | S | Shakespeare | Wolfram Language | Elm | INTERCAL | Idris | Stata | Haxe | CoffeeScript | K | Crystal | Befunge | Solidity | Emacs Lisp | E | Mercury | Jython | Miranda | PureScript | Hy | Curry | Turing | Ceylon | ReScript | ClojureScript | JRuby | Batch | Godel | Ook!

[programming-languages-3 #2] Name a programming language that isn't dynamically typed.
uncommon: Ada | Haskell | Kotlin | B | Piet | Chef | Frege | Scala | Objective-C | Malbolge | Delphi | Dart | D | Whitespace | SAS | Mojo | ALGOL | Carbon | Datalog | Nim | PL/I | Q | J | Standard ML | BCPL | V | Agda | Gleam | LOLCODE | Visual Basic
rare: Lean | Q# | Eiffel | Simula | Shakespeare | Wolfram Language | Elm | INTERCAL | Idris | Stata | Haxe | K | Crystal | Befunge | Solidity | E | Mercury | Miranda | PureScript | Curry | Turing | Ceylon | ReScript | Godel | Ook!

[programming-languages-3 #3] Name a functional programming language, or one created before 1970.
uncommon: Frege | Erlang | Scala | APL | Scheme | Logo | Clojure | Elixir | Common Lisp | ALGOL | PL/I | Racket | Standard ML | BCPL | Agda | Gleam
rare: Lean | Fennel | SNOBOL | Simula | Wolfram Language | Elm | Idris | Emacs Lisp | Mercury | Miranda | PureScript | Hy | Curry | ReScript | ClojureScript

[programming-languages-3 #4] Name a programming language created before 2000.
uncommon: Ada | Haskell | MATLAB | Perl | B | Prolog | Smalltalk | Erlang | Objective-C | Malbolge | APL | Delphi | AWK | Scheme | Logo | SAS | Tcl | Zsh | Common Lisp | ALGOL | Datalog | PL/I | Racket | Q | J | Standard ML | BCPL | Octave | Visual Basic
rare: Agda | VBScript | ActionScript | SNOBOL | AppleScript | Eiffel | Simula | S | Wolfram Language | INTERCAL | Stata | K | Befunge | Emacs Lisp | E | Mercury | Jython | Miranda | Curry | Turing | Batch | Godel

[programming-languages-3 #5] Name a programming language created in 2000 or later.
uncommon: PowerShell | Zig | Kotlin | Julia | Piet | Chef | Frege | Scala | Dart | D | Clojure | Whitespace | Elixir | Mojo | Carbon | Nim | Groovy | V
rare: Lean | Fish | Q# | Fennel | Gleam | LOLCODE | Shakespeare | Elm | Idris | Haxe | CoffeeScript | Crystal | Solidity | PureScript | Hy | Ceylon | ReScript | ClojureScript | JRuby | Ook!
`;
export default tiers;
