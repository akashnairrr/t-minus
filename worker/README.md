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

## Local testing

Create `worker/.dev.vars` (git-ignored) with `ANTHROPIC_API_KEY=...`, run
`pnpm worker:dev`, and build or run the game with
`NEXT_PUBLIC_JUDGE_URL=http://localhost:8787`. `http://localhost:3000` is in
`ALLOWED_ORIGINS` for `pnpm dev`.
