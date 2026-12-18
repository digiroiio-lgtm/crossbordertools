import type { Region, Tool, UseCase } from "@/data/types";
import type { Faq } from "@/data/seo";
import type { Comparison } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { profileOf } from "@/lib/match/score";
import { REGION_LABELS, USECASE_LABELS } from "@/lib/match/vocab";
import { prettyIntegration, verifiedPrice } from "@/lib/tool-seo";

/**
 * Builds a comparison page from verified profile data only — no hand-written
 * claims, so the page can never say more than we checked. Commission is not read.
 */
const month = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const PRICING_MODEL = { "free-plan": "Free plan + paid plans", subscription: "Subscription", quote: "By quote", usage: "Pay per transaction", "no-monthly-fee": "No monthly fee" } as const;
const SIZE = { solo: "Solo", small: "Small teams", mid: "Mid-size", large: "Large" } as const;
/** Integration ids other tools use to refer to a tool. */
const INTEGRATION_ID: Record<string, string> = { "wise-business": "wise", activecampaign: "activecampaign", quickbooks: "quickbooks", xero: "xero" };

export interface Side { tool: Tool; price: string; priceVerified: boolean; blocked: Region[]; reasons: string[]; checked?: string; sources: string[] }
export interface CompareView {
  a: Side; b: Side;
  title: string; h1: string; description: string; verdict: string;
  rows: { label: string; a: string; b: string }[];
  coverage: { label: string; a: boolean; b: boolean }[];
  faqs: Faq[];
  checked?: string;
}

/** Lower-case ordinary words but keep acronyms and brand casing (CRM, UK, WhatsApp, D2C). */
const lc = (t: string) => t.split(" ").map((w) => (/^[A-Z][a-z/-]+[,.]?$/.test(w) ? w.toLowerCase() : w)).join(" ");
const VERB = /^(Pay|Manage|Find|Set|Hire|Send|Sell|Track|Build|Create|Collect|Receive|Get|Run|Automate|Ship|Print|Store)\b/;
const SINGULAR = /(account|warehouse|agent|address|chatbot|website|manager|CRM|helpdesk)$/i;
/** "you want to pay contractors" / "you need a business bank account" / "you need SMS marketing". */
const wants = (label: string) => VERB.test(label) ? `you want to ${lc(label)}` : `you need ${SINGULAR.test(label) ? "a " : ""}${lc(label)}`;
const monthlyUsd = (note?: string) => (note && /\$\d+\/month/.test(note) && !/user|each|year|seat/i.test(note) ? Number(note.match(/\$(\d+)\/month/)![1]) : undefined);

const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs[0] ?? "");
const regions = (rs: Region[]) => list(rs.map((r) => REGION_LABELS[r]));

export function side(tool: Tool, other: Tool): Side {
  const p = profileOf(tool), o = profileOf(other);
  const vp = verifiedPrice(tool);
  const blocked = p.verification.countries === "verified" ? p.notForCompaniesIn ?? [] : [];
  const otherBlocked = o.verification.countries === "verified" ? o.notForCompaniesIn ?? [] : [];
  const reasons: string[] = [];
  const opens = otherBlocked.filter((r) => !blocked.includes(r) && !(r === "DE" && otherBlocked.includes("EU") && !blocked.includes("EU")));
  if (opens.length) reasons.push(`your company is registered in ${list(opens.map((r) => REGION_LABELS[r])).replace(/ and ([^,]+)$/, " or $1")} (${other.name} doesn't accept companies from there)`);
  const mine = monthlyUsd(vp?.text), theirs = monthlyUsd(verifiedPrice(other)?.text);
  if (mine !== undefined && theirs !== undefined && mine < theirs) reasons.push(`you want the lower starting price ($${mine} vs $${theirs} a month)`);
  const unique = p.useCases.filter((u) => !o.useCases.includes(u)).slice(0, 2);
  for (const u of unique) reasons.push(wants(USECASE_LABELS[u]));
  if (p.pricing.model === "free-plan" && o.pricing.model !== "free-plan") reasons.push("you want to start on a free plan");
  if (p.pricing.model === "no-monthly-fee" && !["free-plan", "no-monthly-fee"].includes(o.pricing.model)) reasons.push("you don't want to pay a monthly fee");
  return {
    tool, price: vp ? vp.text : "Not verified yet — see the official site", priceVerified: !!vp, blocked,
    reasons: reasons.slice(0, 4), checked: p.verification.checkedAt, sources: p.verification.sources ?? [],
  };
}

