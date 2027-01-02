import { normalize } from "@/lib/validation/normalize";

/** The most a request may send. The longest feedback message is well under half of this. */
export const MAX_BODY = 16_000;

/** Reads a request's JSON, or `undefined` if it's too big or isn't JSON. Stops reading as soon as it's too big. */
export async function readJson(request: Request): Promise<unknown> {
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BODY || !request.body) return undefined;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY) {
        await reader.cancel();
        return undefined;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return undefined;
  }
}

/**
 * The site's copy on workers.dev, where the site is tried before the domain points at it (site/README.md).
 * It sits next to the Worker on the account's workers.dev subdomain, so only this account can publish it.
 * Worked out from the Worker's own address; null anywhere else.
 */
export function siteCopyOrigin(workerUrl: string): string | null {
  const match = /^t-minus-judge\.([a-z0-9-]+\.workers\.dev)$/.exec(new URL(workerUrl).hostname);
  return match ? `https://t-minus-site.${match[1]}` : null;
}

/**
 * What the limits count as one player. An IPv6 connection comes with a whole block of addresses (a /64),
 * so the block counts as one; an IPv4 address counts as itself.
 */
export function playerKey(ip: string): string {
  if (!ip.includes(":")) return ip;
  const [head, tail] = ip.toLowerCase().split("::");
  const groups = head ? head.split(":") : [];
  if (tail !== undefined) {
    const after = tail ? tail.split(":") : [];
    while (groups.length + after.length < 8) groups.push("0");
    groups.push(...after);
  }
  return groups
    .slice(0, 4)
    .map((g) => g.replace(/^0+(?=.)/, ""))
    .join(":");
}

/**
 * The answer as the judge reads it. Accents and the punctuation around words go, because `verdictName`
 * files "Océlot!" and "ocelot" together, so the judge has to read them as the same answer. An answer with
 * other letters or symbols ("smørrebrød") keeps them and is filed on its own.
 */
export function judgedText(answer: string): string {
  const kept = answer
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/[^\p{L}\p{M}\p{N}\p{S} '.,&+#/-]|[<>=|~^`$]/gu, " ");
  const folded = kept.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return (isPlain(folded) ? folded : kept.normalize("NFC"))
    .replace(/(?<![\p{L}\p{N}])['.,/-]|['.,/-](?![\p{L}\p{N}])/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * What a verdict is filed under, so that it never covers an answer the judge didn't read. Normalising drops
 * letters and symbols outside a-z, so an answer with any of those is filed under its full text.
 */
export function verdictName(judged: string): string {
  return isPlain(judged) ? normalize(judged) : `~${judged.toLowerCase()}`;
}

/** Whether a text holds only ASCII letters, digits, spaces and punctuation. */
const isPlain = (text: string) => !/[^ -~]/.test(text);
