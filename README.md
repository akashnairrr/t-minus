# T-Minus

A daily word game. Earth is about to explode: answer seven prompts to build a
rocket and escape. Built with Next.js (App Router), React, TypeScript and MUI.

## Run it

You need Node.js 20.9 or newer and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Production build (a static site in `out/`):

```bash
pnpm build
pnpm preview
```

## Deploying

Every push to `main` builds the static site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). The site is served from `/<repo-name>`, which the
workflow passes to the build as `NEXT_PUBLIC_BASE_PATH`.

## How the game works

- One puzzle a day for everyone, resetting at 00:00 UTC. Puzzle #1 is 10 Dec 2026
  (`lib/daily.ts`). One run per day.
- Seven parts, built least to most important: Navigation Computer, Life Support,
  Solar Power Array, Nose Cone & Heat Shield, Guidance Fins, Fuel Tank,
  Booster Engine. The UI doesn't flag any part as more important; players work it out.
- Each part has one prompt. All prompts share one category and get more specific.
- Press Next, wait 3 seconds, then you have 25 seconds. Rejected answers cost nothing
  but time; repeats are rejected. A close typo shows a "Did you mean …?" chip.
  When time runs out, the text in the box is checked one last time (exact match).
- Any missing part means you don't escape. The missing part decides how far the
  rocket gets (the earliest failure in flight wins):
  Launch pad → Ignition → Liftoff → Max-Q → Stage separation → Orbit → Deep space → Escaped.
- Score, streak (days in a row played), stats and today's run live in `localStorage`.
- **Endless mode (testing):** click the T-MINUS logo 5 times. Pick any puzzle, replay as often as you like, pass or miss the current part, or jump straight to any ending. Runs there are not saved and do not touch stats. Click the logo 5 times again to go back to the daily puzzle.

## Project layout

| Path                                                                                           | What it is                                                            |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `app/theme.ts`                                                                                 | MUI theme: pixel-art palette, fonts, bevelled buttons and panels      |
| `components/Game.tsx`                                                                          | The game state machine and page layout                                |
| `components/PhaseCards.tsx`, `TopBar.tsx`, `PartsTrack.tsx`, `EndlessPanel.tsx`, `Dialogs.tsx` | The UI pieces, built from MUI components                              |
| `components/RocketScene.tsx`, `lib/scene/`                                                     | Canvas pixel art: rocket sprite, scene, launch and failure animations |
| `lib/parts.ts`                                                                                 | Part definitions, failure stages and the outcome rule                 |
| `lib/audio.ts`                                                                                 | Synthesised sound effects and music (Web Audio, no files)             |
| `lib/storage.ts`                                                                               | localStorage: today's run, stats, settings                            |
| `lib/share.ts`                                                                                 | Share text                                                            |
| `lib/puzzles.ts`                                                                               | Picks today's puzzle from the player's clock (UTC)                    |
| `lib/validation/`                                                                              | Answer checking (normalising, typo distance, the validator interface) |
| `data/puzzles/`                                                                                | Puzzle content                                                        |

## Adding a puzzle

Copy `data/puzzles/animals.ts`. Each line of `data` is
`tags: Display Name | alias | alias`, and each prompt accepts every entry with its
tag (`*` accepts everything). Add the puzzle to the list in `data/puzzles/index.ts`.
Days cycle through that list in order.

## Moving to AI answer checking

All answer checks go through `getValidator()` in `lib/validation/index.ts`, which
returns an `AnswerValidator`. Because GitHub Pages only serves static files, the
list validator runs in the browser, so the answer lists ship with the site.

AI checking needs a backend that holds the model key (for example a small
serverless function). Write a validator that implements the same interface and
calls it (check the list first, ask the model only about answers the list doesn't
know, cache verdicts), then return it from `getValidator()` when
`NEXT_PUBLIC_ANSWER_VALIDATOR=ai`. The game doesn't need to change. That move is
also the point to take the answer lists off the client.
