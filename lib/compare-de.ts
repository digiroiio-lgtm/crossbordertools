import type { Region, Tool, UseCase } from "@/data/types";
import type { Faq } from "@/data/seo";
import type { Comparison } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { comparisonReasonsDe } from "@/data/de/comparisons";
import { toolTextDe } from "@/data/de/tool-text";
import { toolsDe } from "@/data/de/tools";
import { profileOf } from "@/lib/match/score";
import { REGION_AUS_DE, USECASE_LABELS_DE } from "@/lib/match/labels-de";
import { prettyIntegration, verifiedPrice } from "@/lib/tool-seo";
import { monatLabel, REGION_DE, REGION_IN_DE } from "@/lib/de";

/**
 * German comparison pages. Same rules and the same verified fields as lib/compare.ts,
 * only the sentences are German. Commission is not read.
 */
const PRICING_MODEL_DE = { "free-plan": "Gratis-Tarif + Bezahltarife", subscription: "Abo", quote: "Auf Anfrage", usage: "Pro Transaktion", "no-monthly-fee": "Keine Monatsgebühr" } as const;
const SIZE_DE = { solo: "Solo", small: "Kleine Teams", mid: "Mittelgroß", large: "Groß" } as const;
const INTEGRATION_ID: Record<string, string> = { "wise-business": "wise", activecampaign: "activecampaign", quickbooks: "quickbooks", xero: "xero" };

export const und = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} und ${xs.at(-1)}` : xs[0] ?? "");
export const oder = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} oder ${xs.at(-1)}` : xs[0] ?? "");
const monthlyUsd = (note?: string) => (note && /\$\d+\/month/.test(note) && !/user|each|year|seat/i.test(note) ? Number(note.match(/\$(\d+)\/month/)![1]) : undefined);
/** Germany is part of the EU: don't list both. */
const places = (rs: Region[]) => rs.filter((r) => !(r === "DE" && rs.includes("EU"))).map((r) => REGION_DE[r]);

export const taglineDe = (t: Tool) => toolTextDe[t.slug]?.tagline ?? t.tagline;
export const bestForDe = (t: Tool) => toolsDe[t.slug]?.bestFor ?? toolTextDe[t.slug]?.bestFor ?? t.bestFor;
/** German verified starting price, or undefined when the price isn't verified or not translated. */
export function priceDe(t: Tool): string | undefined {
  if (!verifiedPrice(t)) return undefined;
  return toolsDe[t.slug]?.price ?? toolTextDe[t.slug]?.price;
}

export interface SideDe { tool: Tool; price?: string; blocked: Region[]; reasons: string[]; checked?: string; sources: string[] }

export function sideDe(tool: Tool, other: Tool): SideDe {
  const p = profileOf(tool), o = profileOf(other);
  const blocked = p.verification.countries === "verified" ? p.notForCompaniesIn ?? [] : [];
  const otherBlocked = o.verification.countries === "verified" ? o.notForCompaniesIn ?? [] : [];
  const reasons: string[] = [];
  const opens = otherBlocked.filter((r) => !blocked.includes(r) && !(r === "DE" && otherBlocked.includes("EU") && !blocked.includes("EU")));
  if (opens.length) reasons.push(`Ihre Firma in ${oder(places(opens))} registriert ist (${other.name} nimmt keine Firmen von dort an)`);
  const mine = monthlyUsd(verifiedPrice(tool)?.text), theirs = monthlyUsd(verifiedPrice(other)?.text);
  if (mine !== undefined && theirs !== undefined && mine < theirs) reasons.push(`Sie den günstigeren Einstiegspreis möchten (${mine} $ statt ${theirs} $ im Monat)`);
  const unique = p.useCases.filter((u) => !o.useCases.includes(u)).slice(0, 2);
  for (const u of unique) reasons.push(`Sie auch „${USECASE_LABELS_DE[u]}“ brauchen`);
  if (p.pricing.model === "free-plan" && o.pricing.model !== "free-plan") reasons.push("Sie mit einem Gratis-Tarif starten möchten");
  if (p.pricing.model === "no-monthly-fee" && !["free-plan", "no-monthly-fee"].includes(o.pricing.model)) reasons.push("Sie keine Monatsgebühr zahlen möchten");
  return { tool, price: priceDe(tool), blocked, reasons: reasons.slice(0, 4), checked: p.verification.checkedAt, sources: p.verification.sources ?? [] };
}

export interface CompareViewDe {
  a: SideDe; b: SideDe;
  title: string; h1: string; description: string; verdict: string;
  rows: { label: string; a: string; b: string }[];
  coverage: { label: string; a: boolean; b: boolean }[];
  faqs: Faq[];
}

