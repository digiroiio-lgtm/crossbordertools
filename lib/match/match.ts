import { bankingIneligible } from "./banking-score";
import { tools as allTools, getTool } from "@/data/tools";
import { categories } from "@/data/categories";
import type { NeedId, Tool } from "@/data/types";
import type { Intent } from "./intent";
import { dataConfidence, fitsNeed, isExcluded, isIneligible, matchScore, profileOf, type Confidence, type ScoreResult } from "./score";
import { considerationsFor, whyFor } from "./explain";
import { NEED_LABELS, NEED_USECASES } from "./vocab";

export interface Match {
  tool: Tool;
  need: NeedId;
  needLabel: string;
  score: ScoreResult;
  confidence: { level: Confidence; checks: { ok: boolean; text: string }[] };
  why: string[];
  benefits: string[];
  considerations: string[];
  bestFor: string[];
  ctaLabel: string;
  pricingModel: string;
  pricingVerified: boolean;
  checkedAt?: string;
  sources: string[];
}

export interface StackItem { needs: NeedId[]; purpose: string; match: Match }
export interface MatchResult {
  primary?: NeedId;
  results: Match[];
  stack: StackItem[];
  complements: Match[];
  noMatch: NeedId[];
  /** Tools that fit the main need but verifiably don't accept companies from the user's country. */
  /** Tools whose own rules verifiably exclude the user, with the rule that does. */
  unavailable: { slug: string; name: string; reason: "country" | "residence" | "address" | "model" }[];
}

/** Close substitutes when every exact fit is closed to the user's country. */
const NEAR_NEEDS: Partial<Record<NeedId, NeedId[]>> = { banking: ["payments"], payments: ["banking"] };

const CONF_RANK: Record<Confidence, number> = { High: 2, Medium: 1, Low: 0 };
const PRICING_TEXT = { "free-plan": "Free plan available, paid plans for more", subscription: "Monthly subscription", quote: "Priced by quote", usage: "Pay as you go", "no-monthly-fee": "No monthly fee, pay per transaction" } as const;

function build(tool: Tool, intent: Intent, need: NeedId): Match {
  const score = matchScore(tool, intent, need);
  const p = profileOf(tool);
  return {
    tool, need, needLabel: NEED_LABELS[need], score,
    confidence: dataConfidence(tool),
    why: whyFor(tool, intent, score),
    benefits: p.benefits,
    considerations: considerationsFor(tool, intent, score),
    bestFor: tool.bestFor,
    ctaLabel: p.ctaLabel,
    pricingModel: p.verification.pricing === "verified" && p.pricing.note ? p.pricing.note : PRICING_TEXT[p.pricing.model],
    pricingVerified: p.verification.pricing === "verified",
    checkedAt: p.verification.checkedAt,
    sources: p.verification.sources ?? [],
  };
}

/** Ranked candidates for one need. Ranking uses match score, then data confidence — never commission. */
export function rankForNeed(intent: Intent, need: NeedId, tools: Tool[] = allTools): Match[] {
  return tools
    .filter((t) => !isExcluded(t, intent, need))
    .map((t) => build(t, intent, need))
    .sort((a, b) => b.score.total - a.score.total || CONF_RANK[b.confidence.level] - CONF_RANK[a.confidence.level] || a.tool.name.localeCompare(b.tool.name));
}

export const needOfTool = (t: Tool): NeedId | undefined =>
  (Object.keys(NEED_USECASES) as NeedId[]).find((n) => profileOf(t).useCases.includes(NEED_USECASES[n].default))
  ?? (Object.keys(NEED_USECASES) as NeedId[]).find((n) => NEED_USECASES[n].all.some((u) => profileOf(t).useCases.includes(u)));

export function findMatches(intent: Intent, opts: { top?: number; tools?: Tool[] } = {}): MatchResult {
  const top = opts.top ?? 3;
  const pool = opts.tools ?? allTools;
  const primary = intent.needs[0];
  const noMatch: NeedId[] = [];
  const stack: StackItem[] = [];
  let results: Match[] = [];

  intent.needs.forEach((need, i) => {
    let ranked = rankForNeed(intent, need, pool);
    // Every exact fit is closed to the user's company country: fall back to the need's wider set of jobs
    // (e.g. no business account accepts Türkiye companies → multi-currency accounts that do).
    if (!ranked.length && intent.origin && pool.some((t) => isIneligible(t, intent) && fitsNeed(t, intent, need))) {
      const near = [need, ...(NEAR_NEEDS[need] ?? [])];
      ranked = rankForNeed({ ...intent, useCases: [...new Set([...intent.useCases, ...NEED_USECASES[need].all])] }, need, pool)
        .filter((m) => near.includes(categories.find((c) => c.slug === m.tool.category)?.need as NeedId));
    }
    if (!ranked.length) { noMatch.push(need); return; }
    if (i === 0) results = ranked.slice(0, top);
    const best = ranked[0];
    // One tool that covers two needs (e.g. banking + payments) appears once, not as a duplicate subscription.
    const existing = stack.find((s) => s.match.tool.slug === best.tool.slug);
    if (existing) existing.needs.push(need);
    else stack.push({ needs: [need], purpose: NEED_LABELS[need], match: best });
  });

  // Complementary tools recommended alongside the best match (e.g. Apollo → Pipedrive).
  const seen = new Set([...results, ...stack.map((s) => s.match)].map((m) => m.tool.slug));
  // Ranked by match score (editorial order only breaks ties), one per need, so a weaker tool is never
  // suggested ahead of a stronger one for the same job.
  const candidates: Match[] = [];
  for (const slug of results[0] ? profileOf(results[0].tool).complements : []) {
    const t = getTool(slug);
    if (!t || seen.has(slug) || !pool.includes(t)) continue;
    const need = needOfTool(t);
    if (!need || isExcluded(t, intent, need)) continue;
    candidates.push(build(t, intent, need));
  }
  const complements: Match[] = [];
  for (const m of candidates.map((m, i) => ({ m, i })).sort((a, b) => b.m.score.total - a.m.score.total || a.i - b.i).map((x) => x.m)) {
    if (complements.some((c) => c.need === m.need)) continue;
    complements.push(m);
    if (complements.length === 2) break;
  }

  const situation = intent.origin || intent.residence || intent.usAddress || intent.businessType;
  const unavailable = primary && situation
    ? pool.filter((t) => isIneligible(t, intent) && fitsNeed(t, intent, primary))
      .map((t) => ({ slug: t.slug, name: t.name, reason: (bankingIneligible(t, intent) ?? "country") as MatchResult["unavailable"][number]["reason"] }))
    : [];

  return { primary, results, stack, complements, noMatch, unavailable };
}
