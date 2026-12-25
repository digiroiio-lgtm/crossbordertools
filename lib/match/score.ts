import { PROVIDER_COSTS } from "@/data/formation-costs";
import { BANKING_CATEGORIES, BANKING_WEIGHTS, bankingCriteria, bankingIneligible, usesBankingScore } from "./banking-score";
import { ADDED_COUNTRIES, COUNTRY_CHECKS, EU_MEMBERS } from "@/data/country-checks";
import { profiles } from "@/data/profiles";
import type { CompanySize, NeedId, Region, Tool, ToolProfile, UseCase, VerifyLevel } from "@/data/types";
import type { Intent } from "./intent";
import { NEED_USECASES, REGION_LABELS } from "./vocab";

/**
 * Tool Match Score™ — 100 points, rule-based and auditable.
 * Inputs are the user's intent and the tool's matching profile ONLY.
 * Affiliate commission is never read here (enforced by a unit test).
 */
export const BLOCKED_CAP = 55;
export const WEIGHTS = { core: 30, budget: 15, market: 15, features: 10, size: 10, integrations: 5, ease: 5, scalability: 5, reliability: 5 } as const;

/** "na": the user didn't give this, so it is neither good nor bad (same points for every tool). */
export type Status = "good" | "ok" | "check" | "poor" | "na";
export interface Criterion { key: keyof typeof WEIGHTS | keyof typeof BANKING_WEIGHTS; label: string; weight: number; points: number; status: Status; note: string }
export interface ScoreResult { total: number; label: MatchLabel; breakdown: Criterion[]; covered: UseCase[]; missing: UseCase[]; conditional: boolean }
export type MatchLabel = "Exceptional Match" | "Excellent Match" | "Strong Match" | "Good Match" | "Partial Match" | "Low Match";

export const labelFor = (s: number): MatchLabel =>
  s >= 95 ? "Exceptional Match" : s >= 90 ? "Excellent Match" : s >= 80 ? "Strong Match" : s >= 70 ? "Good Match" : s >= 60 ? "Partial Match" : "Low Match";

export const profileOf = (tool: Tool): ToolProfile => {
  const p = profiles[tool.slug];
  if (!p) throw new Error(`Missing matching profile for ${tool.slug}`);
  return p;
};

/** The use-cases the user needs for this need (explicit, or the sensible default). */
export function requestedFor(need: NeedId, intent: Intent): UseCase[] {
  const own = intent.useCases.filter((u) => NEED_USECASES[need].all.includes(u));
  return own.length ? own : [NEED_USECASES[need].default];
}

const status = (ratio: number): Status => (ratio >= 0.9 ? "good" : ratio >= 0.6 ? "ok" : ratio > 0 ? "check" : "poor");
const sizeOf = (n: number): CompanySize => (n <= 1 ? "solo" : n <= 10 ? "small" : n <= 250 ? "mid" : "large");
const SIZES: CompanySize[] = ["solo", "small", "mid", "large"];

function marketFit(tool: Tool, t: Region): number {
  const r = tool.regions;
  if (r.includes(t)) return 1;
  if (EU_MEMBERS.includes(t) && r.includes("EU")) return 1;
  if (t === "EU" && r.includes("DE")) return 0.85;
  if (t === "GLOBAL") return r.length >= 3 ? 0.7 : 0.4;
  if (r.includes("GLOBAL")) return 0.8;
  return 0;
}

