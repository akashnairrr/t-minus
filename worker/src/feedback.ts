import { FEEDBACK_KINDS, MAX_CONTACT, MAX_MESSAGE } from "@/lib/feedback";
import { puzzleNumberFor } from "@/lib/daily";

// Feedback goes into a Google Form, and the form keeps its answers in a Google Sheet. The form's address is the
// FEEDBACK_FORM secret: a pre-filled link in which each question is answered with the word for what belongs there.
const FIELDS = ["kind", "message", "contact", "puzzle"] as const;
type Field = (typeof FIELDS)[number];

/** The form's submit address and which question takes which field, or null if the link isn't usable. */
export function readForm(link: string | undefined): { url: string; entries: Record<Field, string> } | null {
  let url: URL;
  try {
    url = new URL((link ?? "").trim());
  } catch {
    return null;
  }
  const form = url.pathname.match(/^\/forms(?:\/u\/\d+)?\/d\/e\/([\w-]+)\/viewform$/);
  if (url.protocol !== "https:" || url.hostname !== "docs.google.com" || !form) return null;
  const entries: Partial<Record<Field, string>> = {};
  for (const [key, value] of url.searchParams) {
    const field = FIELDS.find((f) => f === value.trim().toLowerCase());
    if (field && /^entry\.\d+$/.test(key)) entries[field] = key;
  }
  if (FIELDS.some((f) => !entries[f])) return null;
  return {
    url: `https://docs.google.com/forms/d/e/${form[1]}/formResponse`,
    entries: entries as Record<Field, string>,
  };
}

/** Text that a spreadsheet can't take for a formula. */
const plain = (text: string) => (/^[=+\-@\t\r]/.test(text) ? `'${text}` : text);

/** Checks a message from the feedback page. `null` if it's not one; "bot" if something filled in the hidden field. */
export function readFeedback(body: Record<string, unknown>): Record<Field, string> | "bot" | null {
  const kind = FEEDBACK_KINDS.find((k) => k.id === body.kind);
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  if (!kind || !message || message.length > MAX_MESSAGE || contact.length > MAX_CONTACT) return null;
  if (body.website) return "bot";
  const day = puzzleNumberFor();
  return { kind: kind.label, message: plain(message), contact: plain(contact), puzzle: day > 0 ? `#${day}` : "" };
}

/** Puts a message in the form. True once Google has taken it. */
export async function submit(
  link: string | undefined,
  values: Record<Field, string>,
  fetcher: typeof fetch = (...a) => fetch(...a),
): Promise<boolean> {
  const form = readForm(link);
  if (!form) {
    console.error("FEEDBACK_FORM is missing or isn't a pre-filled link (see worker/README.md)");
    return false;
  }
  const body = new URLSearchParams();
  for (const f of FIELDS) if (values[f]) body.set(form.entries[f], values[f]);
  // a Worker names no browser by itself, and Google may send such a caller to another page
  const headers = { "User-Agent": "Mozilla/5.0 (compatible; T-Minus feedback)", "Accept-Language": "en" };
  let url = form.url;
  try {
    for (let hop = 0; hop < 3; hop++) {
      const res = await fetcher(url, { method: "POST", body, headers, redirect: "manual" });
      if (res.status === 200) return true;
      const to = res.headers.get("Location");
      const next = to ? new URL(to, url) : null;
      // the same form at another address: send it there, which following the redirect wouldn't do for a POST
      if (next?.origin === "https://docs.google.com" && next.pathname.endsWith("/formResponse") && next.href !== url) {
        url = next.href;
        continue;
      }
      console.error("feedback form answered", res.status, next ? `and pointed to ${next.host}${next.pathname}` : "");
      return false;
    }
    console.error("feedback form kept redirecting");
  } catch (err) {
    console.error("feedback form unreachable", err);
  }
  return false;
}
