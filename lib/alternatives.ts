import { getTool } from "@/data/tools";
import type { NeedId, Tool, UseCase } from "@/data/types";
import { parseIntent } from "@/lib/match/intent";
import { rankForNeed, type Match } from "@/lib/match/match";
import { profileOf } from "@/lib/match/score";
import { NEED_LABELS, REGION_LABELS } from "@/lib/match/vocab";

/**
 * Well-known tools people search alternatives for, with the job they are compared on.
 * `also`: alternatives must cover these too (a Shopify alternative must take payments).
 * A page is built only if at least 3 good alternatives exist.
 */
export const ALTERNATIVE_BASES: { slug: string; need: NeedId; useCases: UseCase[]; also?: UseCase[]; exclude?: string[] }[] = [
  { slug: "shopify", need: "website", useCases: ["website", "receive-payments"], also: ["receive-payments"] },
  { slug: "hubspot", need: "crm", useCases: ["sales-crm"] },
  { slug: "sensor-tower", need: "marketing", useCases: ["app-intelligence"] },
  { slug: "quickbooks", need: "accounting", useCases: ["bookkeeping", "invoicing"], exclude: ["revolut-business"] },
  { slug: "xero", need: "accounting", useCases: ["bookkeeping", "invoicing"], exclude: ["revolut-business"] },
  { slug: "deel", need: "hiring", useCases: ["eor", "contractors"] },
  { slug: "wise-business", need: "banking", useCases: ["multi-currency"], exclude: ["zoho-books", "joiin"] },
  { slug: "airwallex", need: "banking", useCases: ["multi-currency"], also: ["multi-currency"], exclude: ["zoho-books", "joiin"] },
  { slug: "brevo", need: "marketing", useCases: ["email-marketing"], exclude: ["leadpages", "sintra"] },
  { slug: "activecampaign", need: "marketing", useCases: ["email-marketing"], exclude: ["leadpages", "sintra"] },
  { slug: "hootsuite", need: "marketing", useCases: ["social-media"] },
  { slug: "semrush", need: "marketing", useCases: ["seo"] },
  { slug: "apollo", need: "leads", useCases: ["contact-data", "email-outreach"] },
  { slug: "wix", need: "website", useCases: ["website"], exclude: ["termly", "leadpages", "replo"] },
  { slug: "gusto", need: "hiring", useCases: ["payroll"], exclude: ["sage"] },
  { slug: "payoneer", need: "payments", useCases: ["multi-currency", "payouts"] },
  { slug: "revolut-business", need: "banking", useCases: ["business-account"] },
  { slug: "lemlist", need: "leads", useCases: ["email-outreach", "email-deliverability"] },
  { slug: "instantly", need: "leads", useCases: ["email-outreach", "email-deliverability"] },
  { slug: "hubstaff", need: "productivity", useCases: ["time-tracking"], exclude: ["leavo", "timetastic"] },
  { slug: "activtrak", need: "productivity", useCases: ["time-tracking"], exclude: ["leavo", "timetastic"] },
  { slug: "weglot", need: "website", useCases: ["localization"], exclude: ["edesk", "framer", "durable"] },
  { slug: "ramp", need: "banking", useCases: ["corporate-cards", "receipts"] },
  { slug: "avalara", need: "accounting", useCases: ["vat-tax"], exclude: ["zoho-books", "xero", "quickbooks", "sage", "kick", "billingnow"] },
  { slug: "bamboohr", need: "hiring", useCases: ["payroll"], exclude: ["deel", "remote", "oyster", "papaya-global", "hubstaff", "time-doctor", "remotepeople", "sage"] },
];
export const MIN_ALTERNATIVES = 3;
const MIN_SCORE = 75;
// Account and payment scores start lower when nothing is known about the user (eligibility criteria are neutral).
const MIN_SCORE_BANKING = 60;
const MAX_ALTERNATIVES = 8;

export interface Alternatives { base: Tool; needLabel: string; useCases: UseCase[]; alts: Match[]; reviewedAt?: string }

