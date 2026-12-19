import type { Match } from "./match";
import { WEIGHTS } from "./score";
import { MATCH_LABEL_DE } from "./labels-de";

export type PreviewRowKey = "core" | "budget" | "market" | "features" | "size" | "other";
/** A match reduced to what the homepage score card shows: no commission or other internal data. */
export interface Preview { slug: string; name: string; total: number; label: string; rows: Record<PreviewRowKey, [number, number]> }

const OTHER = ["integrations", "ease", "scalability", "reliability"] as const;

export function previewOf(m: Match, locale: "en" | "de" = "en"): Preview {
  const pts = (k: keyof typeof WEIGHTS) => m.score.breakdown.find((c) => c.key === k)?.points ?? 0;
  return {
    slug: m.tool.slug, name: m.tool.name, total: m.score.total,
    label: locale === "de" ? MATCH_LABEL_DE[m.score.label] ?? m.score.label : m.score.label,
    rows: {
      core: [pts("core"), WEIGHTS.core], budget: [pts("budget"), WEIGHTS.budget], market: [pts("market"), WEIGHTS.market],
      features: [pts("features"), WEIGHTS.features], size: [pts("size"), WEIGHTS.size],
      other: [OTHER.reduce((a, k) => a + pts(k), 0), OTHER.reduce((a, k) => a + WEIGHTS[k], 0)],
    },
  };
}
