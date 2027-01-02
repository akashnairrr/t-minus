/** What a player can write in about, and what it's called on the page and in the sheet. */
export const FEEDBACK_KINDS = [
  { id: "answer", label: "An answer", hint: "Which prompt, what did you type, and why should it count?" },
  { id: "bug", label: "A bug", hint: "What happened, and on what phone or browser?" },
  { id: "idea", label: "An idea", hint: "What would make the game better?" },
  { id: "other", label: "Anything else", hint: "Say hello, or tell us what you liked." },
] as const;
/** Which game a message is about. */
export const FEEDBACK_GAMES = [
  { id: "daily", label: "Daily puzzle" },
  { id: "meltdown", label: "Meltdown" },
] as const;
export type FeedbackGame = (typeof FEEDBACK_GAMES)[number]["id"];
export type FeedbackKind = (typeof FEEDBACK_KINDS)[number]["id"];

export const MAX_MESSAGE = 1500;
export const MAX_CONTACT = 120;

export interface Feedback {
  kind: FeedbackKind;
  game: FeedbackGame;
  message: string;
  /** An email address or name to answer to, if the player left one. */
  contact: string;
  /** A field people never see. Bots fill it in, and the Worker marks those messages as maybe spam. */
  website: string;
}

/** `slow` means this address sent several messages just now. */
export type FeedbackResult = "sent" | "slow" | "failed";

/** Sends a message to the Worker (worker/src/feedback.ts), which puts it in the feedback sheet. */
export async function sendFeedback(
  feedback: Feedback,
  url = process.env.NEXT_PUBLIC_JUDGE_URL,
  fetcher: typeof fetch = (...a) => fetch(...a),
): Promise<FeedbackResult> {
  if (!url) return "failed";
  try {
    const res = await fetcher(`${url.replace(/\/$/, "")}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(feedback),
      signal: AbortSignal.timeout(15_000),
    });
    return res.ok ? "sent" : res.status === 429 ? "slow" : "failed";
  } catch {
    return "failed";
  }
}
