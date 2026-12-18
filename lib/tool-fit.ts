import type { Tool, UseCase } from "@/data/types";
import { getTool } from "@/data/tools";
import { guides, type Guide } from "@/data/guides";
import { profileOf } from "@/lib/match/score";
import { parseIntent } from "@/lib/match/intent";
import { needOfTool } from "@/lib/match/match";
import { NEED_LABELS, REGION_LABELS, USECASE_LABELS } from "@/lib/match/vocab";

/**
 * "Is this tool right for you?" — built only from the verified profile; nothing is invented.
 * Country limits appear only when the country rules were checked on the official site.
 */
export interface ToolFit {
  goodFor: string[];
  jobs: string[];
  skipIf: string[];
  pairs: { tool: Tool; purpose: string }[];
  integrations: string[];
  finderQuery?: string;
  guide?: Guide;
}

const join = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} or ${xs.at(-1)}` : xs[0]);

export function blockedRegions(tool: Tool): string[] {
  const p = profileOf(tool);
  if (!p.notForCompaniesIn?.length || p.verification.countries !== "verified") return [];
  return p.notForCompaniesIn.filter((r) => !(r === "DE" && p.notForCompaniesIn!.includes("EU"))).map((r) => REGION_LABELS[r]);
}

export function pairsOf(tool: Tool): { tool: Tool; purpose: string }[] {
  return profileOf(tool).complements.map(getTool).filter((t): t is Tool => Boolean(t)).map((t) => {
    const need = needOfTool(t);
    return { tool: t, purpose: need ? NEED_LABELS[need] : t.tagline };
  });
}

/** First use-case whose own label leads the finder back to that job. */
function finderQuery(useCases: UseCase[]): string | undefined {
  for (const u of useCases) if (parseIntent(USECASE_LABELS[u]).useCases.includes(u)) return USECASE_LABELS[u];
  return undefined;
}

export function toolFit(tool: Tool): ToolFit {
  const p = profileOf(tool);
  const regions = blockedRegions(tool);
  const need = needOfTool(tool);
  return {
    goodFor: tool.bestFor,
    jobs: p.useCases.slice(0, 5).map((u) => USECASE_LABELS[u]),
    skipIf: [...(regions.length ? [`Your company is registered in ${join(regions)}: ${tool.name} won't accept it`] : []), ...p.limitations.filter((l) => !regions.some((r) => l.includes(r.replace(/^the /, ""))))],
    pairs: pairsOf(tool),
    integrations: p.verification.integrations === "verified" ? p.integrations : [],
    finderQuery: finderQuery(p.useCases),
    guide: guides.find((g) => g.tools.includes(tool.slug) && g.need === need) ?? guides.find((g) => g.tools.includes(tool.slug)),
  };
}
