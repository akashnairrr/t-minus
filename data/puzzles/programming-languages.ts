import { defineCategory } from "./build";
import tiers from "../tiers/programming-languages";

// Tags: st = statically typed, dt = dynamically typed, cmp = usually compiled to machine code,
// fn = functional, lp = Lisp dialect, jvm = runs on the Java Virtual Machine, js = compiles to
// JavaScript, ms = created at Microsoft, pn = named after a person, es = esoteric, lg = logic
// programming, sc = shell or scripting, sci = maths, science or statistics, one = one-letter name,
// old = created before 1970, n90 = created in the 1990s, n00 = created in 2000 or later
const data = `
st cmp one: C
st cmp: C++ | CPP | C plus plus
st ms n00: C# | C Sharp | CSharp
st jvm n90: Java
dt n90 sc: JavaScript | ECMAScript
dt n90 sc: Python
dt n90 sc: Ruby
dt n90 sc: PHP
dt sc: Perl
dt sc n90: Lua
dt sci n90 one: R
st cmp n00: Go | Golang
st cmp n00: Rust
st jvm n00 js: Kotlin
st n00 js: Dart
st cmp n00: Swift
st cmp: Objective-C
st ms js n00: TypeScript | TS
dt js n00: CoffeeScript
st fn js n00: Elm
st fn js n00: PureScript
st fn js n00: ReScript | ReasonML | Reason
dt fn lp js n00: ClojureScript
st fn jvm n00 js: Scala
dt fn lp jvm n00: Clojure
dt jvm n00: Groovy
st fn jvm n00: Frege
dt jvm n90: Jython
dt jvm n00: JRuby
st jvm n00: Ceylon
st fn n90 pn cmp: Haskell
st fn cmp n90: OCaml
st fn: Standard ML | SML
st fn ms n00: F# | F Sharp
dt fn pn: Erlang
dt fn n00: Elixir
dt fn lp old: Lisp
dt fn lp: Common Lisp
dt fn lp: Scheme
dt fn lp n90: Racket
dt fn lp: Emacs Lisp | Elisp
dt fn lp n00: Hy
dt fn lp n00: Fennel
st fn n00: Idris
st fn: Agda
st fn ms n00: Lean
st fn: Miranda
dt sci n00: Julia
dt sci: MATLAB
sci pn fn: Wolfram Language | Mathematica
sci dt: Octave
sci: SAS
sci: Stata
dt sci old: APL
st cmp sci old: Fortran | FORTRAN
old cmp st: COBOL
old st: ALGOL
old dt: BASIC
st ms n90: Visual Basic | VB | VB.NET
old st: PL/I | PL/1
old st: Simula
dt old: Logo
old: BCPL
old dt: SNOBOL
st cmp pn: Pascal
st cmp n90: Delphi | Object Pascal
st cmp pn: Ada
st cmp pn: Eiffel
lg dt: Prolog
lg: Datalog
lg st n90 cmp fn: Mercury
lg pn n90 fn: Curry
lg pn n90: Godel
dt: Smalltalk
dt sc: Tcl
dt sc: Bash | Bourne Again Shell
dt sc n90: Zsh | Z Shell
dt sc n00: Fish | fish shell
dt sc ms n00: PowerShell
dt sc: AWK
dt sc n90: AppleScript
dt sc ms n90: VBScript
dt sc: Batch | Batch File
st cmp n00: Zig
st cmp n00: Crystal
st cmp n00 js: Nim
st cmp n00 one: V | Vlang
st cmp n00: Carbon
st n00 cmp: Mojo
st fn n00 js: Gleam
st cmp one n00: D | Dlang
one n90: J
one n90: K
one: Q
one old: B
one sci dt: S
one n90: E
st ms n00: Q# | Q Sharp
: SQL
dt n90: ActionScript
n00 st: Solidity
old cmp: Assembly | Assembly Language | ASM
st cmp js n00: Haxe
n00 dt: Scratch
pn: Turing
es n90: Brainfuck
es n00: Whitespace
es n90: Malbolge
es: INTERCAL
es n90: Befunge
es n00: LOLCODE
es n00: Piet
es n00: Shakespeare
es n00: Chef
es n00: Ook! | Ook
`;

export const programmingLanguages = defineCategory({
  slug: "programming-languages",
  name: "Programming Languages",
  data,
  tiers,
  sets: [
    [
      ["*", "Name a programming language."],
      ["n90,n00", "Name a programming language created in 1990 or later."],
      ["-n00", "Name a programming language created before 2000."],
      ["fn,old", "Name a functional programming language, or one created before 1970."],
      ["-cmp", "Name a programming language that isn't usually compiled to machine code."],
      ["old", "Name a programming language created before 1970."],
      ["one", "Name a programming language with a one-letter name."],
    ],
    [
      ["*", "Name a programming language."],
      ["-old", "Name a programming language created in 1970 or later."],
      ["n00", "Name a programming language created in 2000 or later."],
      ["n90,n00", "Name a programming language created in 1990 or later."],
      ["n90,sci", "Name a programming language from the 1990s, or one used mainly for maths and science."],
      ["sc", "Name a shell or scripting language."],
      ["pn", "Name a programming language named after a person (like Pascal)."],
    ],
    [
      ["*", "Name a programming language."],
      ["-sc", "Name a programming language that isn't a shell or scripting language."],
      ["fn,old", "Name a functional programming language, or one created before 1970."],
      ["-n00", "Name a programming language created before 2000."],
      ["n00", "Name a programming language created in 2000 or later."],
      ["sci", "Name a language used mainly for maths, science or statistics (like R)."],
      ["ms", "Name a programming language created at Microsoft (like C#)."],
    ],
  ],
});
