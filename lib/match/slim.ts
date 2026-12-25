import type { Match } from "./match";
import { profileOf } from "./score";

/** What the browser receives for a match (no internal data such as commission). */
export const slim = (m: Match) => ({
  slug: m.tool.slug, name: m.tool.name, category: m.tool.category, tagline: m.tool.tagline,
  need: m.need, needLabel: m.needLabel, score: m.score, confidence: m.confidence,
  why: m.why, benefits: m.benefits, considerations: m.considerations, bestFor: m.bestFor,
  ctaLabel: m.ctaLabel, pricingModel: m.pricingModel, pricingVerified: m.pricingVerified, checkedAt: m.checkedAt, sources: m.sources, useCases: profileOf(m.tool).useCases, languages: profileOf(m.tool).languages ?? [],
});
export type SlimMatch = ReturnType<typeof slim>;
