import { PARTS, STAGE_EMOJI, STAGE_LABEL, type Stage } from "./parts";
import type { PartResult } from "./types";

export function shareText(opts: {
  number: number;
  category: string;
  results: PartResult[];
  stage: Stage;
  url: string;
}): string {
  const squares = PARTS.map((p) => {
    const r = opts.results.find((x) => x.part === p.id);
    return r?.attached ? "🟩" : "🟥";
  }).join("");
  const count = opts.results.filter((r) => r.attached).length;
  const line =
    opts.stage === "escaped"
      ? "Escaped Earth 🚀"
      : `Reached ${STAGE_LABEL[opts.stage]} ${STAGE_EMOJI[opts.stage]}`;
  return `T-Minus #${opts.number} · ${opts.category}\n${squares} ${count}/7\n${line}\n${opts.url}`;
}
