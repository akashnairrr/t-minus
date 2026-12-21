# Answer judge (Cloudflare Worker)

The game checks answers against each puzzle's hand-made list first. When the
list doesn't accept an answer, the game asks this Worker, which asks Claude
Haiku 5.5 whether the answer fits the prompt. The Worker holds the Anthropic
API key, so the key never reaches the browser.

- Players send a set id, a prompt number and their answer. The Worker looks the
  prompt up itself, so it can't be used to ask Claude anything else.
- List prompts get the strict rules. Open prompts (theme days) send the prompt's
  judge notes too, and the judge may accept creative but defensible answers and
  regional names. Open Nav and Fins prompts are judged; list ones never are.
- Verdicts are cached in Workers KV per prompt and answer for 180 days.
  `pnpm prewarm` can fill the cache ahead of a theme day (see the main README).
- Limits: 20 model checks a minute per player (by IP), 300 a minute in total.
  Cached answers don't count.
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

## Local testing

Create `worker/.dev.vars` (git-ignored) with `ANTHROPIC_API_KEY=...`, run
`pnpm worker:dev`, and build or run the game with
`NEXT_PUBLIC_JUDGE_URL=http://localhost:8787`. `http://localhost:3000` is in
`ALLOWED_ORIGINS` for `pnpm dev`.