export function matchScore(tool: Tool, intent: Intent, need: NeedId): ScoreResult {
  const p = profileOf(tool);
  const req = requestedFor(need, intent);
  const covered = req.filter((u) => p.useCases.includes(u));
  const missing = req.filter((u) => !p.useCases.includes(u));
  const coverage = covered.length / req.length;
  const bt = intent.businessType;
  const btFits = !bt || tool.businessTypes === "all" || tool.businessTypes.includes(bt);
  const out: Criterion[] = [];
  let conditional = false;

  // Accounts & payments: eligibility-first criteria (company country, founder residence, address, model, costs…).
  if (usesBankingScore(need, req)) {
    const crit = bankingCriteria(tool, intent, (t, i) => {
      const region = i.origin ?? (i.useCases.includes("us-llc") || i.usState ? "US" : undefined);
      return region ? { status: companyCountry(t, region).status } : { status: "na" };
    });
    const wanted = intent.integrations;
    const iRatio = wanted.length ? wanted.filter((i) => p.integrations.includes(i)).length / wanted.length : 1;
    crit.push({ key: "integrations", label: "Integrations", weight: BANKING_WEIGHTS.integrations, points: BANKING_WEIGHTS.integrations * (wanted.length ? iRatio : 0.7),
      status: wanted.length ? status(iRatio) : "na", note: wanted.length ? `Connects with ${wanted.filter((i) => p.integrations.includes(i)).length} of ${wanted.length} tools you use` : "No specific integrations requested" });
    if (coverage < 1) crit.forEach((c) => { c.points *= 0.5 + 0.5 * coverage; });
    const rounded = crit.map((c) => ({ ...c, points: Math.round(c.points * 10) / 10 }));
    const blockedB = isBlockedFor(tool, intent);
    const totalB = Math.max(0, Math.min(blockedB ? BLOCKED_CAP : 100, Math.round(rounded.reduce((a, c) => a + c.points, 0))));
    return { total: totalB, label: labelFor(totalB), breakdown: rounded, covered, missing, conditional: rounded.some((c) => c.status === "check") };
  }

  // 1. Core need (30)
  // A tool built only for some business types loses a little when we don't know the user's type.
  const btFactor = !btFits ? 0.75 : !bt && tool.businessTypes !== "all" ? 0.9 : 1;
  const core = WEIGHTS.core * coverage * btFactor;
  out.push({ key: "core", label: "Core need", weight: 30, points: core, status: status(core / 30),
    note: coverage === 1 ? (btFits ? "Does exactly what you asked for" : "Does what you asked, but isn't built for your business type") : `Covers ${covered.length} of ${req.length} things you need` });

  // 2. Budget (15) — never assume an unverified price fits.
  let budget: number, bNote: string, bStatus: Status;
  const verifiedPrice = p.verification.pricing === "verified" && p.pricing.fromMonthlyUsd !== undefined;
  if (intent.budgetUsd === undefined) { budget = 12; bNote = "No budget given"; bStatus = "na"; }
  else if (intent.budgetUsd === null) { budget = 15; bNote = "Flexible budget"; bStatus = "good"; }
  else if (verifiedPrice) {
    const price = p.pricing.fromMonthlyUsd!;
    if (price > intent.budgetUsd && p.pricing.model === "free-plan") {
      // fromMonthlyUsd is the cheapest *paid* plan; the verified free plan still fits any budget.
      budget = 12; bNote = `Free plan fits your budget; paid plans from $${price}/month`; bStatus = status(budget / 15);
    } else {
      budget = price <= intent.budgetUsd ? 15 : Math.max(0, 15 * (intent.budgetUsd / price));
      bNote = price <= intent.budgetUsd ? "Starting price fits your budget" : "Starting price is above your budget"; bStatus = status(budget / 15);
    }
  } else {
    conditional = true;
    const m = p.pricing.model;
    [budget, bNote] = m === "free-plan" ? [12, "Free plan available — paid tiers need checking"]
      : m === "no-monthly-fee" ? [12, "No monthly fee — transaction fees apply"]
      : m === "usage" ? [9, "Pay-as-you-go — check fees for your volume"]
      : m === "quote" ? [intent.budgetUsd < 100 ? 5 : 8, "Priced by quote — confirm it fits"]
      : [7, "Plan price not verified yet — check before buying"];
    bStatus = "check";
  }
  out.push({ key: "budget", label: "Budget fit", weight: 15, points: budget, status: bStatus, note: bNote });

  // 3. Country & market (15)
  const markets = intent.targets.length ? intent.targets : intent.origin ? [intent.origin] : [];
  // No market given: tools that work in many countries fit a little better than single-country ones.
  const reach = tool.regions.includes("GLOBAL") || tool.regions.length >= 3 ? 0.8 : tool.regions.length === 2 ? 0.7 : 0.6;
  const mFit = markets.length ? markets.reduce((a, t) => a + marketFit(tool, t), 0) / markets.length : reach;
  const blocked = isBlockedFor(tool, intent);
  const market = WEIGHTS.market * mFit * (blocked ? 0.3 : 1);
  out.push({ key: "market", label: "Country & market", weight: 15, points: market, status: blocked ? "poor" : markets.length ? status(mFit) : "na",
    note: blocked ? `Not available to companies registered in ${REGION_LABELS[intent.origin!]} — total capped at ${BLOCKED_CAP}` : !markets.length ? "No target market given" : mFit >= 1 ? "Serves your target market" : mFit >= 0.8 ? "Works internationally — confirm local coverage" : mFit > 0 ? "Limited coverage in your target market" : "Doesn't serve your target market" });
  if (markets.length && p.verification.countries !== "verified") conditional = conditional || mFit < 1;

  // 4. Required features (10)
  const must = intent.mustHaves;
  const fRatio = must.length ? must.filter((u) => p.useCases.includes(u)).length / must.length : coverage;
  out.push({ key: "features", label: "Required features", weight: 10, points: 10 * fRatio, status: status(fRatio),
    note: must.length ? `${must.filter((u) => p.useCases.includes(u)).length} of ${must.length} must-have features` : "Matches the features you described" });

  // 5. Company size (10)
  const size = intent.teamSize !== undefined ? sizeOf(intent.teamSize) : intent.businessType === "freelancing" ? "solo" : undefined;
  let sz: number;
  if (!size) sz = 8;
  else if (p.companySizes.includes(size)) sz = 10;
  else sz = p.companySizes.some((s) => Math.abs(SIZES.indexOf(s) - SIZES.indexOf(size)) === 1) ? 5 : 0;
  out.push({ key: "size", label: "Company size fit", weight: 10, points: sz, status: size ? status(sz / 10) : "na",
    note: !size ? "Team size not given" : sz === 10 ? "Built for companies your size" : sz === 5 ? "Usually used by slightly different-sized teams" : "Aimed at a different company size" });

  // 6. Integrations (5)
  const wanted = intent.integrations.filter((i) => i !== "whatsapp" || !p.useCases.includes("whatsapp"));
  const iRatio = wanted.length ? wanted.filter((i) => p.integrations.includes(i)).length / wanted.length : 1;
  out.push({ key: "integrations", label: "Integrations", weight: 5, points: 5 * iRatio, status: wanted.length ? status(iRatio) : "na",
    note: wanted.length ? `Connects with ${wanted.filter((i) => p.integrations.includes(i)).length} of ${wanted.length} tools you use` : "No specific integrations requested" });

  // 7–9. Editorial ratings
  out.push({ key: "ease", label: "Ease of setup", weight: 5, points: p.ease, status: status(p.ease / 5), note: `${p.ease}/5 editorial rating` });
  out.push({ key: "scalability", label: "Scalability", weight: 5, points: p.scalability, status: status(p.scalability / 5), note: `${p.scalability}/5 editorial rating` });
  out.push({ key: "reliability", label: "Reliability & support", weight: 5, points: p.support, status: status(p.support / 5), note: `${p.support}/5 editorial rating` });

  const rounded = out.map((c) => ({ ...c, points: Math.round(c.points * 10) / 10 }));
  // Restriction reported but not fully verified: keep it visible, capped at "Low Match". Verified restrictions are excluded (isIneligible).
  const total = Math.max(0, Math.min(blocked ? BLOCKED_CAP : 100, Math.round(rounded.reduce((a, c) => a + c.points, 0))));
  return { total, label: labelFor(total), breakdown: rounded, covered, missing, conditional };
}

