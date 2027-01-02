import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { MAX_MESSAGE, sendFeedback, type Feedback } from "@/lib/feedback";
import { isScript } from "@/worker/src/feedback";
import { handle, type Deps, type Env } from "@/worker/src/index";

const SCRIPT = "https://script.google.com/macros/s/AKfy_c-1/exec";
const note: Feedback = {
  kind: "bug",
  game: "daily",
  message: "The clock stops",
  contact: "me@example.com",
  website: "",
};

const post = (body: unknown, origin = "https://akashnairrr.github.io") =>
  new Request("https://judge.example/feedback", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.9" },
    body: JSON.stringify(body),
  });

function setup(over: { script?: string; allowed?: boolean; status?: number; answer?: string } = {}) {
  const google = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(
    async () => new Response(over.answer ?? "saved", { status: over.status ?? 200 }),
  );
  const env = {
    ALLOWED_ORIGINS: "https://akashnairrr.github.io",
    FEEDBACK_SCRIPT: "script" in over ? over.script : SCRIPT,
    FEEDBACK_LIMIT: { limit: async () => ({ success: over.allowed ?? true }) },
    FEEDBACK_TOTAL_LIMIT: { limit: async () => ({ success: true }) },
  } as unknown as Env;
  const deps = { judge: vi.fn(), fetch: google } as unknown as Deps;
  return { google, send: (body: unknown, origin?: string) => handle(post(body, origin), env, deps) };
}

/** Runs the sheet's script (worker/feedback-sheet.gs) against a stand-in for Google's services. */
function sheetScript() {
  const rows: unknown[][] = [];
  const sheet = {
    getLastRow: () => rows.length,
    appendRow: (row: unknown[]) => void rows.push(row),
    setFrozenRows: () => {},
  };
  let made = false;
  const book = {
    getSheetByName: () => (made ? sheet : null),
    insertSheet: () => {
      made = true;
      return sheet;
    },
  };
  const code = readFileSync("worker/feedback-sheet.gs", "utf8");
  const doPost = new Function("LockService", "SpreadsheetApp", "ContentService", `${code}\nreturn doPost;`)(
    { getScriptLock: () => ({ waitLock: () => {}, releaseLock: () => {} }) },
    { getActiveSpreadsheet: () => book, flush: () => {} },
    { createTextOutput: (text: string) => text },
  ) as (e: { postData: { contents: string } }) => string;
  return { rows, run: (contents: string) => doPost({ postData: { contents } }) };
}

describe("isScript", () => {
  it("takes only the address of a deployed web app", () => {
    expect(isScript(SCRIPT)).toBe(true);
    expect(isScript("https://script.google.com/a/macros/example.com/s/AKfy/exec")).toBe(true);
    for (const link of [
      undefined,
      "",
      SCRIPT.replace("exec", "dev"),
      SCRIPT.replace("script.google.com", "evil.example"),
      "https://script.google.com/home/projects/abc/edit",
    ])
      expect(isScript(link)).toBe(false);
  });
});

describe("feedback worker", () => {
  it("passes a message to the script, without the player's address", async () => {
    const { google, send } = setup();
    expect((await send(note)).status).toBe(204);
    const [url, init] = google.mock.calls[0];
    expect(url).toBe(SCRIPT);
    expect(JSON.parse(init.body as string)).toMatchObject({
      kind: "A bug",
      message: "The clock stops",
      contact: "me@example.com",
    });
    expect(JSON.stringify(init)).not.toContain("203.0.113.9");
  });
  it("lands as a row under the headings", async () => {
    const { google, send } = setup();
    const { rows, run } = sheetScript();
    google.mockImplementation(async (_url, init) => new Response(run(init.body as string)));
    expect((await send(note)).status).toBe(204);
    expect((await send({ ...note, kind: "idea", message: "More planets" })).status).toBe(204);
    expect(rows[0]).toEqual(["When", "Kind", "Message", "Contact", "Puzzle", "Status"]);
    expect(rows.slice(1).map((r) => r.slice(1, 4))).toEqual([
      ["A bug", "The clock stops", "me@example.com"],
      ["An idea", "More planets", "me@example.com"],
    ]);
    expect(rows[1][5]).toBe("Received");
  });
  it("puts Meltdown in the puzzle column, and the day's puzzle for anything else", async () => {
    const { google, send } = setup();
    const { rows, run } = sheetScript();
    google.mockImplementation(async (_url, init) => new Response(run(init.body as string)));
    await send({ ...note, game: "meltdown" });
    await send(note);
    // a page from before the choice was added
    await send({ ...note, game: undefined });
    expect(rows[1][4]).toBe("Meltdown");
    expect(rows[2][4]).not.toBe("Meltdown");
    expect(rows[3][4]).toBe(rows[2][4]);
  });
  it("never lets a message become a formula in the sheet", async () => {
    const { google, send } = setup();
    await send({ ...note, message: '=IMPORTXML("https://example.com","//a")' });
    expect(JSON.parse(google.mock.calls[0][1].body as string).message).toMatch(/^'=/);
  });
  it("keeps formulas out in the sheet's own script too", () => {
    const { rows, run } = sheetScript();
    run(JSON.stringify({ kind: "=1", message: "'=1", contact: " +1", puzzle: "#3" }));
    run(JSON.stringify({ kind: "A bug", message: "x".repeat(5000), contact: 7 }));
    expect(rows[1].slice(1, 5)).toEqual(["'=1", "'=1", "' +1", "#3"]);
    expect(rows[2].slice(1, 5)).toEqual(["A bug", "x".repeat(2000), "7", ""]);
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
  it("marks what bots send, but never drops it", async () => {
    const { google, send } = setup();
    expect((await send({ ...note, website: "https://spam.example" })).status).toBe(204);
    expect(JSON.parse(google.mock.calls[0][1].body as string)).toMatchObject({
      kind: "A bug (maybe spam)",
      message: "The clock stops",
    });
  });
  it("only says it's delivered when the script says it's saved", async () => {
    // a sign-in page, a "too much traffic" page and a script error all come back as ordinary pages
    expect((await setup({ answer: "<html>Sign in</html>" }).send(note)).status).toBe(502);
    expect((await setup({ answer: "empty" }).send(note)).status).toBe(502);
    expect((await setup({ status: 429 }).send(note)).status).toBe(502);
    expect((await setup({ script: undefined }).send(note)).status).toBe(502);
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