export function buildComparisonDe(c: Comparison): CompareViewDe | null {
  const ta = getTool(c.a), tb = getTool(c.b);
  if (!ta || !tb) return null;
  const pa = profileOf(ta), pb = profileOf(tb);
  const a = sideDe(ta, tb), b = sideDe(tb, ta);
  const own = comparisonReasonsDe[c.slug];
  a.reasons = [...(own?.a ?? []), ...a.reasons].slice(0, 4);
  b.reasons = [...(own?.b ?? []), ...b.reasons].slice(0, 4);
  const shared = pa.useCases.filter((u) => pb.useCases.includes(u)).map((u) => USECASE_LABELS_DE[u]);
  const checked = [a.checked, b.checked].filter(Boolean).sort()[0];

  const firstReason = (s: SideDe) => s.reasons[0] ?? `Sie ein Tool für „${bestForDe(s.tool)[0]}“ suchen`;
  const verdict = (shared.length ? `${ta.name} und ${tb.name} überschneiden sich bei ${shared.length === 1 ? "einer Aufgabe" : `${shared.length} Aufgaben`}${shared.length > 3 ? ", darunter" : ":"} ${und(shared.slice(0, 3))}. ` : `${ta.name} und ${tb.name} decken verschiedene Teile derselben Aufgabe ab. `) +
    `Wählen Sie ${ta.name}, wenn ${firstReason(a)}; wählen Sie ${tb.name}, wenn ${firstReason(b)}.` +
    (checked ? ` Preise und Länderregeln unten haben wir im ${monatLabel(checked)} auf beiden offiziellen Websites geprüft.` : "");

  const none = "Keine Einschränkung für unsere gelisteten Länder gefunden";
  const allUse = [...new Set<UseCase>([...pa.useCases, ...pb.useCases])];
  const rows = [
    { label: "Was es ist", a: taglineDe(ta), b: taglineDe(tb) },
    { label: "Ideal für", a: bestForDe(ta).join(" · "), b: bestForDe(tb).join(" · ") },
    { label: "Einstiegspreis", a: a.price ?? "Noch nicht geprüft – siehe offizielle Website", b: b.price ?? "Noch nicht geprüft – siehe offizielle Website" },
    { label: "Preismodell", a: PRICING_MODEL_DE[pa.pricing.model], b: PRICING_MODEL_DE[pb.pricing.model] },
    { label: "Nicht angenommene Firmen", a: a.blocked.length ? und(places(a.blocked)) : none, b: b.blocked.length ? und(places(b.blocked)) : none },
    { label: "Teamgröße", a: pa.companySizes.map((s) => SIZE_DE[s]).join(", "), b: pb.companySizes.map((s) => SIZE_DE[s]).join(", ") },
    { label: "Integrationen", a: pa.integrations.slice(0, 6).map(prettyIntegration).join(", ") || "—", b: pb.integrations.slice(0, 6).map(prettyIntegration).join(", ") || "—" },
    { label: "Auf offizieller Website geprüft", a: a.checked ? monatLabel(a.checked) : "Noch nicht", b: b.checked ? monatLabel(b.checked) : "Noch nicht" },
  ];
  const coverage = allUse.map((u) => ({ label: USECASE_LABELS_DE[u], a: pa.useCases.includes(u), b: pb.useCases.includes(u) }));

  const faqs: Faq[] = [{ q: `Was ist der Unterschied zwischen ${ta.name} und ${tb.name}?`, a: verdict }];
  if (a.price && b.price) faqs.push({ q: `Ist ${ta.name} oder ${tb.name} günstiger?`, a: `${ta.name}: ${a.price}. ${tb.name}: ${b.price}. Was am Ende günstiger ist, hängt von Nutzerzahl, Volumen und Währungen ab – rechnen Sie Ihre eigene Nutzung auf beiden Websites durch.` });
  const anyBlocked = [...new Set([...a.blocked, ...b.blocked])].filter((r) => !(r === "DE" && [...a.blocked, ...b.blocked].includes("EU")));
  for (const r of anyBlocked) {
    const who = [a, b].filter((s) => !s.blocked.includes(r)).map((s) => s.tool.name);
    const not = [a, b].filter((s) => s.blocked.includes(r)).map((s) => s.tool.name);
    faqs.push({ q: `Kann eine Firma mit Sitz ${REGION_IN_DE[r]} ${ta.name} oder ${tb.name} nutzen?`, a: `${und(not)} ${not.length > 1 ? "nehmen" : "nimmt"} keine Firmen aus ${REGION_AUS_DE[r]} an${who.length ? `; ${und(who)} ${who.length > 1 ? "nehmen" : "nimmt"} sie an` : ""} (geprüft im ${monatLabel(checked ?? "2026-12-16")}).` });
  }
  const linkAB = pa.verification.integrations === "verified" && pa.integrations.includes(INTEGRATION_ID[tb.slug] ?? tb.slug);
  const linkBA = pb.verification.integrations === "verified" && pb.integrations.includes(INTEGRATION_ID[ta.slug] ?? ta.slug);
  if (linkAB || linkBA) faqs.push({ q: `Kann ich ${ta.name} und ${tb.name} zusammen nutzen?`, a: `Ja. ${linkAB ? ta.name : tb.name} listet auf der offiziellen Website eine Integration mit ${linkAB ? tb.name : ta.name}, viele Unternehmen nutzen daher beide.` });

  return {
    a, b, rows, coverage, faqs, verdict,
    title: [`${ta.name} vs ${tb.name}: Preise, Funktionen & Fazit`, `${ta.name} vs ${tb.name}: Preise & Funktionen`, `${ta.name} vs ${tb.name} im Vergleich`].find((t) => t.length <= 52) ?? `${ta.name} vs ${tb.name}`,
    h1: `${ta.name} vs ${tb.name}: Was passt besser zu Ihrem Unternehmen?`,
    description: [
      `${ta.name} vs ${tb.name}: Preise, Funktionen, unterstützte Länder und Integrationen, geprüft auf beiden offiziellen Websites. So finden Sie das passende Tool.`,
      `${ta.name} vs ${tb.name}: Preise, Funktionen, unterstützte Länder und Integrationen, geprüft auf beiden offiziellen Websites.`,
    ].find((d) => d.length <= 160)!,
  };
}
