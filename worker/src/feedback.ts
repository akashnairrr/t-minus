import { FEEDBACK_KINDS, MAX_CONTACT, MAX_MESSAGE } from "@/lib/feedback";
import { puzzleNumberFor } from "@/lib/daily";

// Feedback goes into a Google Sheet, through a script that lives in the sheet (worker/feedback-sheet.gs). The script's
// web address is the FEEDBACK_SCRIPT secret.
interface Note {
  kind: string;
  message: string;
  contact: string;
  /** The day's puzzle ("#12"), or "Meltdown". */
  puzzle: string;
}

/** Whether this is the address of a deployed Apps Script web app. */
export function isScript(link: string | undefined): link is string {
  return /^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test((link ?? "").trim());
}

/** Text that a spreadsheet can't take for a formula. */
const plain = (text: string) => (/^[=+\-@\t\r]/.test(text) ? `'${text}` : text);

/** Checks a message from the feedback page. `null` if it's not one. */
export function readFeedback(body: Record<string, unknown>): Note | null {
  const kind = FEEDBACK_KINDS.find((k) => k.id === body.kind);
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  if (!kind || !message || message.length > MAX_MESSAGE || contact.length > MAX_CONTACT) return null;
  // a page from before the choice was added sends no game: that's the daily puzzle
  const day = puzzleNumberFor();
  const puzzle = body.game === "meltdown" ? "Meltdown" : day > 0 ? `#${day}` : "";
  // Bots fill in the hidden field, but so might a browser's autofill, so mark the message and never drop it
  const label = body.website ? `${kind.label} (maybe spam)` : kind.label;
  return { kind: label, message: plain(message), contact: plain(contact), puzzle };
}

/** Puts a message in the sheet. True only once the script says that it's saved. */
export async function submit(
  script: string | undefined,
  note: Note,
  fetcher: typeof fetch = (...a) => fetch(...a),
): Promise<boolean> {
  if (!isScript(script)) {
    console.error("FEEDBACK_SCRIPT is missing or isn't a web app address ending in /exec (see worker/README.md)");
    return false;
  }
  try {
    // Google runs the script, then redirects to its answer
    const res = await fetcher(script.trim(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
      redirect: "follow",
    });
    const answer = (await res.text()).trim();
    if (res.ok && answer === "saved") return true;
    // where Google sent us says what went wrong; its query can hold a token, so leave that out
    const at = res.url ? new URL(res.url) : null;
    console.error("feedback script answered", res.status, at ? `from ${at.host}${at.pathname.slice(0, 40)}` : "");
  } catch (err) {
    console.error("feedback script unreachable", err);
  }
  return false;
}
