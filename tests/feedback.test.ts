import { describe, expect, it, vi } from "vitest";
import { MAX_MESSAGE, sendFeedback, type Feedback } from "@/lib/feedback";
import { readForm } from "@/worker/src/feedback";
import { handle, type Deps, type Env } from "@/worker/src/index";

const FORM =
  "https://docs.google.com/forms/d/e/1FAIpQL_a-b/viewform?usp=pp_url&entry.11=kind&entry.22=message&entry.33=Contact&entry.44=puzzle";
const note: Feedback = { kind: "bug", message: "The clock stops", contact: "me@example.com", website: "" };

const post = (body: unknown, origin = "https://akashnairrr.github.io") =>
  new Request("https://judge.example/feedback", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.9" },
    body: JSON.stringify(body),
  });

function setup(over: { form?: string; allowed?: boolean; status?: number } = {}) {
  const google = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(
    async () => new Response("", { status: over.status ?? 200 }),
  );
  const env = {
    ALLOWED_ORIGINS: "https://akashnairrr.github.io",
    FEEDBACK_FORM: "form" in over ? over.form : FORM,
    FEEDBACK_LIMIT: { limit: async () => ({ success: over.allowed ?? true }) },
  } as unknown as Env;
  const deps = { judge: vi.fn(), fetch: google } as unknown as Deps;
  return { google, send: (body: unknown, origin?: string) => handle(post(body, origin), env, deps) };
}

describe("readForm", () => {
  it("finds the form and which question is which", () => {
    expect(readForm(FORM)).toEqual({
      url: "https://docs.google.com/forms/d/e/1FAIpQL_a-b/formResponse",
      entries: { kind: "entry.11", message: "entry.22", contact: "entry.33", puzzle: "entry.44" },
    });
  });
  it("turns down other links and forms with a question missing", () => {
    for (const link of [
      undefined,
      "",
      "nope",
      FORM.replace("docs.google.com", "example.com"),
      FORM.split("&entry.44")[0],
    ])
      expect(readForm(link)).toBeNull();
  });
});

describe("feedback worker", () => {
  it("puts a message in the form, without the player's address", async () => {
    const { google, send } = setup();
    expect((await send(note)).status).toBe(204);
    const [url, init] = google.mock.calls[0];
    expect(url).toBe("https://docs.google.com/forms/d/e/1FAIpQL_a-b/formResponse");
    const sent = Object.fromEntries(init.body as URLSearchParams);
    expect(sent).toMatchObject({ "entry.11": "A bug", "entry.22": "The clock stops", "entry.33": "me@example.com" });
    expect(JSON.stringify([sent, init.headers ?? {}])).not.toContain("203.0.113.9");
  });
  it("never lets a message become a formula in the sheet", async () => {
    const { google, send } = setup();
    await send({ ...note, message: '=IMPORTXML("https://example.com","//a")' });
    expect((google.mock.calls[0][1].body as URLSearchParams).get("entry.22")).toMatch(/^'=/);
  });
  it("turns down empty, oversized and unknown messages, floods and other sites", async () => {
    const { google, send } = setup();
    for (const bad of [{ message: " " }, { message: "x".repeat(MAX_MESSAGE + 1) }, { kind: "spam" }])
      expect((await send({ ...note, ...bad })).status).toBe(400);
    expect((await send(null)).status).toBe(400);
    expect((await send(note, "https://example.com")).status).toBe(403);
    expect((await setup({ allowed: false }).send(note)).status).toBe(429);
    expect(google).not.toHaveBeenCalled();
  });
  it("drops what bots send without telling them", async () => {
    const { google, send } = setup();
    expect((await send({ ...note, website: "https://spam.example" })).status).toBe(204);
    expect(google).not.toHaveBeenCalled();
  });
  it("sends the message again when Google points to another address for the same form", async () => {
    const { google, send } = setup();
    const moved = "https://docs.google.com/forms/u/0/d/e/1FAIpQL_a-b/formResponse";
    google.mockResolvedValueOnce(new Response(null, { status: 302, headers: { Location: moved } }));
    expect((await send(note)).status).toBe(204);
    expect(google.mock.calls.map(([url]) => url)).toEqual([expect.stringContaining("/d/e/"), moved]);
    expect((google.mock.calls[1][1].body as URLSearchParams).get("entry.22")).toBe("The clock stops");
  });
  it("never sends a message anywhere but the form", async () => {
    const { google, send } = setup();
    for (const to of ["https://accounts.google.com/ServiceLogin", "https://evil.example/d/e/x/formResponse"]) {
      google.mockClear();
      google.mockResolvedValueOnce(new Response(null, { status: 302, headers: { Location: to } }));
      expect((await send(note)).status).toBe(502);
      expect(google).toHaveBeenCalledTimes(1);
    }
  });
  it("says so when the message didn't reach the form", async () => {
    expect((await setup({ status: 302 }).send(note)).status).toBe(502);
    expect((await setup({ form: undefined }).send(note)).status).toBe(502);
  });
});

describe("sendFeedback", () => {
  const answer = (status: number) => (async () => new Response(null, { status })) as unknown as typeof fetch;
  it("reports how it went", async () => {
    expect(await sendFeedback(note, "https://judge/", answer(204))).toBe("sent");
    expect(await sendFeedback(note, "https://judge/", answer(429))).toBe("slow");
    expect(await sendFeedback(note, "https://judge/", answer(502))).toBe("failed");
    expect(await sendFeedback(note, undefined, answer(204))).toBe("failed");
  });
});
