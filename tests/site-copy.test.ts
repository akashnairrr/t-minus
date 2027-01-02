import { describe, expect, it } from "vitest";
import { siteCopyOrigin } from "@/worker/src/guard";
import { handle, type Env } from "@/worker/src/index";

const JUDGE = "https://t-minus-judge.example.workers.dev/check";
const COPY = "https://t-minus-site.example.workers.dev";

/** A preflight needs no bindings, and shows whether an origin is let in. */
async function letIn(url: string, origin: string) {
  const request = new Request(url, { method: "OPTIONS", headers: { Origin: origin } });
  const env = { ALLOWED_ORIGINS: "https://t-minus.site" } as Env;
  const res = await handle(request, env, { judge: async () => null });
  return res.headers.get("Access-Control-Allow-Origin");
}

describe("the site's workers.dev copy", () => {
  it("is let in next door, beside the listed addresses", async () => {
    expect(await letIn(JUDGE, COPY)).toBe(COPY);
    expect(await letIn(JUDGE, "https://t-minus.site")).toBe("https://t-minus.site");
  });

  it("isn't anyone else's, and doesn't exist for other Workers", async () => {
    expect(await letIn(JUDGE, "https://t-minus-site.someone-else.workers.dev")).toBeNull();
    expect(siteCopyOrigin("https://t-minus-judge-dev.example.workers.dev/check")).toBeNull();
    expect(siteCopyOrigin("http://localhost:8787/check")).toBeNull();
  });
});
