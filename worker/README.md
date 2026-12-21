# Answer judge (Cloudflare Worker)

The game checks answers against each puzzle's hand-made list first. When the
list doesn't accept an answer, the game asks this Worker, which asks Claude
Haiku 5.5 whether the answer fits the prompt. The Worker holds the Anthropic
API key, so the key never reaches the browser.

- Players send a set id, a prompt number and their answer. The Worker looks the
  prompt up itself, so it can't be used to ask Claude anything else.
- Every played prompt is an open prompt (theme days): the request carries the prompt's
  judge notes and tiered examples, and the judge reads the prompt the way a fair player
  would, still turning down what it rules out ("isn't X" means no kind of X), and returns a tier. The strict list rules stay for old
  list prompts, which are no longer played.
- Verdicts are cached in Workers KV per prompt and answer for 180 days.
  There is no prewarm: the first player to type an answer fills the cache.
- Limits: 20 model checks a minute per player (by IP), 300 a minute in total.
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
   "Deploy to GitHub Pages" workflow. Delete the secret to turn AI checking
   off.

After changing `worker/src/` or the puzzle data the Worker reads, redeploy with
`pnpm worker:deploy`: the Worker bundles its own copy of the puzzles.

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

The feedback page (`/feedback/`) sends each message to the Worker, which puts it in a Google Form. The form
keeps every answer in a Google Sheet, so you read feedback there, and Google can email you about new ones.
Set it up once:

1. At [forms.google.com](https://forms.google.com) make a blank form with four questions, all "Short answer"
   except Message, which is "Paragraph": **Kind**, **Message**, **Contact**, **Puzzle**. Leave them all
   not required.
2. In the form's Settings, under Responses, set "Collect email addresses" to "Do not collect" and turn off
   "Limit to 1 response". Publish the form so that anyone with the link can answer.
3. On the Responses tab, choose "Link to Sheets". That's the sheet to look at. For emails, choose "Get email
   notifications for new responses" in the same tab's menu.
4. In the form's ⋮ menu choose "Pre-fill form" (once called "Get pre-filled link"). Answer the four questions with the words `kind`, `message`,
   `contact` and `puzzle`, then "Get link" and copy it. The words tell the Worker which question is which.
5. `pnpm wrangler secret put FEEDBACK_FORM -c worker/wrangler.toml` and paste the link.
6. `pnpm worker:deploy`, then send yourself a message from the feedback page. If it fails, run
   `pnpm wrangler tail -c worker/wrangler.toml` and send it again: the Worker says why.

To answer someone who left an email address, open `art/email/reply.html` in Chrome or Edge. It fills in a reply email
in the game's look and copies it for pasting into Gmail. Its header pictures are served from `public/email/` and drawn
by `art/email/headers.mjs`.

Until that's done, the page says the message didn't get through and offers email instead. Limit: 3 messages a
minute per player. The Worker doesn't pass on or store the player's IP address.

## Local testing

Create `worker/.dev.vars` (git-ignored) with `ANTHROPIC_API_KEY=...`, run
`pnpm worker:dev`, and build or run the game with
`NEXT_PUBLIC_JUDGE_URL=http://localhost:8787`. `http://localhost:3000` is in
`ALLOWED_ORIGINS` for `pnpm dev`.
