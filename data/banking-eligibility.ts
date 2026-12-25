import type { BusinessType, Region } from "./types";
import type { Intent } from "@/lib/match/intent";

/**
 * Who may open an account or payment profile, from each provider's own help, terms and pricing pages.
 * Anything not confirmed there is left out, so it reads as "not confirmed" — never as a fit.
 */
export const BANKING_CHECKED = "2026-12-25";

/**
 * Can a founder living in `residence` open a business account for a US LLC? From each bank's own help pages.
 * "blocked" = the bank's published rules exclude that country of residence. Unlisted = not verified.
 */
export interface FounderCheck { blocked: Region[]; limited?: { regions: Region[]; note: string; noteDe: string }; accepts?: Region[]; source: string }
export const FOUNDER_CHECKS: Record<string, FounderCheck> = {
  mercury: { blocked: ["NG", "PK"], accepts: ["TR", "UK", "DE", "AE", "IN", "BR", "ES", "FR", "NL", "PL", "SG", "MX"], // Croatia, Latvia etc. are blocked too but aren't regions we ask about
    source: "https://support.mercury.com/hc/en-us/articles/28771710754580-Prohibited-countries" },
  "wise-business": { blocked: [], limited: { regions: ["TR", "AE", "NG", "PK"], note: "No USD account details for founders living there", noteDe: "Keine USD-Kontodaten für Gründer mit Wohnsitz dort" },
    source: "https://wise.com/help/articles/2810318" },
  "revolut-business": { blocked: ["TR", "NG", "PK"], accepts: ["UK", "DE", "ES", "FR", "NL", "PL", "AE", "IN", "BR", "SG", "MX"],
    source: "https://help.revolut.com/en-US/business/help/setting-up-an-account/is-my-business-eligible/what-country-of-residence-is-eligible-to-open-a-revolut-business-account/" },
};

export type FounderStatus = "accepts" | "blocked" | "limited" | "unknown";
export function founderEligibility(slug: string, residence: Region, de = false): { status: FounderStatus; note?: string; source?: string } {
  const c = FOUNDER_CHECKS[slug];
  if (!c) return { status: "unknown" };
  if (c.blocked.includes(residence)) return { status: "blocked", source: c.source };
  if (c.limited?.regions.includes(residence)) return { status: "limited", note: de ? c.limited.noteDe : c.limited.note, source: c.source };
  if (c.accepts?.includes(residence)) return { status: "accepts", source: c.source };
  return { status: "unknown", source: c.source };
}

/** Which business address the user can give: a real US office, the founder's home/office abroad, or only a registered-agent address. */
export type UserAddress = "us-physical" | "abroad" | "agent";
type Fit = "fits" | "fails" | "unknown";
export interface BankRule {
  /** Address rule per user situation (from the provider's onboarding pages); missing = not confirmed. */
  address?: { rule: Partial<Record<UserAddress, Fit | "if-new-or-ecommerce">>; source: string };
  /** Business models its restricted list excludes; `checked` = models confirmed not on the list. */
  models?: { blocked: BusinessType[]; checked: BusinessType[]; source: string };
  /** incomingFree: null = not confirmed. */
  costs?: { monthlyUsd: number; incomingFree: boolean | null; note: string; source: string };
  fx?: "multi" | "usd";
  /** Payout rails it can receive, matched against the affiliate networks' payout options. */
  receives?: Rail[];
}
export type Rail = "ach" | "wire" | "bank" | "paypal" | "stripe" | "wise";
const CHECKED_MODELS: BusinessType[] = ["saas", "ecommerce", "agency", "consulting", "digital-products", "affiliate"];
const WITHOUT = (bt: BusinessType) => CHECKED_MODELS.filter((m) => m !== bt);

