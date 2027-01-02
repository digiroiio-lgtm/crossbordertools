import { GA_ID } from "./google-tag";

/**
 * Send a GA4 event straight to the GA4 stream through the Google tag that the GTM container loads, so no
 * event tag is needed in GTM (adding one for these names would count them twice). Consent Mode decides
 * what GA4 may store; no personal data (no email, no free-text search) is ever sent here.
 */
declare global { interface Window { gtag?: (...args: unknown[]) => void } }

export type GaEvent = "affiliate_click" | "finder_submit" | "lead_submit" | "coupon_view";

export function pushEvent(event: GaEvent, params: Record<string, string | number | boolean | undefined> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, { ...params, send_to: GA_ID });
}

/** "tool", "guide", "compare", "alternatives", … from a site path (all languages). */
export function pageType(path: string): string {
  const p = path.replace(/^\/(de|es)(?=\/|$)/, "");
  const first = p.split("/")[1] || "home";
  const map: Record<string, string> = {
    tools: "tool", herramientas: "tool", best: "guide", beste: "guide", mejores: "guide", compare: "compare", vergleich: "compare", comparar: "compare",
    alternatives: "alternatives", alternativen: "alternatives", categories: "category", kategorien: "category", find: "finder", finder: "finder",
    questions: "question", fragen: "question", playbooks: "playbook", plaene: "playbook", "business-accounts": "accounts", geschaeftskonten: "accounts", "cuentas-empresa": "accounts",
  };
  return map[first] ?? first;
}
