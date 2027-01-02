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

Try changes on the `dev` branch first: open pull requests against `dev`, check them on the test copy,
then merge `dev` into `main` to release. The test copy has its own judge Worker (see "Test judge" in
`worker/README.md`), so testing never touches live data.

## Deploying

Every push to `main` builds the static site and publishes it to GitHub Pages (moving to Cloudflare: [site/README.md](site/README.md))
(`.github/workflows/deploy.yml`). The site is at https://t-minus.site (the custom domain is
set in the repo's Pages settings). The judge only takes requests from the addresses in
`ALLOWED_ORIGINS` (`worker/wrangler.toml`), so change it too if the site moves.

## Meltdown

`/meltdown/` is a private-room game for 2 to 6 players: a leaking power cell goes round the circle, each holder answers
the round's prompt before the clock runs out (10 s, one less each round, never under 4), and the last player standing
wins. The rooms run in the judge Worker, so Meltdown needs `JUDGE_URL` set and the Worker deployed (see
[worker/README.md](worker/README.md#meltdown)).

## How the game works

- One puzzle a day for everyone, resetting at 00:00 IST (18:30 UTC). The game launched on 1 Jan 2027,
  which is puzzle #1 (`lib/daily.ts`); an early visitor plays #1 too, and waits for #2 on 2 Jan. One run per day.
  Every daily puzzle is a theme day. A finished puzzle opens on the last moment of its ending, and **Watch again** replays the launch.
- Seven parts, built in this order: Booster Engine, Fuel Tank, Life Support,
  Solar Power Array, Nose Cone & Heat Shield, Navigation Computer, Guidance Fins.
  The UI doesn't flag any part as more important; players work it out.
- Each part has one open prompt, and all seven share one theme. Most prompts rule something
  out ("Name something with wheels that isn't a vehicle"), and every prompt is scored.
- Press Next, wait 3 seconds, then you have 25 seconds. Rejected answers cost nothing
  but time; repeats are rejected. A close typo shows a "Did you mean …?" chip.
  When time runs out, the text in the box is checked one last time (exact match).
- **Scoring (`lib/scoring.ts`, never shown to players):** each answer has a tier for its
  prompt: obvious 5, uncommon 20, rare 50 points. A part scores its weight (Booster 20,
  Fuel 20, Life Support 15, Power 15, Nose 15, Nav 10, Fins 10) times its tier's points;
  a missing part scores 0. Players see each part as **Duct-taped**, **Flight-ready** or **Starship-grade** (better parts look better on the rocket and get a bigger fanfare).
- **Endings:** a missing part decides the ending (the first missing part in build order).
  With every part attached you always escape; the score only picks how. Under 1,000 points
  is a rough escape decided by the first Duct-taped part (always the Booster or the Fuel); 1,000
  to 2,099, or a Duct-taped Booster or Fuel, is a bumpy escape decided by the first Duct-taped part;
  2,100+ (every part Flight-ready makes exactly that) with a Flight-ready or better Booster and Fuel
  is a clean escape; all seven Starship-grade reaches a new Earth-like planet.
- Score, streak (days in a row played), stats and today's run live in `localStorage`.
- **Keyboard play:** everything works without a mouse. Each card's main button (Start, Next, Launch,
  See results) takes focus as it appears, so Enter carries you through a run (the focus outline shows once
  you press Tab or an arrow key, `lib/focusRing.ts`); dialogs trap focus and hand it
  back when they close. Shortcuts (`lib/shortcuts.ts`, listed in How to play and the FAQ): `?`/`H` how to
  play, `L` flight log, `S` sound effects, `M` music (the volume slider is behind the speaker button). They are off during a prompt's countdown
  and answer time, so typing ahead never triggers them.
- **Scrollbars and colours:** on computers a slim scrollbar shows only while something scrolls and takes no room
  (`lib/scrollbar.ts`). The colours ignore the device's light or dark mode (`colorScheme` in `app/theme.ts`).
- **Endless mode (testing):** only under `pnpm dev`, not on the live site: click the T-MINUS logo 5 times. Pick any theme day, replay as often as you like, pass or miss the current part, or jump straight to any ending. Runs there are not saved and do not touch stats. Click the logo 5 times again to go back to the daily puzzle.

## Info pages and launch checklist

`app/faq`, `app/privacy`, `app/terms`, `app/credits` and `app/not-found.tsx` (exported as `404.html`) are
static pages linked from the footer. Before launch, fill in `OWNER_NAME` and `CONTACT_EMAIL` in `lib/site.ts`.

Link previews use `public/og.png` (1200×630), with absolute URLs built by
`siteUrl()` in `lib/site.ts` (set `NEXT_PUBLIC_SITE_URL` to use another address). Redraw it with `pnpm og`.

## The rocket

The rocket is a low-poly 3D model with seven parts, each in three grades (Duct-taped, Flight-ready,
Starship-grade). `art/rocket/rocket.py` builds it with Blender as a Python module, and the game stacks
pre-rendered layers of it, so nothing 3D runs in the browser. After changing the model:

```sh
pip install bpy pillow numpy   # Python 3.13
python art/rocket/render_layers.py /tmp/layers
python art/rocket/pack.py /tmp/layers   # writes lib/scene/rocket.webp and lib/scene/rocketAtlas.ts
```

The scenery, smoke and planets are softly shaded renders lit from the same side as the rocket; the part icons are low-poly like it:

```sh
python art/rocket/backdrop.py /tmp/backdrop
python art/rocket/pack_backdrop.py /tmp/backdrop   # writes lib/scene/backdrop.webp, lib/scene/backdropAtlas.ts and components/part-icons.webp
```

The explosions are a 3D gas simulation played back frame by frame, and the Earth breaks into plates cut from one globe
(`lib/scene/blast.ts`). The two sheets (about 1.3 MB together) load last, because they only show at the end. After changing them:

```sh
pip install bpy pillow numpy scipy numba
python art/fire/fire.py /tmp/fire/air.npz 160 54 1 air         # hangs in the air; takes a few minutes, and another seed than 1 gives another explosion
python art/fire/fire.py /tmp/fire/ground.npz 160 54 2 ground   # climbs from the ground
python art/fire/render.py /tmp/fire/air.npz /tmp/fire/air/ 320
python art/fire/render.py /tmp/fire/ground.npz /tmp/fire/ground/ 320
python art/fire/earth.py /tmp/fire/earth
python art/fire/pack.py /tmp/fire   # writes lib/scene/fire.webp, lib/scene/earth.webp and lib/scene/blastAtlas.ts
```

Meltdown's Stowaways, power cell, blast and hearts are drawn with three.js in the
rocket's light and colour steps, all in a headless browser: see [art/party/README.md](art/party/README.md).

Each ending is scripted in `lib/scene/scene.ts`; how the ship moves in it is in `lib/scene/flight.ts`. How a part lands, by grade, is in
`lib/scene/landing.ts`. Players who ask their device for less motion get no screen shake, flashes, meteors or streaking stars.

## The site icon

The icon is a rocket launching out of a burning disc. `art/icon/make_icons.py` draws every size: `app/icon*.png` for browser tabs
(a simpler rocket at 16 and 32 px), `app/apple-icon.png` for iPhones, `public/icons/` for Android, and
`art/icon/logo-round.png`, a logo for round profile pictures. After changing it:

```sh
pip install pillow numpy
python art/icon/make_icons.py
```

`public/manifest.webmanifest` gives phones the name, colours and icons when someone saves the game to their home screen. Its
paths are relative, so they work under any base path. It opens without browser buttons, so every page needs its own link back
to the game. There is no service worker, so the game still needs a connection.

## Project layout

| Path                                                                                           | What it is                                                                 |
| ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `app/theme.ts`                                                                                 | MUI theme: the font, buttons and cards                                     |
| `app/colors.ts`                                                                                | The Last light palette and the grade colours                               |
| `components/Game.tsx`                                                                          | The game state machine and page layout                                     |
| `components/PhaseCards.tsx`, `TopBar.tsx`, `PartsTrack.tsx`, `EndlessPanel.tsx`, `Dialogs.tsx` | The UI pieces, built from MUI components                                   |
| `components/RocketScene.tsx`, `lib/scene/`                                                     | The canvas scene: rocket, burning sky, launch and failure animations       |
| `art/rocket/`                                                                                  | The Blender models (rocket, scenery, icons) and the scripts that pack them |
| `art/fire/`                                                                                    | The simulated fire and the breaking Earth                                  |
| `art/icon/`                                                                                    | The site icon and the script that draws every size                         |
| `lib/parts.ts`, `lib/scoring.ts`                                                               | Parts and weights; tiers, flight score and endings                         |
| `lib/audio.ts`                                                                                 | Synthesised sound effects and music (Web Audio, no files)                  |
| `lib/storage.ts`                                                                               | localStorage: today's run, stats, settings                                 |
| `lib/share.ts`                                                                                 | Share text                                                                 |
| `lib/shortcuts.ts`, `lib/site.ts`                                                              | Keyboard shortcuts; site details (owner, contact, URLs) for the pages      |
| `lib/puzzles.ts`                                                                               | Picks today's puzzle from the player's clock (IST)                         |
| `lib/validation/`                                                                              | Answer checking (normalising, typo distance, the validator interface)      |
| `data/days/`, `data/seeds/`                                                                    | Theme days: prompts and judge notes; their tiered seed answers             |
| `data/schedule.ts`                                                                             | Which theme day each puzzle number plays                                   |
| `data/puzzles/`, `data/tiers/`                                                                 | The old list categories, kept as answer pools for seeds                    |

## Theme days

Since the 24 Dec 2026 restart every puzzle is a theme day (`defineDay` in `data/puzzles/build.ts`):
seven open prompts on one theme. Every prompt names a kind of thing ("Name a kitchen appliance with
a door"). Two or three of the first five rule out one thing ("Name a dessert that isn't cake");
Nav and Fins have one plain condition and rule nothing out. The judge holds what a prompt rules out
but otherwise leans towards yes: players are anywhere in the world, so local names, spellings and customs count.
Each prompt has judge notes (what counts, and what it rules out) and a tiered seed list in
`data/seeds/<day>.ts`, mostly the answers players give first. Answers on the seed list are
accepted at once with their tier; any other answer goes to the judge live, which returns its tier
too. There is no prewarm: the judge caches each verdict for 180 days. If the judge is down or takes
more than 6 seconds, only seed answers count, so the seed lists still matter.

To add a day:

1. Write `data/days/<day>.ts` (copy one) and add it to `data/puzzles/themes.ts`.
2. With `ANTHROPIC_API_KEY` set in the environment (never in the repo), `pnpm seeds:draft <day>`
   drafts 30-60 seed answers per prompt into `data/seeds/<day>.ts`. Prune by hand.
3. `pnpm seeds:tiers <day>` estimates tiers (aiming for about 55% obvious, 35% uncommon, 10% rare).
4. `pnpm tsx scripts/check-days.ts` builds every day and shows its tier counts; `pnpm check` runs
   the tests and the prompt lint.
5. `pnpm schedule` appends new days to `data/schedule.ts`; `pnpm schedule --from N` rebuilds days
   N and later and refuses any day up to tomorrow. Redeploy the Worker, which bundles its own copy
   of the prompts.

Prompts follow the fairness rules, which `pnpm lint:prompts` checks (also in CI):

- A prompt that names countries names at least three, from at least two continents
  ("Name a cheese from France, Italy or Mexico"). Widening clauses ("isn't American") are fine.
- Plain words: no genus, family, era or other terms only experts know.
- No letter rules ("starts with S or T") on Nav and Fins.
- Literal wording: "isn't X" turns down X and every kind of X, and the judge accepts figurative
  answers only when a prompt asks for them.

A seed line can also draw from the old list categories (`< animals selector`, see `defineDay`),
whose tags and tiers still live in `data/puzzles/` and `data/tiers/`.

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
