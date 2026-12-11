import { PARTS } from "./parts";
import type { Ending } from "./scoring";
import type { PartResult } from "./types";

/** One square per part: its quality for the scored parts, built or missing for the rest. */
const SQUARE = { missing: "🟥", built: "🟩", 1: "🟫", 2: "🟦", 3: "🟨" } as const;

export function shareText(opts: {
  number: number;
  category: string;
  results: PartResult[];
  ending: Ending;
  url: string;
}): string {
  const squares = PARTS.map((p) => {
    const r = opts.results.find((x) => x.part === p.id);
    if (!r?.attached) return SQUARE.missing;
    return r.tier ? SQUARE[r.tier] : SQUARE.built;
  }).join("");
  const count = opts.results.filter((r) => r.attached).length;
  return `T-Minus #${opts.number} · ${opts.category}\n${squares} ${count}/7\n${opts.ending.emoji} ${opts.ending.title}\n${opts.url}`;
}
