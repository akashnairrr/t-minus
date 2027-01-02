# Answer judge (Cloudflare Worker)

The game checks answers against each puzzle's hand-made list first. When the
list doesn't accept an answer, the game asks this Worker, which asks Claude
Haiku 5.5 whether the answer fits the prompt. The Worker holds the Anthropic
API key, so the key never reaches the browser.

- Players send a set id, a prompt number and their answer. The Worker looks the
  prompt up itself, so it can't be used to ask Claude anything else.
- Every played prompt is an open prompt (theme days): the request carries the prompt's
  judge notes and tiered examples, and the judge leans towards yes, counting local names,
  spellings and customs from anywhere, while still turning down what the prompt rules out ("isn't X" means no kind of X), and returns a tier. The strict list rules stay for old
  list prompts, which are no longer played.
- Verdicts are cached in Workers KV per prompt and answer for 180 days.
  There is no prewarm: the first player to type an answer fills the cache.
- Limits: 20 model checks a minute per player (by connection), 100 a minute in total.
  Cached answers don't count.
- It counts judge calls, cache hits and how prompts ended (see Counts below).
- If the Worker is slow (over 6 s), down or rate-limited, the game falls back to
  the hand-made list on its own, so it never breaks.

## One-time setup

You need an Anthropic Console account with an API key (a Claude Pro plan does
not include API usage) and a free Cloudflare account.

1. **API key.** In the Anthropic Console (platform.claude.com), add a payment
   method, set a monthly spend limit (for example $5), and create an API key.
2. **Log in to Cloudflare:** `pnpm wrangler login`
3. **Create the cache:** `pnpm wrangler kv namespace create VERDICTS`, then
   paste the id it prints into `worker/wrangler.toml` (replace
   `REPLACE_WITH_KV_NAMESPACE_ID`).
4. **Add the key as a secret:**
   `pnpm wrangler secret put ANTHROPIC_API_KEY -c worker/wrangler.toml`
5. **Deploy:** `pnpm worker:deploy`. It prints the Worker's address, like
   `https://t-minus-judge.<your-subdomain>.workers.dev`.
6. **Point the game at it:** on GitHub, Settings → Secrets and variables →
   Actions → Secrets, add `JUDGE_URL` with that address, then re-run the
   "Deploy" workflow. Delete the secret to turn AI checking
   off.

After changing `worker/src/` or the puzzle data the Worker reads, redeploy with
`pnpm worker:deploy`: the Worker bundles its own copy of the puzzles.
Once Cloudflare hosting is set up ([site/README.md](../site/README.md)), every push to `main` does this itself,
just before it publishes the site.

## Counts

The Worker adds to daily counts in Workers Analytics Engine (dataset `t_minus_judge`,
created by itself on the first write; the free plan allows 100,000 points a day and
keeps them for three months). Each point is a set id, a prompt number and one event,
never an answer, an IP address or anything else about a player:

- `judge-call`, `judge-slow` (the verdict took over 6 s, so the game had stopped
  waiting), `judge-failed`, `judge-limited` and `cache-hit`, counted on `/check`;
- `listed`, `judged` and `timeout`: how each prompt of a daily run ended. Only the
  browser knows this, so the game sends it to `/count`. Endless mode isn't counted.

To read them, create an API token in the Cloudflare dashboard (My Profile, API Tokens,
Create Custom Token) with only the Account, Account Analytics, Read permission. Then set
`CLOUDFLARE_ACCOUNT_ID` (shown by `pnpm wrangler whoami`) and
`CLOUDFLARE_ANALYTICS_TOKEN` in the environment and run `pnpm judge:stats` (or
`pnpm judge:stats 7` for the last 7 days). It prints one line per daily puzzle, with the
share of prompts that timed out and the share of answers the list caught.

## Feedback

The feedback page (`/feedback/`) sends each message to the Worker, which passes it to a small script inside a Google
Sheet of yours (`worker/feedback-sheet.gs`). The script adds a row and answers "saved", and only then does the page say
"Message received". The Puzzle column says "#12" for the daily puzzle of that day, or "Meltdown". Set it up once:

