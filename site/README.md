# Hosting the site on Cloudflare

The site is the static export in `out/`, served by Cloudflare Workers static assets (`site/wrangler.toml`).
`.github/workflows/deploy.yml` publishes `main` to the live site and `dev` to a test copy
(`t-minus-site-dev.<your-subdomain>.workers.dev`). GitHub Pages keeps publishing `main` until the domain has moved, so
the live site keeps working meanwhile. The address stays https://t-minus.site, so players keep their streaks and the
judge Worker needs no change.

Why Cloudflare: requests for static files are free and unlimited, the judge already runs there, and Web Analytics
(visits, pages, referrers, countries, devices; no cookies) is free. Vercel's free plan is for personal or
non-commercial use only, and Netlify's free plan has monthly credits that each production deploy spends.

## 1. Count visits (works on GitHub Pages too)

1. In the Cloudflare dashboard open **Web Analytics**, choose **Add a site** and enter `t-minus.site`.
2. Under **Manage site**, choose **Enable with JS Snippet installation** if it's offered (the site adds the snippet
   itself, and automatic setup would count twice). Copy only the `token` value from the snippet.
3. On GitHub: repo **Settings → Secrets and variables → Actions → Variables**, add `CF_BEACON_TOKEN`.
4. **Actions → Deploy → Run workflow** on `main`.

## 2. Publish to Cloudflare

1. In the Cloudflare dashboard: **My Profile → API Tokens → Create Token**, with the **Edit Cloudflare Workers**
   template, limited to your account.
2. On GitHub, same settings page: add the token as the **secret** `CLOUDFLARE_API_TOKEN`, and your account ID
   (`pnpm wrangler whoami` shows it) as the **variable** `CLOUDFLARE_ACCOUNT_ID`.
3. Run the workflow again. Open `t-minus-site.<your-subdomain>.workers.dev` and check the pages load. The judge and
   feedback only answer https://t-minus.site, so on this address answers are checked against the lists alone.

## 3. Move the domain

1. In Cloudflare choose **Onboard a domain**, enter `t-minus.site` and pick the Free plan. Compare the imported DNS
   records with GoDaddy's list and add any that are missing. Set the records that point at GitHub to **DNS only**
   for now.
2. At GoDaddy, turn off DNSSEC if it's on, then change the nameservers to the two Cloudflare shows. Wait until
   Cloudflare says the domain is **Active**. The site is still served by GitHub at this point.
3. In Cloudflare **DNS**, delete the `A`, `AAAA` and `CNAME` records for `t-minus.site` itself, then straight away open
   **Workers & Pages → t-minus-site → Settings → Domains & Routes → Add → Custom domain** and enter `t-minus.site`.
4. **SSL/TLS → Edge Certificates:** turn on **Always Use HTTPS**.
5. **Security → Settings:** turn off **Email Address Obfuscation**. It rewrites the contact address in the pages and
   can break them. Also check that **Web Analytics → Manage site** still says JS snippet installation.
6. For `www`: replace its record with a proxied `A` record to `192.0.2.0`, then under **Rules → Redirect Rules** use
   the template that redirects from WWW to root.
7. Open https://t-minus.site, play an answer that isn't on a list, and send a test feedback message.

While GitHub Pages is still on, you can go back: remove the custom domain from the Worker and restore the GitHub
records in Cloudflare DNS.

## 4. Afterwards

Once the site has run on Cloudflare for a few days: turn off GitHub Pages (repo **Settings → Pages**), and remove the
`build` and `deploy` jobs from `deploy.yml` and the GitHub Pages wording in the privacy page and READMEs.