/** The user's company is registered somewhere this tool does not accept. */
export function isBlockedFor(tool: Tool, intent: Intent): boolean {
  return !!intent.origin && companyCountry(tool, intent.origin).status === "blocked";
}

/** Blocked AND the country restriction is verified: the company definitely can't sign up, so the tool is not recommended. */
export function isIneligible(tool: Tool, intent: Intent): boolean {
  // A US LLC's bank looks at where the founder lives: a verified exclusion removes the bank.
  if (bankingIneligible(tool, intent)) return true;
  if (!intent.origin) return false;
  const c = companyCountry(tool, intent.origin);
  return c.status === "blocked" && c.verified;
}

export type CountryStatus = "accepts" | "blocked" | "unknown";

/**
 * Does this tool take companies registered in `region`? Uses the tool's verified country data, plus the
 * per-country checks for the countries added later (data/country-checks.ts). Unknown is never treated as "accepts".
 */
export function companyCountry(tool: Tool, region: Region): { status: CountryStatus; verified: boolean } {
  const p = profileOf(tool);
  const verified = p.verification.countries === "verified";
  const blockedList = p.notForCompaniesIn ?? [];
  if (ADDED_COUNTRIES.includes(region)) {
    const check = COUNTRY_CHECKS[tool.slug];
    if (check?.accepts.includes(region)) return { status: "accepts", verified: true };
    if (check?.rejects.includes(region)) return { status: "blocked", verified: true };
    if (EU_MEMBERS.includes(region)) {
      if (blockedList.includes("EU")) return { status: "blocked", verified };
      if (verified && (tool.regions.includes("EU") || tool.regions.includes("GLOBAL"))) return { status: "accepts", verified };
    }
    return { status: "unknown", verified: false };
  }
  if (blockedList.includes(region)) return { status: "blocked", verified };
  const listed = tool.regions.includes(region) || tool.regions.includes("GLOBAL") || (region === "DE" && tool.regions.includes("EU"));
  return verified && listed ? { status: "accepts", verified } : { status: "unknown", verified: false };
}

