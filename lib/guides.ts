import type { Guide } from "@/data/guides";
import { getTool } from "@/data/tools";
import type { NeedId, Tool } from "@/data/types";
import { parseIntent } from "@/lib/match/intent";
import { rankForNeed, type Match } from "@/lib/match/match";
import { NEED_USECASES } from "@/lib/match/vocab";
import { profileOf } from "@/lib/match/score";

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

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const monthLabel = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

/**
 * The year a list is "for". Lists reviewed in November or December carry the coming year,
 * as buyers search for it then. Returns undefined once the review is over 12 months old,
 * so a stale page never claims a current year.
 */
export function listYear(reviewedAt: string, now = new Date()): number | undefined {
  const d = new Date(reviewedAt + "T00:00:00Z");
  if ((now.getTime() - d.getTime()) / 86_400_000 > 365) return undefined;
  return d.getUTCFullYear() + (d.getUTCMonth() >= 10 ? 1 : 0);
}

const SUFFIX = " | YourGrowthTools";
/** "6 Best Cold Email Software for B2B Outreach in 2027", shortened to fit 70 characters with the site name. */
export function yearTitle(title: string, count: number, year?: number): string {
  const options = year ? [`${count} ${title} in ${year}`, `${title} in ${year}`, `${title} (${year})`] : [];
  return [...options, title].find((t) => (t + SUFFIX).length <= 70) ?? title;
}

export interface Award { label: string; match: Match; reason: string }

/** Award badges computed from verified data only. Each tool wins at most one badge. */
export function awardsFor(ranked: Match[]): Award[] {
  const out: Award[] = [];
  const taken = new Set<string>();
  const add = (label: string, m: Match | undefined, reason: string) => { if (m) { out.push({ label, match: m, reason }); taken.add(m.tool.slug); } };
  const free = (ms: Match[]) => ms.find((m) => !taken.has(m.tool.slug));

  add("Best overall", ranked[0], "Highest Tool Match Score for this job");
  add("Best for startups", free(ranked.filter((m) => profileOf(m.tool).companySizes.some((s) => s === "solo" || s === "small"))), "Top score among tools built for solo founders and small teams");

  const priced = ranked.filter((m) => m.pricingVerified && !taken.has(m.tool.slug)).map((m) => {
    const p = profileOf(m.tool).pricing;
    return { m, cost: p.model === "free-plan" ? 0 : p.fromMonthlyUsd };
  }).filter((x): x is { m: Match; cost: number } => x.cost !== undefined);
  const cheapest = priced.sort((a, b) => a.cost - b.cost)[0];
  if (cheapest) add("Best value", cheapest.m, cheapest.cost === 0 ? "Free plan to start (price verified)" : "Lowest verified starting price");

  add("Best for global businesses", free(ranked.filter((m) => m.tool.regions.includes("GLOBAL") || m.tool.regions.length >= 3)), "Top score among tools that work across many countries");
  return out;
}
