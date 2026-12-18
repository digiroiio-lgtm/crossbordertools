import type { Guide } from "@/data/guides";
import { getTool } from "@/data/tools";
import type { NeedId, Tool } from "@/data/types";
import { parseIntent } from "@/lib/match/intent";
import { rankForNeed, type Match } from "@/lib/match/match";
import { NEED_USECASES } from "@/lib/match/vocab";

const intentFor = (g: Guide, need: NeedId) => ({ ...parseIntent(""), query: g.query, needs: [need], useCases: g.useCases, specificNeeds: [need], businessType: g.businessType });

/**
 * Ranks a guide's tools with the same Tool Match Score the matcher uses (no commission input).
 * A tool that belongs to another need (e.g. Dext, an accounting tool, in the expense guide)
 * is scored for the need its matching use-case belongs to, so it stays on the page.
 */
export function rankGuide(g: Guide): Match[] {
  const pool = g.tools.map((s) => getTool(s)).filter((t): t is Tool => Boolean(t));
  const main = rankForNeed(intentFor(g, g.need), g.need, pool);
  const seen = new Set(main.map((m) => m.tool.slug));
  const rest = pool.filter((t) => !seen.has(t.slug)).flatMap((t) => {
    const need = (Object.keys(NEED_USECASES) as NeedId[]).find((n) => n !== g.need && NEED_USECASES[n].all.some((u) => g.useCases.includes(u)));
    return need ? rankForNeed(intentFor(g, need), need, [t]) : [];
  });
  const conf = { High: 2, Medium: 1, Low: 0 } as const;
  return [...main, ...rest].sort((a, b) => b.score.total - a.score.total || conf[b.confidence.level] - conf[a.confidence.level] || a.tool.name.localeCompare(b.tool.name));
}
