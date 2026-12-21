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
- Seven parts, built in this order: Booster Engine, Fuel Tank, Life Support,
  Solar Power Array, Nose Cone & Heat Shield, Navigation Computer, Guidance Fins.
  The UI doesn't flag any part as more important; players work it out.
- Each part has one prompt, and all prompts share one category. The first five prompts
  are broad (30+ answers) and scored; the last two (Nav, Fins) have complete lists of 40
  answers or fewer (long seed lists and the judge on theme days) and are pass or fail.
- Press Next, wait 3 seconds, then you have 25 seconds. Rejected answers cost nothing
  but time; repeats are rejected. A close typo shows a "Did you mean …?" chip.
  When time runs out, the text in the box is checked one last time (exact match).
- **Scoring (`lib/scoring.ts`, never shown to players):** each answer to a scored prompt
  has a tier for that prompt: obvious 5, uncommon 20, rare 50 points. A part scores its
  weight (Booster 20, Fuel 20, Life Support 15, Power 15, Nose 15) times its tier's points;
  a missing part scores 0. Players see each part as **Duct-taped**, **Flight-ready** or **Starship-grade** (better parts look better on the rocket and get a bigger fanfare).
- **Endings:** a missing part decides the ending (the first missing part in build order).
  With every part attached you always escape; the score only picks how. Under 800 points
  is a rough escape decided by the first Duct-taped part (always the Booster or the Fuel); 800
  to 1,699, or a Duct-taped Booster or Fuel, is a bumpy escape decided by the first Duct-taped part;
  1,700+ with a Flight-ready or better Booster and Fuel is a clean escape; all five Starship-grade
  reaches a new Earth-like planet.
- Score, streak (days in a row played), stats and today's run live in `localStorage`.
- **Keyboard play:** everything works without a mouse. Each card's main button (Start, Next, Launch,
  See results) takes focus as it appears, so Enter carries you through a run; dialogs trap focus and hand it
  back when they close. Shortcuts (`lib/shortcuts.ts`, listed in How to play and the FAQ): `?`/`H` how to
  play, `L` flight log, `S` sound effects, `M` music. They are off during a prompt's countdown
  and answer time, so typing ahead never triggers them.
- **Endless mode (testing):** click the T-MINUS logo 5 times. Pick any puzzle, replay as often as you like, pass or miss the current part, or jump straight to any ending. Runs there are not saved and do not touch stats. Click the logo 5 times again to go back to the daily puzzle.

## Info pages and launch checklist

`app/faq`, `app/privacy`, `app/terms`, `app/credits` and `app/not-found.tsx` (exported as `404.html`) are
static pages linked from the footer. Before launch, fill in `OWNER_NAME` and `CONTACT_EMAIL` in `lib/site.ts`.

Link previews use `public/og.png` (1200×630), with absolute URLs built from `NEXT_PUBLIC_BASE_PATH`
(`siteUrl()` in `lib/site.ts`; set `NEXT_PUBLIC_SITE_URL` for a custom domain). Redraw it with `pnpm og`.

## Project layout

| Path                                                                                           | What it is                                                            |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `app/theme.ts`                                                                                 | MUI theme: pixel-art palette, fonts, bevelled buttons and panels      |
| `components/Game.tsx`                                                                          | The game state machine and page layout                                |
| `components/PhaseCards.tsx`, `TopBar.tsx`, `PartsTrack.tsx`, `EndlessPanel.tsx`, `Dialogs.tsx` | The UI pieces, built from MUI components                              |
| `components/RocketScene.tsx`, `lib/scene/`                                                     | Canvas pixel art: rocket sprite, scene, launch and failure animations |
| `lib/parts.ts`, `lib/scoring.ts`                                                               | Parts and weights; tiers, flight score and endings                    |
| `lib/audio.ts`                                                                                 | Synthesised sound effects and music (Web Audio, no files)             |
| `lib/storage.ts`                                                                               | localStorage: today's run, stats, settings                            |
| `lib/share.ts`                                                                                 | Share text                                                            |
| `lib/shortcuts.ts`, `lib/site.ts`                                                              | Keyboard shortcuts; site details (owner, contact, URLs) for the pages |
| `lib/puzzles.ts`                                                                               | Picks today's puzzle from the player's clock (UTC)                    |
| `lib/validation/`                                                                              | Answer checking (normalising, typo distance, the validator interface) |
| `data/puzzles/`, `data/tiers/`                                                                 | Puzzle content; answer tiers for the scored prompts                   |
| `data/trial-days.ts`                                                                           | The days theme days are played on                                     |
| `data/seeds/`, `data/prewarm/`                                                                 | Theme days' seed lists; likely and held-out answers for prewarm       |