export const BANK_RULES: Record<string, BankRule> = {
  mercury: {
    address: { rule: { "us-physical": "fits", abroad: "fits", agent: "fails" }, source: "https://support.mercury.com/hc/en-us/articles/28770467511060-Eligibility-and-requirements-for-opening-a-Mercury-account" },
    models: { blocked: [], checked: CHECKED_MODELS, source: "https://support.mercury.com/hc/en-us/articles/28770467511060-Eligibility-and-requirements-for-opening-a-Mercury-account" },
    costs: { monthlyUsd: 0, incomingFree: true, note: "$0/month; receiving ACH and domestic wires is free", source: "https://mercury.com/pricing" },
    fx: "usd", receives: ["ach", "wire", "bank"],
  },
  airwallex: {
    address: { rule: { "us-physical": "fits", agent: "if-new-or-ecommerce" }, source: "https://help.airwallex.com/hc/en-gb/articles/4419267227417" },
    models: { blocked: [], checked: CHECKED_MODELS, source: "https://help.airwallex.com/hc/en-gb/articles/4410623274905-Unsupported-Industries" },
    costs: { monthlyUsd: 29, incomingFree: null, note: "$0/month with a $10k balance, otherwise $29; domestic USD transfers free to send; FX 0.5% above interbank", source: "https://www.airwallex.com/us/pricing" },
    fx: "multi", receives: ["ach", "wire", "bank"],
  },
  "wise-business": {
    address: { rule: { "us-physical": "fits", agent: "fails" }, source: "https://wise.com/help/articles/2953878/how-do-i-verify-my-us-business" },
    // "Referral marketing" is not supported and isn't defined, so affiliate stays unconfirmed.
    models: { blocked: [], checked: WITHOUT("affiliate"), source: "https://wise.com/us/legal/acceptable-use-policy" },
    costs: { monthlyUsd: 0, incomingFree: true, note: "No monthly fee; $31 one-time for account details; receiving domestic USD free, wires $6.11", source: "https://wise.com/us/pricing/business" },
    fx: "multi", receives: ["ach", "wire", "bank", "wise"],
  },
  payoneer: {
    address: { rule: { "us-physical": "fits" }, source: "https://payoneer.custhelp.com/app/answers/detail/a_id/32551" },
    models: { blocked: [], checked: CHECKED_MODELS, source: "https://www.payoneer.com/legal/restricted-businesses/" },
    costs: { monthlyUsd: 0, incomingFree: null, note: "No monthly fee ($29.95/year if under $6,000 received); local-currency receiving free, otherwise 1%", source: "https://www.payoneer.com/pricing/" },
    fx: "multi", receives: ["ach", "bank"],
  },
  "revolut-business": {
    address: { rule: { "us-physical": "fits", abroad: "fails", agent: "fails" }, source: "https://www.revolut.com/en-US/business/business-resources-onboarding-guide/" },
    models: { blocked: [], checked: CHECKED_MODELS, source: "https://help.revolut.com/business/help/setting-up-an-account/is-my-business-eligible/what-industries-are-not-supported/" },
    costs: { monthlyUsd: 10, incomingFree: null, note: "Basic $10/month; 10 free local transfers; FX 0.6% after $1,000", source: "https://www.revolut.com/en-US/legal/business-basic-fees/" },
    fx: "multi", receives: ["ach", "wire", "bank"],
  },
  stripe: {
    address: { rule: { "us-physical": "fits" }, source: "https://support.stripe.com/questions/requirements-for-having-a-us-stripe-account" },
    // "Sales of online traffic or engagement" is prohibited; ordinary affiliate marketing isn't named, so it stays unconfirmed.
    models: { blocked: [], checked: WITHOUT("affiliate"), source: "https://stripe.com/legal/restricted-businesses" },
    fx: "usd", receives: ["stripe"],
  },
};
export const bankRules = (slug: string): BankRule | undefined => BANK_RULES[slug];

/** Payout options each affiliate network offers its partners (network help pages, 2026-12-25). */
export const NETWORK_PAYOUTS: Record<string, { rails: Rail[]; source: string }> = {
  PartnerStack: { rails: ["paypal", "stripe", "bank"], source: "https://support.partnerstack.com/hc/en-us/articles/360009377934-Configuring-payout-providers" },
  Impact: { rails: ["ach", "wire", "paypal"], source: "https://help.impact.com/partner/what-would-you-like-to-learn-about/platform-features/finance/payments-withdrawals-and-balance/payout-setup/withdraw-funds-to-your-bank-account" },
  Reditus: { rails: ["paypal", "wise"], source: "https://getreditus.com/help/how-do-affiliate-pay-outs-work" },
  Dub: { rails: ["bank", "paypal"], source: "https://dub.co/help/article/receiving-payouts" },
};

export function payoutNetworks(slug: string): string[] {
  const r = BANK_RULES[slug]?.receives ?? [];
  return Object.entries(NETWORK_PAYOUTS).filter(([, n]) => n.rails.some((m) => r.includes(m))).map(([name]) => name);
}

/** Does the user's address situation meet the provider's address rule? */
export function addressFit(slug: string, intent: Intent): { status: Fit | "na"; note: string } {
  if (!intent.usAddress) return { status: "na", note: "" };
  const rule = BANK_RULES[slug]?.address?.rule[intent.usAddress];
  if (!rule) return { status: "unknown", note: "Address rules not confirmed for your situation" };
  if (rule === "if-new-or-ecommerce") {
    const fresh = intent.needs.includes("formation") || !!intent.usState || intent.companyNew === true || intent.businessType === "ecommerce";
    return fresh ? { status: "fits", note: "A registered-agent address is accepted for companies in their first year or e-commerce" }
      : { status: "fails", note: "A registered-agent address is accepted only in the company's first year or for e-commerce" };
  }
  if (rule === "fits") return { status: "fits", note: "Your address situation meets its rules" };
  return { status: "fails", note: intent.usAddress === "agent" ? "Doesn't accept a registered-agent address as your business address" : "Needs an operating address in the US" };
}

export function modelBlocked(slug: string, bt: BusinessType): "blocked" | "allowed" | "unknown" {
  const m = BANK_RULES[slug]?.models;
  if (!m) return "unknown";
  return m.blocked.includes(bt) ? "blocked" : m.checked.includes(bt) ? "allowed" : "unknown";
}