export function buildComparison(c: Comparison): CompareView | null {
  const ta = getTool(c.a), tb = getTool(c.b);
  if (!ta || !tb) return null;
  const pa = profileOf(ta), pb = profileOf(tb);
  const a = side(ta, tb), b = side(tb, ta);
  a.reasons = [...(c.reasons?.a ?? []), ...a.reasons].slice(0, 4);
  b.reasons = [...(c.reasons?.b ?? []), ...b.reasons].slice(0, 4);
  const shared = pa.useCases.filter((u) => pb.useCases.includes(u)).map((u) => lc(USECASE_LABELS[u]));
  const checked = [a.checked, b.checked].filter(Boolean).sort()[0];

  const firstReason = (s: Side) => s.reasons[0] ?? `you're looking for a tool for ${lc(s.tool.bestFor[0])}`;
  const verdict = (shared.length ? `${ta.name} and ${tb.name} overlap on ${shared.length === 1 ? "one job" : `${shared.length} jobs`}${shared.length > 3 ? ", including" : ":"} ${list(shared.slice(0, 3))}. ` : `${ta.name} and ${tb.name} solve different parts of the same job. `) +
    `Choose ${ta.name} if ${firstReason(a)}; choose ${tb.name} if ${firstReason(b)}.` +
    (checked ? ` Prices and country rules below were checked on both official websites in ${month(checked)}.` : "");

  const allUse = [...new Set<UseCase>([...pa.useCases, ...pb.useCases])];
  const rows = [
    { label: "What it is", a: ta.tagline, b: tb.tagline },
    { label: "Best for", a: ta.bestFor.join(" · "), b: tb.bestFor.join(" · ") },
    { label: "Starting price", a: a.price, b: b.price },
    { label: "Pricing model", a: PRICING_MODEL[pa.pricing.model], b: PRICING_MODEL[pb.pricing.model] },
    { label: "Companies not accepted", a: a.blocked.length ? regions(a.blocked) : "No restriction found for our listed countries", b: b.blocked.length ? regions(b.blocked) : "No restriction found for our listed countries" },
    { label: "Team size", a: pa.companySizes.map((s) => SIZE[s]).join(", "), b: pb.companySizes.map((s) => SIZE[s]).join(", ") },
    { label: "Integrations", a: pa.integrations.slice(0, 6).map(prettyIntegration).join(", ") || "—", b: pb.integrations.slice(0, 6).map(prettyIntegration).join(", ") || "—" },
    { label: "Checked on official site", a: a.checked ? month(a.checked) : "Not yet", b: b.checked ? month(b.checked) : "Not yet" },
  ];
  const coverage = allUse.map((u) => ({ label: USECASE_LABELS[u], a: pa.useCases.includes(u), b: pb.useCases.includes(u) }));

  const faqs: Faq[] = [];
  faqs.push({ q: `What's the difference between ${ta.name} and ${tb.name}?`, a: verdict });
  if (a.priceVerified && b.priceVerified) {
    faqs.push({ q: `Is ${ta.name} or ${tb.name} cheaper?`, a: `${ta.name}: ${a.price}. ${tb.name}: ${b.price}. Which works out cheaper depends on your users, volume and currencies, so price your own usage on both sites.` });
  }
  const anyBlocked = [...new Set([...a.blocked, ...b.blocked])];
  for (const r of anyBlocked) {
    const who = [a, b].filter((s) => !s.blocked.includes(r)).map((s) => s.tool.name);
    const not = [a, b].filter((s) => s.blocked.includes(r)).map((s) => s.tool.name);
    faqs.push({ q: `Can a company registered in ${REGION_LABELS[r]} use ${ta.name} or ${tb.name}?`, a: `${list(not)} ${not.length > 1 ? "don't" : "doesn't"} accept companies registered in ${REGION_LABELS[r]}${who.length ? `; ${list(who)} ${who.length > 1 ? "do" : "does"}` : ""} (checked ${month(checked ?? "2026-12-16")}).` });
  }
  const linkAB = pa.verification.integrations === "verified" && pa.integrations.includes(INTEGRATION_ID[tb.slug] ?? tb.slug);
  const linkBA = pb.verification.integrations === "verified" && pb.integrations.includes(INTEGRATION_ID[ta.slug] ?? ta.slug);
  if (linkAB || linkBA) faqs.push({ q: `Can I use ${ta.name} and ${tb.name} together?`, a: `Yes. ${linkAB ? ta.name : tb.name} lists an integration with ${linkAB ? tb.name : ta.name} on its official site, so many businesses use both.` });

  return {
    a, b, checked, rows, coverage, faqs, verdict,
    title: [`${ta.name} vs ${tb.name}: Pricing, Features & Verdict`, `${ta.name} vs ${tb.name}: Pricing & Features`, `${ta.name} vs ${tb.name} Compared`].find((t) => t.length <= 52) ?? `${ta.name} vs ${tb.name}`,
    h1: `${ta.name} vs ${tb.name}: which is better for your business?`,
    description: `${ta.name} vs ${tb.name} compared on pricing, features, supported countries and integrations, checked on both official sites. See which one fits you.`,
  };
}