1. Open the Google Sheet you want feedback in, and choose Extensions, Apps Script.
2. Delete what's in the editor, paste all of `worker/feedback-sheet.gs`, and save.
3. Choose Deploy, New deployment. Click the gear beside "Select type" and pick Web app. Set "Execute as" to
   yourself and "Who has access" to Anyone, then Deploy.
4. Allow it to use your spreadsheets. Google warns that it hasn't verified the app, because the app is your own script.
5. Copy the Web app URL, which ends in `/exec`. Opened in a private window, it should say that
   the script is running.
6. `pnpm wrangler secret put FEEDBACK_SCRIPT -c worker/wrangler.toml` and paste it. Treat it like a password: anyone who
   has it can add rows to the sheet.
7. `pnpm worker:deploy`, then send yourself a message from the feedback page. If it fails, run
   `pnpm wrangler tail -c worker/wrangler.toml` and send it again: the Worker says why.

After changing the script, choose Deploy, Manage deployments, edit, New version, so the address stays the same.

(An earlier version filled in a Google Form. Google turns servers away from forms as automated traffic.)

To answer someone who left an email address, open `art/email/reply.html` in Chrome or Edge. It fills in a reply email
in the game's look and copies it for pasting into Gmail. Its header pictures are served from `public/email/` and drawn
by `art/email/headers.mjs`.

Until that's done, the page says the message didn't get through and offers email instead. Limit: 3 messages a
minute per player and 10 a minute in total. The Worker doesn't pass on or store the player's IP address.

## Meltdown

The Meltdown rooms (`/meltdown/` on the site; the code calls it `party`) run in this same Worker. Each room is a
Durable Object (`src/room.ts`) that keeps the clock, the lives and the answer
checks; the rules are in `lib/party/rules.ts` and the prompts in
`data/party/prompts.ts`. Rooms sleep between messages and the turn clock is an
alarm, and the free plan covers them (they use SQLite-backed storage).

- `pnpm worker:deploy` creates the Durable Object and the new rate limits.
- Give Meltdown an API key of its own, from a separate Anthropic workspace
  with its own monthly limit, so a busy evening can't switch off the daily judge:
  `pnpm wrangler secret put PARTY_ANTHROPIC_API_KEY -c worker/wrangler.toml`.
  Without it, party checks use `ANTHROPIC_API_KEY`.
- Limits: 20 model checks a minute per player, 40 per room, 200 for all rooms;
  5 new rooms and 30 connections a minute from one IP address. Cached verdicts
  don't count.
- An empty room is deleted after 10 minutes.

## Local testing

Create `worker/.dev.vars` (git-ignored) with `ANTHROPIC_API_KEY=...` and
`ALLOWED_ORIGINS=http://localhost:3000` (the live Worker only takes the real site),
run `pnpm worker:dev`, and build or run the game with
`NEXT_PUBLIC_JUDGE_URL=http://localhost:8787`.

## Test judge (`dev` branch)

`[env.dev]` in `wrangler.toml` is a second Worker, `t-minus-judge-dev`, for trying changes before they
reach players. It has its own verdict cache, limits, counts and secrets, and takes requests only from the
test site (`t-minus-site-dev` on the same workers.dev subdomain). Set it up once, from the `dev` branch:

1. `pnpm worker:deploy:dev`. It creates the Worker and its cache, and prints its address. If Wrangler
   writes the cache's id into `wrangler.toml`, you can drop that edit (`git restore worker/wrangler.toml`):
   the Worker stays linked to its cache.
2. In the Anthropic Console, make a separate workspace with a small monthly limit (say $1) and create an
   API key in it, then run `pnpm wrangler secret put ANTHROPIC_API_KEY -c worker/wrangler.toml --env dev`.
3. Give the test site the address from step 1 as the `DEV_JUDGE_URL` repository secret.

After that, run `pnpm worker:deploy:dev` from `dev` whenever `worker/` or the prompts change there.
`FEEDBACK_SCRIPT` is left unset, so test feedback never reaches your sheet. The two Workers share the
Cloudflare free plan's daily allowance, which is per account.
