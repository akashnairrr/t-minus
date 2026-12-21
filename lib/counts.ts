/**
 * How a prompt of a daily run ended: with an answer from the puzzle's own list, with one the judge
 * accepted, or with the clock running out.
 */
export const PROMPT_ENDS = ["listed", "judged", "timeout"] as const;
export type PromptEnd = (typeof PROMPT_ENDS)[number];

/**
 * Tells the judge Worker how a prompt ended, so its counts cover what only the browser sees. Sends
 * the puzzle, the prompt number and the ending: never the answer. Nothing waits for it, and
 * a failure is ignored.
 */
export function countPrompt(
  set: string,
  prompt: number,
  end: PromptEnd,
  url = process.env.NEXT_PUBLIC_JUDGE_URL,
  fetcher: typeof fetch = (...a) => fetch(...a),
) {
  if (!url) return;
  fetcher(`${url.replace(/\/$/, "")}/count`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ set, prompt, end }),
    keepalive: true,
  }).catch(() => {});
}
