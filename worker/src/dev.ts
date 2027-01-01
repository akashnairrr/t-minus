/**
 * The test judge (`[env.dev]` in wrangler.toml): the same Worker as the live one, but it takes requests
 * from the test site, t-minus-site-dev, which sits next to it on the account's workers.dev subdomain.
 */
import worker, { type Env } from "./index";

export * from "./index";

/** The test site's address, worked out from the test judge's own. Null anywhere else (say, localhost). */
export function testSiteOrigin(judgeUrl: string): string | null {
  const { hostname } = new URL(judgeUrl);
  const match = /^t-minus-judge-dev\.([a-z0-9-]+\.workers\.dev)$/.exec(hostname);
  return match ? `https://t-minus-site-dev.${match[1]}` : null;
}

const dev = {
  fetch(request: Request, env: Env): Promise<Response> {
    const allowed = [env.ALLOWED_ORIGINS, testSiteOrigin(request.url)].filter(Boolean).join(",");
    return worker.fetch(request, { ...env, ALLOWED_ORIGINS: allowed });
  },
};

export default dev;
