// Prints every comparison verdict and "choose if" reasons for a quick copy review.
// Run: npx tsx --tsconfig tsconfig.json scripts/preview-compare.ts
import { comparisons } from "@/data/comparisons";
import { buildComparison } from "@/lib/compare";

for (const c of comparisons) {
  const v = buildComparison(c)!;
  console.log(`\n# ${v.title}\n${v.verdict}\n A: ${v.a.reasons.join(" | ")}\n B: ${v.b.reasons.join(" | ")}`);
}
