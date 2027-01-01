import type { Alternatives } from "@/lib/alternatives";
import { ALTERNATIVE_BASES } from "@/lib/alternatives";
import type { Faq } from "@/data/seo";
import { toolTextDe } from "@/data/de/tool-text";
import { profileOf } from "@/lib/match/score";
import { NEED_LABELS_DE } from "@/lib/match/labels-de";
import { REGION_IN_DE } from "@/lib/de";
import { priceDe, taglineDe, und } from "@/lib/compare-de";

/** German texts for the alternatives pages. Ranking comes unchanged from lib/alternatives.ts. */
export const needLabelDe = (a: Alternatives) => NEED_LABELS_DE[ALTERNATIVE_BASES.find((b) => b.slug === a.base.slug)!.need];
const sentence = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);

export function altDescriptionDe(a: Alternatives): string {
  const X = a.base.name;
  for (let k = Math.min(4, a.alts.length); k >= 1; k--) {
    const names = k < a.alts.length ? `${a.alts.slice(0, k).map((m) => m.tool.name).join(", ")} und weitere` : und(a.alts.map((m) => m.tool.name));
    const d = `${a.alts.length} Alternativen zu ${X} im Vergleich: ${names}. Geprüfte Preise, Länderbeschränkungen und die Unterschiede.`;
    if (d.length <= 160) return d;
  }
  return `Alternativen zu ${X} im Vergleich, mit geprüften Preisen und Länderbeschränkungen.`;
}

const EXTRA_FAQS_DE: Record<string, Faq[]> = {
  avalara: [{ q: "Welche Alternativen zu Avalara gibt es für 1099- und 1042-S-Meldungen?", a: "Tax1099 und TaxBandits übermitteln die Formulare 1099-NEC, 1099-MISC und 1042-S elektronisch an den IRS. Beide veröffentlichen Preise pro Formular, und bei TaxBandits ist die kombinierte Bundes- und Bundesstaatsmeldung kostenlos. Track1099 gehört inzwischen zu Avalara 1099 & W-9 (offizielle Websites, Januar 2027). Das sind Meldedienste, keine Sales-Tax-Software." }],
};

/** FAQs only from verified fields, like altFaqs. */
export function altFaqsDe(a: Alternatives): Faq[] {
  const X = a.base.name;
  const top = a.alts[0];
  const faqs: Faq[] = [
    { q: `Was ist die beste Alternative zu ${X}?`, a: `${top.tool.name} hat unter den Alternativen zu ${X} für ${needLabelDe(a)} den höchsten Tool Match Score (${top.score.total}/100). ${sentence(taglineDe(top.tool))} Was für Sie am besten passt, hängt von Land, Budget und Teamgröße ab.` },
  ];
  const free = a.alts.filter((m) => m.pricingVerified && profileOf(m.tool).pricing.model === "free-plan").map((m) => m.tool.name);
  if (free.length) faqs.push({ q: `Gibt es eine kostenlose Alternative zu ${X}?`, a: `Ja. ${und(free)} ${free.length > 1 ? "haben" : "hat"} einen Gratis-Tarif (auf der offiziellen Website geprüft). Gratis-Tarife sind begrenzt – prüfen Sie, was jeweils enthalten ist.` });
  const bp = priceDe(a.base);
  if (bp) faqs.push({ q: `Was kostet ${X}?`, a: `${sentence(bp)} Preis auf der offiziellen Website von ${X} geprüft.` });
  const base = profileOf(a.base);
  const blocked = base.verification.countries === "verified" ? (base.notForCompaniesIn ?? []).filter((r) => r === "TR" || r === "AE") : [];
  for (const r of blocked) {
    const ok = a.alts.filter((m) => profileOf(m.tool).verification.countries === "verified" && !profileOf(m.tool).notForCompaniesIn?.includes(r)).map((m) => m.tool.name);
    const where = REGION_IN_DE[r];
    faqs.push({ q: `Gibt es eine Alternative zu ${X} für Firmen mit Sitz ${where}?`, a: ok.length ? `${X} nimmt keine Firmen mit Sitz ${where} an. ${und(ok)} ${ok.length > 1 ? "nehmen" : "nimmt"} sie an – laut den Länderregeln auf den offiziellen Websites.` : `${X} nimmt keine Firmen mit Sitz ${where} an, und keine der hier gelisteten Alternativen hat bestätigt, dass sie es tut. Prüfen Sie die Bedingungen der Anbieter.` });
  }
  return [...faqs, ...(EXTRA_FAQS_DE[a.base.slug] ?? [])];
}

export const limitationsDe = (slug: string) => toolTextDe[slug]?.limitations ?? [];