/** Tools that do the same job as `slug`, ranked by Tool Match Score (never commission). */
export function alternativesFor(slug: string): Alternatives | undefined {
  const base = getTool(slug);
  const cfg = ALTERNATIVE_BASES.find((b) => b.slug === slug);
  if (!base || !cfg) return undefined;
  const intent = { ...parseIntent(""), query: `${base.name} alternatives`, needs: [cfg.need], useCases: cfg.useCases, specificNeeds: [cfg.need] };
  const alts = rankForNeed(intent, cfg.need)
    .filter((m) => m.tool.slug !== slug && !cfg.exclude?.includes(m.tool.slug) && m.score.total >= (m.score.breakdown.some((c) => c.key === "companyCountry") ? MIN_SCORE_BANKING : MIN_SCORE))
    .filter((m) => (cfg.also ?? []).every((u) => profileOf(m.tool).useCases.includes(u)))
    .slice(0, MAX_ALTERNATIVES);
  const reviewedAt = [base, ...alts.map((m) => m.tool)].map((t) => profileOf(t).verification.checkedAt).filter(Boolean).sort().at(-1);
  return { base, needLabel: NEED_LABELS[cfg.need], useCases: cfg.useCases, alts, reviewedAt };
}

export const alternativePages = () =>
  ALTERNATIVE_BASES.map((b) => alternativesFor(b.slug)).filter((a): a is Alternatives => !!a && a.alts.length >= MIN_ALTERNATIVES);

const names = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs[0] ?? "");
const sentence = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);

/** Meta description that fits 160 characters, naming as many alternatives as fit. */
export function altDescription(a: Alternatives): string {
  const X = a.base.name;
  for (let k = Math.min(4, a.alts.length); k >= 1; k--) {
    const d = `${a.alts.length} ${X} alternatives compared: ${k < a.alts.length ? `${a.alts.slice(0, k).map((m) => m.tool.name).join(", ")} and more` : names(a.alts.map((m) => m.tool.name))}. Verified prices, country limits and how each differs.`;
    if (d.length <= 160) return d;
  }
  return `${X} alternatives compared, with verified prices and country limits.`;
}

/** Hand-written FAQs for queries a base page gets, verified on the vendors' official sites. */
const EXTRA_FAQS: Record<string, { q: string; a: string }[]> = {
  avalara: [{ q: "What are the best Avalara alternatives for 1099 and 1042-S reporting?", a: "Tax1099 and TaxBandits both e-file Forms 1099-NEC, 1099-MISC and 1042-S with the IRS. Both publish per-form pricing, and TaxBandits includes combined federal/state filing for free. Track1099 is now part of Avalara 1099 & W-9 (official sites, January 2027). These are filing services, not sales tax software." }],
};

/** FAQs written only from verified fields (prices, country rules, free plans). */
export function altFaqs(a: Alternatives) {
  const X = a.base.name;
  const top = a.alts[0];
  const faqs: { q: string; a: string }[] = [
    { q: `What is the best alternative to ${X}?`, a: `${top.tool.name} has the highest Tool Match Score of the ${X} alternatives for ${a.needLabel.toLowerCase()} (${top.score.total}/100). ${sentence(top.tool.tagline)} The best choice for you depends on your country, budget and team size.` },
  ];
  const free = a.alts.filter((m) => m.pricingVerified && profileOf(m.tool).pricing.model === "free-plan").map((m) => m.tool.name);
  if (free.length) faqs.push({ q: `Is there a free alternative to ${X}?`, a: `Yes. ${names(free)} ${free.length > 1 ? "have" : "has"} a free plan (checked on the official site${free.length > 1 ? "s" : ""}). Free plans have limits, so check what each one includes.` });
  const bp = profileOf(a.base);
  if (bp.verification.pricing === "verified" && bp.pricing.note) faqs.push({ q: `How much does ${X} cost?`, a: `${sentence(bp.pricing.note)} Prices checked on ${X}'s official site.` });
  const blocked = bp.verification.countries === "verified" ? (bp.notForCompaniesIn ?? []).filter((r) => r === "TR" || r === "AE") : [];
  for (const r of blocked) {
    const ok = a.alts.filter((m) => profileOf(m.tool).verification.countries === "verified" && !profileOf(m.tool).notForCompaniesIn?.includes(r)).map((m) => m.tool.name);
    const where = REGION_LABELS[r];
    faqs.push({ q: `Is there ${/^[aeiou]/i.test(X) ? "an" : "a"} ${X} alternative for companies registered in ${where}?`, a: ok.length ? `${X} doesn't accept companies registered in ${where}. ${names(ok)} ${ok.length > 1 ? "do" : "does"}, based on the country rules on their official sites.` : `${X} doesn't accept companies registered in ${where}, and none of the alternatives listed here has verified that it does. Check each provider's terms.` });
  }
  return [...faqs, ...(EXTRA_FAQS[a.base.slug] ?? [])];
}
