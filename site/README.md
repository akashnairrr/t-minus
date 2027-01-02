# Hosting the site on Cloudflare

The site is the static export in `out/`, served by Cloudflare Workers static assets (`site/wrangler.toml`).
`.github/workflows/deploy.yml` publishes `main` to the live site and `dev` to a test copy
(`t-minus-site-dev.<your-subdomain>.workers.dev`), each with its judge Worker just before it, so a page never goes
live without its rooms. GitHub Pages keeps publishing `main` until the domain has moved, so
the live site keeps working meanwhile. The address stays https://t-minus.site, so players keep their streaks.

Why Cloudflare: requests for static files are free and unlimited, the judge already runs there, and Web Analytics
(visits, pages, referrers, countries, devices; no cookies) is free. Vercel's free plan is for personal or
non-commercial use only, and Netlify's free plan has monthly credits that each production deploy spends.

Steps 1 to 6 don't touch the live site. Only step 7 does.

## Before the switch

1. **Merge the pull request.** GitHub Pages keeps publishing as before.
2. **Let GitHub publish to Cloudflare.** In the Cloudflare dashboard: **My Profile → API Tokens → Create Token**, with
   the **Edit Cloudflare Workers** template, limited to your account. On GitHub: repo **Settings → Secrets and
   variables → Actions**, add the token as the **secret** `CLOUDFLARE_API_TOKEN`, and your account ID
   (`pnpm wrangler whoami` shows it) as the **variable** `CLOUDFLARE_ACCOUNT_ID`.
3. **Turn on visit counts.** In Cloudflare open **Web Analytics → Add a site**, enter `t-minus.site`, choose
   **Enable with JS Snippet installation** if it's offered (the site adds the snippet itself), and copy only the `token`
   value. Add it on the same GitHub page as the **variable** `CF_BEACON_TOKEN`.
4. **Publish.** **Actions → Deploy → Run workflow** on `main`. This publishes the judge and the site, and starts
   counting visits on GitHub Pages too.
5. **Test the temporary address**, `t-minus-site.<your-subdomain>.workers.dev` (the same subdomain as your judge's
   address). Play an answer that isn't on a list, play a Meltdown match with a second phone and send a feedback message.
6. **Bring the domain to Cloudflare, still served by GitHub.**
   1. Choose **Onboard a domain**, enter `t-minus.site` and pick the Free plan. Compare the imported DNS records with
      GoDaddy's list and add any that are missing. Set the records that point at GitHub to **DNS only**.
   2. At GoDaddy, turn off DNSSEC if it's on, then change the nameservers to the two Cloudflare shows. Wait until
      Cloudflare says the domain is **Active**. Waiting costs nothing, as the site stays up.
   3. Turn on **SSL/TLS → Edge Certificates → Always Use HTTPS**.
   4. Turn off **Email Address Obfuscation** (**Security → Settings**). It rewrites the contact address in the pages
      and can break them.
   5. For `www`: replace its record with a proxied `A` record to `192.0.2.0`, then under **Rules → Redirect Rules** use
      the template that redirects from WWW to root.
   6. Take a screenshot of the `A`, `AAAA` and `CNAME` records for `t-minus.site` itself. It's your way back.

## The switch

7. In Cloudflare **DNS**, delete those records, then straight away open **Workers & Pages → t-minus-site → Settings →
   Domains & Routes → Add → Custom domain** and enter `t-minus.site`.
8. Open https://t-minus.site and repeat the checks from step 5. Check that **Web Analytics → Manage site** still says
   JS snippet installation, or visits are counted twice.

**Way back:** remove the custom domain from the Worker, then add the records from your screenshot again as **DNS only**.
GitHub Pages is still on and still publishing, so nothing else changes.

## Afterwards

- From step 4 on, a push to `main` deploys the judge as well, so `pnpm worker:deploy` is no longer needed. A deploy
  drops open Meltdown connections for a moment, and the page reconnects by itself.
- For the `dev` test copy, set up the test judge (`worker/README.md`, "Test judge") and merge `main` into `dev`.
- After a few days on Cloudflare, turn off GitHub Pages (repo **Settings → Pages**), and remove the `build` and `deploy`
  jobs from `deploy.yml` and the GitHub Pages wording in the privacy page and READMEs.
