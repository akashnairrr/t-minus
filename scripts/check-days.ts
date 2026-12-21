// Builds every theme day and says how many seeds each prompt has, so a new day can be checked fast.
// Usage: pnpm tsx scripts/check-days.ts
import { ALL_SETS } from "@/data/puzzles";

for (const d of ALL_SETS)
  console.log(
    d.slug.padEnd(22),
    d.prompts
      .map((p) => [1, 2, 3].map((t) => p.accept.filter((id) => p.tiers?.[id] === t).length).join("/"))
      .join("  "),
  );
console.log(`${ALL_SETS.length} theme days`);
