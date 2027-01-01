import { feeTableFor } from "@/data/fee-tables";
import type { Tool } from "@/data/types";
import type { Faq } from "@/data/seo";
import { toolsInCategory } from "@/data/tools";
import { profileOf } from "@/lib/match/score";
import { REGION_LABELS } from "@/lib/match/vocab";
import { toolFit } from "@/lib/tool-fit";

/**
 * Tool-page SEO, built only from verified profile data.
 * Semrush (US, 2026-12-16): "<tool> pricing" (e.g. deel pricing 480/mo) and
 * "<tool> alternatives" (deel alternatives 210/mo, CPC $209) out-demand "review".
 */
const month = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const PRICING_TEXT = { "free-plan": "has a free plan, with paid plans for more features", subscription: "is sold as a monthly subscription", quote: "is priced by quote", usage: "charges per transaction", "no-monthly-fee": "has no monthly fee; you pay per transaction" } as const;

export function verifiedPrice(tool: Tool): { text: string; checked: string } | null {
  const p = profileOf(tool);
  if (p.verification.pricing !== "verified" || !p.pricing.note || !p.verification.checkedAt) return null;
  return { text: p.pricing.note.replace(/[.\s]+$/, ""), checked: p.verification.checkedAt };
}

export const alternativesOf = (tool: Tool) => toolsInCategory(tool.category).filter((t) => t.slug !== tool.slug);

/** Titles that match how people search for a tool (Search Console, Dec 2026). */
const TITLE_OVERRIDES: Record<string, string> = {
  monday: "monday CRM Pricing, Plans & Alternatives",
  lovable: "Lovable AI Pricing, Features & Alternatives",
  kinsta: "Kinsta Pricing & Plans: Costs and Alternatives",
  "zoho-books": "Zoho Books Pricing & Plans: Costs and Alternatives",
};

export function toolTitle(tool: Tool): string {
  if (TITLE_OVERRIDES[tool.slug]) return TITLE_OVERRIDES[tool.slug];
  if (feeTableFor(tool.slug)?.kind === "fees") return `${tool.name} Fees, Pricing & Alternatives`;
  // Long names drop "Features" so the title stays within 70 characters with the site suffix.
  const full = `${tool.name} Pricing, Features & Alternatives`;
  return full.length > 52 ? `${tool.name} Pricing & Alternatives` : full;
}

/** Split a price note at ";" outside brackets, so no part ends inside "( … )". */
export function splitTopLevel(text: string): string[] {
  const out: string[] = [];
  let depth = 0, cur = "";
  for (const ch of text) {
    if (ch === "(") depth++;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === ";" && depth === 0) { out.push(cur.trim()); cur = ""; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.length > 1 ? out : text.split(/\.\s+(?=[A-Z])/);
}

export function toolDescription(tool: Tool): string {
  const alts = alternativesOf(tool).slice(0, 2).map((t) => t.name);
  const vp = verifiedPrice(tool);
  if (vp) {
    const options = [
      `${tool.name} pricing (checked ${month(vp.checked)}): ${vp.text}. Pros, cons and alternatives like ${alts.join(" and ")}.`,
      `${tool.name} pricing: ${vp.text}. Pros, cons and alternatives like ${alts.join(" and ")}.`,
      `${tool.name} pricing: ${vp.text}. See pros, cons and alternatives.`,
    ].filter((o) => alts.length || !o.includes("like ."));
    // Long notes: lead with the first part of the price (up to the first ";"), so pricing searches still see a figure.
    const parts = splitTopLevel(vp.text);
    for (let n = parts.length - 1; n >= 1; n--) {
      const short = parts.slice(0, n).join("; ").replace(/[.,]$/, "");
      options.push(`${tool.name} pricing: ${short}. See plans, pros, cons and alternatives.`, `${tool.name} pricing: ${short}.`);
    }
    const fit = options.find((o) => o.length <= 160);
    if (fit) return fit;
  }
  const plain = `${tool.name} pricing, features, pros and cons, and who it's for${alts.length ? `, plus alternatives like ${alts.join(" and ")}` : ""}.`;
  const withTagline = `${plain} ${tool.tagline}`;
  return withTagline.length <= 160 ? withTagline : plain;
}

export function toolFaqs(tool: Tool): Faq[] {
  const p = profileOf(tool);
  const vp = verifiedPrice(tool);
  const alts = alternativesOf(tool);
  const faqs: Faq[] = [];
  faqs.push({
    q: `How much does ${tool.name} cost?`,
    a: vp ? `${vp.text}, according to ${tool.name}'s official website (checked ${month(vp.checked)}). Prices can change, so confirm before you buy.`
      : `${tool.name} ${PRICING_TEXT[p.pricing.model]}. We haven't verified current prices yet, so check the official website.`,
  });
  const fit = toolFit(tool);
  faqs.push({
    q: `Is ${tool.name} right for my business?`,
    a: `It's a good fit for ${andList(tool.bestFor.map(lowerFirst))}.${fit.skipIf[0] ? ` Watch out for: ${fit.skipIf[0].replace(/\.$/, "")}.` : ""}`,
  });
  if (fit.pairs.length) {
    faqs.push({ q: `What should I use alongside ${tool.name}?`, a: fit.pairs.map((x) => `${x.tool.name} for ${x.purpose.toLowerCase()}`).join("; ") + "." });
  }
  if (p.notForCompaniesIn?.length && p.verification.countries === "verified") {
    const regs = p.notForCompaniesIn.filter((r) => !(r === "DE" && p.notForCompaniesIn!.includes("EU")));
    const names = regs.map((r) => REGION_LABELS[r]);
    const where = names.length > 1 ? `${names.slice(0, -1).join(", ")} or ${names[names.length - 1]}` : names[0];
    const alt = p.notForCompaniesIn.includes("UK") ? (tool.regions.includes("US") ? "a US LLC" : "a company in a supported country") : "a UK Ltd";
    faqs.push({ q: `Can companies registered in ${where} use ${tool.name}?`, a: `No. As of ${month(p.verification.checkedAt!)}, ${tool.name} doesn't accept companies registered in ${where}. One option is to set up a company in a supported country, such as ${alt}.` });
  }
  if (p.integrations.length && p.verification.integrations === "verified") {
    faqs.push({ q: `What does ${tool.name} integrate with?`, a: `${tool.name} connects with ${listNames(p.integrations)}, among others.` });
  }
  if (alts.length) {
    faqs.push({ q: `What are the best ${tool.name} alternatives?`, a: alts.slice(0, 3).map((t) => `${t.name}: ${lowerFirst(t.tagline.replace(/\.$/, ""))}`).join("; ") + "." });
  }
  return [...faqs, ...(feeTableFor(tool.slug)?.faqs ?? [])];
}

const NAMES: Record<string, string> = { quickbooks: "QuickBooks", xero: "Xero", netsuite: "NetSuite", woocommerce: "WooCommerce", bigcommerce: "BigCommerce", hubspot: "HubSpot", "zoho-books": "Zoho Books", freeagent: "FreeAgent", gocardless: "GoCardless", paypal: "PayPal", whatsapp: "WhatsApp", ebay: "eBay", "apollo": "Apollo.io", wordpress: "WordPress" };
export const prettyIntegration = (i: string) => NAMES[i] ?? i.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
const listNames = (ids: string[]) => {
  const n = ids.slice(0, 6).map(prettyIntegration);
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} and ${n.at(-1)}` : n[0];
};
const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const andList = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs[0] ?? "");