## Adding a puzzle

Copy `data/puzzles/animals.ts`. Each line of `data` is
`tags: Display Name | alias | alias`, and each prompt accepts every entry with its
tag (`*` accepts everything; `-a` excludes a tag, `a,b` is either, `^x` means the name
starts with x). The first five prompts need 30+ answers; the last two, 40 or fewer, and
their list must hold every answer an everyday player could give (they never reach the judge).
`pnpm tsx scripts/sel.ts <category> "<selector>"` counts what a selector picks.

Prompts follow the fairness rules, which `pnpm lint:prompts` checks (also in CI):

- A prompt that names countries names at least three, from at least two continents
  ("Name a cheese from France, Italy or Mexico"). Widening clauses ("isn't American") are fine.
- Plain words: no genus, family, era or other terms only experts know.
- No letter rules ("starts with S or T") on Nav and Fins.

Categories tied to one country (`ENDLESS_ONLY` in `data/puzzles/index.ts`: India, US states) are
playable in endless mode but never scheduled. `pnpm schedule` appends new daily sets;
`pnpm schedule --from N` rebuilds days N and later and refuses any day up to tomorrow.

Each scored prompt also needs tiers in `data/tiers/<category>.ts`: one block per prompt
listing its uncommon and rare answers (everything else is obvious). To draft them, run
`pnpm tsx scripts/export-entities.ts entities.json`, then
`node fetch-pageviews.mjs entities.json pageviews.json` (in project files,
`t-minus-tiering/`) and `pnpm tiers pageviews.json`. Existing blocks are kept.

## Theme days (open prompts)

A theme day (`defineDay` in `data/puzzles/build.ts`, days in `data/puzzles/themes.ts`) mixes
four open prompts and one list prompt among the scored five, with open two-way prompts for Nav
and Fins. Open prompts ask for a quality, not a category: trait ("an animal with spots or
stripes"), connection ("something that can retract", from any area) and two-way (two everyday
conditions). Each has judge notes (what counts) and a seed list of 150-400 answers in
`data/seeds/<day>.ts`; Nav and Fins get the day's largest lists. The list validator checks seeds
first (typos, repeats); the judge decides the rest and, on open prompts only, accepts creative
but defensible answers and regional names.

Eight theme days are on trial, two a week from day 20 (29 Dec 2026) to day 45 (23 Jan 2027).
`data/trial-days.ts` fixes their days; `pnpm schedule --from N` puts them there and moves the
other sets back, keeping their order. `pnpm judge:stats` shows how each day went (see
`worker/README.md`).

To make a day: write its prompts and notes in `themes.ts`, then, with `ANTHROPIC_API_KEY` set
in the environment (never in the repo):

1. `pnpm seeds:draft <day>` drafts seed lists for open prompts that have none. Prune by hand.
2. `pnpm seeds:tiers <day>` estimates tiers for the scored open prompts (player counts replace
   these later).
3. `pnpm prewarm <day> --draft` drafts likely player answers into `data/prewarm/<day>.txt`,
   sends them and the day's other answers to the judge, folds accepted ones into the seeds and
   writes every verdict to `prewarm-<day>.kv.json`. Upload it with the `wrangler kv bulk put`
   command it prints (after `pnpm wrangler login`). `--dry-run` asks no model and shows how many
   answers would be sent; `--held-out <file>` reports what share of held-back answers prewarm
   catches. Expect about 5,000-8,000 judge calls a day, or 300-1,000 with `--likely-only`, which
   skips the day's other answers and catches nearly as much. Each verdict is a KV write, and
   Cloudflare's free plan allows 1,000 a day, so a full prewarm needs the paid plan.
   A rerun reuses the verdicts in the KV file instead of asking again.
4. Prune the added seeds by hand, commit them and redeploy the Worker, which bundles its own copy.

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
