/**
 * Push a GA4 event to the GTM dataLayer. Consent Mode decides what GA4 may store; no personal data
 * (no email, no free-text search) is ever sent here.
 */
declare global { interface Window { dataLayer?: Record<string, unknown>[] } }

export type GaEvent = "affiliate_click" | "finder_submit" | "lead_submit" | "coupon_view";

export function pushEvent(event: GaEvent, params: Record<string, string | number | boolean | undefined> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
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
