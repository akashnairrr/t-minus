import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import dev, { testSiteOrigin } from "@/worker/src/dev";
import type { Env } from "@/worker/src/index";

const JUDGE = "https://t-minus-judge-dev.example.workers.dev/check";
const SITE = "https://t-minus-site-dev.example.workers.dev";

/** A preflight needs no bindings, and shows whether an origin is let in. */
async function allowedOrigin(url: string, origin: string, extra = "") {
  const request = new Request(url, { method: "OPTIONS", headers: { Origin: origin } });
  const env = { ANTHROPIC_API_KEY: "test", ALLOWED_ORIGINS: extra } as Env;
  return (await dev.fetch(request, env)).headers.get("Access-Control-Allow-Origin");
}

describe("the test judge", () => {
  it("lets in the test site next door, and listed addresses", async () => {
    expect(testSiteOrigin(JUDGE)).toBe(SITE);
    expect(await allowedOrigin(JUDGE, SITE)).toBe(SITE);
    expect(await allowedOrigin(JUDGE, "https://other.example", "https://other.example")).toBe("https://other.example");
  });

  it("turns everyone else away", async () => {
    expect(await allowedOrigin(JUDGE, "https://t-minus.site")).toBeNull();
    expect(await allowedOrigin(JUDGE, "https://t-minus-site-dev.someone-else.workers.dev")).toBeNull();
    expect(testSiteOrigin("https://t-minus-judge.example.workers.dev/check")).toBeNull();
  });
});

/** The bindings wrangler.toml declares, per environment: "ratelimits:PLAYER_LIMIT" and so on. */
function bindings(environment: "live" | "dev") {
  const toml = readFileSync(new URL("../worker/wrangler.toml", import.meta.url), "utf8");
  const names: string[] = [];
  const ids: string[] = [];
  let section = "";
  for (const line of toml.split("\n").map((l) => l.trim())) {
    const header = /^\[\[?([\w.]+)\]\]?$/.exec(line);
    if (header) {
      section = header[1];
      continue;
    }
    if (section.startsWith("env.dev") !== (environment === "dev")) continue;
    const table = section.replace(/^env\.dev\./, "");
    const [, key, value] = /^(\w+) = "(.*)"/.exec(line) ?? [];
    if (key === "binding" || (key === "name" && /ratelimits|durable_objects/.test(table)))
      names.push(`${table}:${value}`);
    if (key === "id" || key === "namespace_id" || key === "dataset") ids.push(value);
  }
  return { names: names.sort(), ids };
}

describe("wrangler.toml", () => {
  it("gives the test judge every binding the live one has", () => {
    expect(bindings("dev").names).toEqual(bindings("live").names);
    expect(bindings("live").names.length).toBeGreaterThan(5);
  });

  it("shares no storage, limit or count between them", () => {
    const live = new Set(bindings("live").ids);
    expect(bindings("dev").ids.filter((id) => live.has(id))).toEqual([]);
  });
});