/** The tool fits the need, ignoring company-country eligibility. */
export function fitsNeed(tool: Tool, intent: Intent, need: NeedId): boolean {
  const p = profileOf(tool);
  if (!requestedFor(need, intent).some((u) => p.useCases.includes(u))) return false;
  const markets = intent.targets.length ? intent.targets : [];
  return !(markets.length > 0 && markets.every((t) => marketFit(tool, t) === 0));
}

/** True when a tool should not be shown at all for this need. */
export function isExcluded(tool: Tool, intent: Intent, need: NeedId): boolean {
  if (isIneligible(tool, intent)) return true;
  // Accounts & payments are ranked among account and payment providers only (not website builders that also take payments).
  if (usesBankingScore(need, requestedFor(need, intent)) && !BANKING_CATEGORIES.includes(tool.category)) return true;
  // A formation service that doesn't file in the chosen state (e.g. Stripe Atlas outside Delaware).
  const pc = intent.usState && need === "formation" ? PROVIDER_COSTS.find((p) => p.slug === tool.slug) : undefined;
  if (pc && pc.states !== "all" && !pc.states.includes(intent.usState!)) return true;
  const p = profileOf(tool);
  if (!requestedFor(need, intent).some((u) => p.useCases.includes(u))) return true;
  const markets = intent.targets.length ? intent.targets : [];
  return markets.length > 0 && markets.every((t) => marketFit(tool, t) === 0);
}

export type Confidence = "High" | "Medium" | "Low";
const VPTS: Record<VerifyLevel, number> = { verified: 2, partial: 1, pending: 0, outdated: 0 };
const VTXT: Record<VerifyLevel, string> = { verified: "verified", partial: "partly verified", pending: "not yet verified", outdated: "needs re-checking" };

export function dataConfidence(tool: Tool): { level: Confidence; checks: { ok: boolean; text: string }[] } {
  const v = profileOf(tool).verification;
  const pts = VPTS[v.features] + VPTS[v.countries] + VPTS[v.pricing] + VPTS[v.integrations];
  return {
    level: pts >= 6 ? "High" : pts >= 2 ? "Medium" : "Low",
    checks: [
      { ok: v.features === "verified", text: `Core features ${VTXT[v.features]}` },
      { ok: v.countries === "verified", text: `Country availability ${VTXT[v.countries]}` },
      { ok: v.pricing === "verified", text: profileOf(tool).pricing.model === "quote" ? "Final pricing requires a quote" : `Pricing ${VTXT[v.pricing]}` },
      { ok: v.integrations === "verified", text: `Integrations ${VTXT[v.integrations]}` },
    ],
  };
}
