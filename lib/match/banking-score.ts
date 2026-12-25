import type { NeedId, Tool } from "@/data/types";
import { bankRules, founderEligibility, addressFit, modelBlocked, payoutNetworks } from "@/data/banking-eligibility";
import type { Intent } from "./intent";
import type { Criterion, Status } from "./score";
import { REGION_LABELS } from "./vocab";

/**
 * Accounts & payments score (100): who may open the account comes first. Each criterion is verified fit = full,
 * not given = neutral (same for every tool), data unknown = partial "check", verified fail = 0 — and a verified
 * fail on a mandatory criterion removes the tool entirely (see bankingIneligible).
 */
export const BANKING_WEIGHTS = { companyCountry: 20, residence: 20, address: 15, model: 15, costs: 10, affiliate: 10, fx: 5, integrations: 5 } as const;
export const BANKING_NEEDS: NeedId[] = ["banking", "payments"];
export const BANKING_CATEGORIES = ["business-banking", "international-payments", "sales-tax-vat"];
const SPEND_JOBS = ["corporate-cards", "receipts"];
/** Eligibility-first scoring is for opening accounts and taking payments — not for company cards and expenses. */
export const usesBankingScore = (need: NeedId, requested: string[]) => BANKING_NEEDS.includes(need) && !requested.some((u) => SPEND_JOBS.includes(u));

const NEUTRAL = 0.7; // not given: same share for every tool, so it never changes the order
const UNKNOWN = 0.5; // we couldn't confirm it: never counts as a fit

type CountryFn = (tool: Tool, intent: Intent) => { status: "accepts" | "blocked" | "unknown" | "na"; label?: string };

/** Company registered in the US when the user is forming a US LLC. */
const companyRegion = (intent: Intent) => intent.origin ?? (intent.useCases.includes("us-llc") || intent.usState ? "US" : undefined);

export function bankingCriteria(tool: Tool, intent: Intent, countryOf: CountryFn): Criterion[] {
  const out: Criterion[] = [];
  const push = (key: keyof typeof BANKING_WEIGHTS, label: string, ratio: number, status: Status, note: string) =>
    out.push({ key, label, weight: BANKING_WEIGHTS[key], points: BANKING_WEIGHTS[key] * ratio, status, note });

  // 1. Company country (20)
  const cc = countryOf(tool, intent);
  const region = companyRegion(intent);
  if (cc.status === "na") push("companyCountry", "Company country", NEUTRAL, "na", "Company country not given");
  else push("companyCountry", "Company country", cc.status === "accepts" ? 1 : cc.status === "blocked" ? 0 : UNKNOWN,
    cc.status === "accepts" ? "good" : cc.status === "blocked" ? "poor" : "check",
    cc.status === "accepts" ? `Accepts companies registered in ${REGION_LABELS[region!]}` : cc.status === "blocked" ? `Doesn't accept companies registered in ${REGION_LABELS[region!]}` : `Not confirmed for companies registered in ${REGION_LABELS[region!]}`);

  // 2. Founder residence (20)
  if (!intent.residence) push("residence", "Founder's country of residence", NEUTRAL, "na", "Where the owners live not given");
  else {
    const f = founderEligibility(tool.slug, intent.residence);
    const where = REGION_LABELS[intent.residence];
    push("residence", "Founder's country of residence", f.status === "accepts" ? 1 : f.status === "limited" ? 0.5 : f.status === "blocked" ? 0 : UNKNOWN,
      f.status === "accepts" ? "good" : f.status === "blocked" ? "poor" : "check",
      f.status === "accepts" ? `Opens accounts for owners living in ${where}` : f.status === "limited" ? `${f.note ?? "Limited"} (${where})` : f.status === "blocked" ? `Doesn't accept owners living in ${where}` : `Not confirmed for owners living in ${where} — ask before applying`);
  }

  // 3. Physical address (15)
  const a = addressFit(tool.slug, intent);
  if (a.status === "na") push("address", "Business address", NEUTRAL, "na", "Whether you have a physical US address not given");
  else push("address", "Business address", a.status === "fits" ? 1 : a.status === "fails" ? 0 : UNKNOWN, a.status === "fits" ? "good" : a.status === "fails" ? "poor" : "check", a.note);

  // 4. Business model (15)
  const bt = intent.businessType;
  if (!bt) push("model", "Business model", NEUTRAL, "na", "Business model not given");
  else {
    const m = modelBlocked(tool.slug, bt);
    push("model", "Business model", m === "blocked" ? 0 : m === "allowed" ? 1 : UNKNOWN, m === "blocked" ? "poor" : m === "allowed" ? "good" : "check",
      m === "blocked" ? "Its restricted-business rules exclude this model" : m === "allowed" ? "Not on its restricted-business list" : "Restricted-business rules not checked for this model");
  }

  // 5. Transaction costs (10): no monthly fee and free incoming USD = full.
  const c = bankRules(tool.slug)?.costs;
  if (!c) push("costs", "Transaction costs", UNKNOWN, "check", "Fees not verified yet");
  else {
    const r = (c.monthlyUsd === 0 ? 0.5 : c.monthlyUsd <= 15 ? 0.3 : 0.1) + (c.incomingFree === true ? 0.5 : c.incomingFree === null ? 0.25 : 0.1);
    push("costs", "Transaction costs", r, r >= 0.9 ? "good" : r >= 0.6 ? "ok" : "check", c.note);
  }

  // 6. Affiliate payouts (10): only when the business earns affiliate commissions.
  if (bt !== "affiliate" && !/affiliate (payout|commission|income)/.test(intent.query.toLowerCase())) push("affiliate", "Affiliate payouts", NEUTRAL, "na", "Not an affiliate business");
  else {
    const nets = payoutNetworks(tool.slug);
    push("affiliate", "Affiliate payouts", nets.length >= 3 ? 1 : nets.length ? 0.6 : UNKNOWN, nets.length >= 3 ? "good" : nets.length ? "ok" : "check",
      nets.length ? `Affiliate networks that can pay into it: ${nets.join(", ")}` : "No affiliate network confirmed to pay into it");
  }

  // 7. Currencies & FX (5)
  const fx = bankRules(tool.slug)?.fx;
  push("fx", "Currencies & FX", fx === "multi" ? 1 : fx === "usd" ? 0.5 : UNKNOWN, fx === "multi" ? "good" : fx === "usd" ? "ok" : "check",
    fx === "multi" ? "Holds and converts several currencies" : fx === "usd" ? "USD account; conversion costs extra" : "Currency support not verified");

  return out;
}

/** A verified fail on a mandatory criterion (company country is handled by isIneligible). */
export function bankingIneligible(tool: Tool, intent: Intent): string | undefined {
  if (intent.residence && founderEligibility(tool.slug, intent.residence).status === "blocked") return "residence";
  if (addressFit(tool.slug, intent).status === "fails") return "address";
  if (intent.businessType && modelBlocked(tool.slug, intent.businessType) === "blocked") return "model";
  return undefined;
}
