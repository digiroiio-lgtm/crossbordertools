import { EU_MEMBERS } from "@/data/country-checks";
import type { NeedId } from "@/data/types";
/**
 * German output of the matcher. The ranking is computed once, in one language-neutral way
 * (lib/match/match.ts); this file only rewrites the visible text. Tool facts come from the
 * reviewed German translations in data/de — tests/de.test.ts checks every amount in them
 * against the English data, and that every generated note has a German version.
 */
import { getTool } from "@/data/tools";
import { toolsDe } from "@/data/de/tools";
import { toolTextDe } from "@/data/de/tool-text";
import type { BusinessType, Region, Tool } from "@/data/types";
import type { Intent } from "./intent";
import type { Match } from "./match";
import type { Question } from "./questions";
import { isBlockedFor, profileOf, type Criterion } from "./score";
import { REGION_IN_DE } from "@/lib/de";
import { buildVerdict, type VerdictText } from "./verdict";
import type { MatchResult } from "./match";
import { MATCH_LABEL_DE, NEED_LABELS_DE, REGION_AUS_DE, REGION_SHORT_DE, USECASE_LABELS_DE } from "./labels-de";

const num = (n: number) => n.toLocaleString("de-DE");
const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} und ${xs[xs.length - 1]}`);

const BT_DE: Record<BusinessType, string> = { affiliate: "Affiliate-Geschäft",
  ecommerce: "Onlineshop", saas: "SaaS", manufacturing: "Hersteller", "import-export": "Import & Export", agency: "Agentur",
  consulting: "Beratung", freelancing: "Freelancer", wholesale: "Großhandel", dropshipping: "Dropshipping", "digital-products": "Digitale Produkte",
};
const BT_FOR_DE: Record<BusinessType, string> = { affiliate: "Affiliate-Geschäfte",
  manufacturing: "Hersteller", "import-export": "Exporteure und Importeure", ecommerce: "Onlineshops", saas: "SaaS-Unternehmen", agency: "Agenturen",
  consulting: "Beratungen", freelancing: "Freelancer", wholesale: "Großhändler", dropshipping: "Dropshipper", "digital-products": "Anbieter digitaler Produkte",
};

const CRITERION_DE: Record<Criterion["key"], string> = {
  core: "Kernbedarf", budget: "Budget", market: "Land & Markt", features: "Pflichtfunktionen", size: "Unternehmensgröße",
  integrations: "Integrationen", ease: "Einfache Einrichtung", scalability: "Skalierbarkeit", reliability: "Zuverlässigkeit & Support",
  companyCountry: "Sitzland des Unternehmens", residence: "Wohnsitz der Gründer", address: "Geschäftsadresse", model: "Geschäftsmodell",
  costs: "Transaktionskosten", affiliate: "Affiliate-Auszahlungen", fx: "Währungen & Wechselkurs",
};

/** Every note score.ts can write, in German. Returns undefined for an unknown note (caught by a test). */
export function noteDe(note: string, intent: Intent): string | undefined {
  const fixed: Record<string, string> = {
    "Does exactly what you asked for": "Erfüllt genau Ihre Anforderung",
    "Does what you asked, but isn't built for your business type": "Erfüllt Ihre Anforderung, ist aber nicht auf Ihre Branche ausgelegt",
    "No budget given": "Kein Budget angegeben",
    "Flexible budget": "Flexibles Budget",
    "Starting price fits your budget": "Einstiegspreis passt zu Ihrem Budget",
    "Starting price is above your budget": "Einstiegspreis liegt über Ihrem Budget",
    "Free plan available — paid tiers need checking": "Gratis-Tarif verfügbar – Bezahltarife noch prüfen",
    "No monthly fee — transaction fees apply": "Keine Monatsgebühr – es fallen Transaktionsgebühren an",
    "Pay-as-you-go — check fees for your volume": "Nutzungsbasiert – Gebühren für Ihr Volumen prüfen",
    "Priced by quote — confirm it fits": "Preis auf Anfrage – bitte prüfen, ob er passt",
    "Plan price not verified yet — check before buying": "Tarifpreis noch nicht geprüft – vor dem Kauf prüfen",
    "No target market given": "Kein Zielmarkt angegeben",
    "Serves your target market": "Bedient Ihren Zielmarkt",
    "Works internationally — confirm local coverage": "International nutzbar – lokale Abdeckung prüfen",
    "Limited coverage in your target market": "Eingeschränkte Abdeckung in Ihrem Zielmarkt",
    "Doesn't serve your target market": "Bedient Ihren Zielmarkt nicht",
    "Matches the features you described": "Passt zu den beschriebenen Funktionen",
    "Team size not given": "Teamgröße nicht angegeben",
    "Built for companies your size": "Für Unternehmen Ihrer Größe gebaut",
    "Usually used by slightly different-sized teams": "Meist von etwas anders großen Teams genutzt",
    "Aimed at a different company size": "Für eine andere Unternehmensgröße gedacht",
    "No specific integrations requested": "Keine bestimmten Integrationen gewünscht",
    "Company country not given": "Sitzland nicht angegeben",
    "Where the owners live not given": "Wohnsitz der Inhaber nicht angegeben",
    "Whether you have a physical US address not given": "Nicht angegeben, ob Sie eine physische US-Adresse haben",
    "Business model not given": "Geschäftsmodell nicht angegeben",
    "Fees not verified yet": "Gebühren noch nicht geprüft",
    "Not an affiliate business": "Kein Affiliate-Geschäft",
    "No affiliate network confirmed to pay into it": "Kein Affiliate-Netzwerk bestätigt, das darauf auszahlt",
    "Holds and converts several currencies": "Hält und tauscht mehrere Währungen",
    "USD account; conversion costs extra": "USD-Konto; Umtausch kostet extra",
    "Currency support not verified": "Währungsunterstützung nicht geprüft",
    "Its restricted-business rules exclude this model": "Seine Regeln für eingeschränkte Branchen schließen dieses Modell aus",
    "Not on its restricted-business list": "Nicht auf seiner Liste eingeschränkter Branchen",
    "Restricted-business rules not checked for this model": "Branchenregeln für dieses Modell nicht geprüft",
    "Address rules not confirmed": "Adressregeln nicht bestätigt",
    "Your address situation meets its rules": "Ihre Adresssituation erfüllt seine Regeln",
    "Needs a physical US business address": "Braucht eine physische US-Geschäftsadresse",
    "A registered-agent address is accepted for companies in their first year or e-commerce": "Eine Registered-Agent-Adresse wird im ersten Jahr oder für E-Commerce akzeptiert",
    "A registered-agent address is accepted only in the company's first year or for e-commerce": "Eine Registered-Agent-Adresse wird nur im ersten Jahr oder für E-Commerce akzeptiert",
  };
  if (fixed[note]) return fixed[note];
  let m: RegExpMatchArray | null;
  if ((m = note.match(/^Covers (\d+) of (\d+) things you need$/))) return `Deckt ${m[1]} von ${m[2]} Anforderungen ab`;
  if ((m = note.match(/^Free plan fits your budget; paid plans from \$([\d.]+)\/month$/))) return `Gratis-Tarif passt zu Ihrem Budget; Bezahltarife ab ${num(Number(m[1]))} $/Monat`;
  if ((m = note.match(/^Not available to companies registered in .+ — total capped at (\d+)$/)) && intent.origin) return `Nicht verfügbar für Unternehmen aus ${REGION_AUS_DE[intent.origin]} – Gesamtwert auf ${m[1]} begrenzt`;
  if ((m = note.match(/^(\d+) of (\d+) must-have features$/))) return `${m[1]} von ${m[2]} Pflichtfunktionen`;
  if ((m = note.match(/^Connects with (\d+) of (\d+) tools you use$/))) return `Verbindet sich mit ${m[1]} von ${m[2]} Ihrer Tools`;
  if ((m = note.match(/^(\d)\/5 editorial rating$/))) return `${m[1]}/5 redaktionelle Bewertung`;
  const co = intent.origin ?? "US", res = intent.residence;
  if (/^Accepts companies registered in /.test(note)) return `Nimmt Unternehmen aus ${REGION_AUS_DE[co]} an`;
  if (/^Doesn't accept companies registered in /.test(note)) return `Nimmt keine Unternehmen aus ${REGION_AUS_DE[co]} an`;
  if (/^Not confirmed for companies registered in /.test(note)) return `Für Unternehmen aus ${REGION_AUS_DE[co]} nicht bestätigt`;
  if (res && /^Opens accounts for owners living in /.test(note)) return `Eröffnet Konten für Inhaber mit Wohnsitz in ${REGION_AUS_DE[res]}`;
  if (res && /^Doesn't accept owners living in /.test(note)) return `Nimmt keine Inhaber mit Wohnsitz in ${REGION_AUS_DE[res]} an`;
  if (res && /^Not confirmed for owners living in /.test(note)) return `Für Inhaber mit Wohnsitz in ${REGION_AUS_DE[res]} nicht bestätigt – vor dem Antrag fragen`;
  if ((m = note.match(/^Affiliate networks that can pay into it: (.+)$/))) return `Affiliate-Netzwerke, die darauf auszahlen können: ${m[1]}`;
  return undefined;
}

const VTXT_DE: Record<string, string> = { verified: "geprüft", "partly verified": "teilweise geprüft", "not yet verified": "noch nicht geprüft", "needs re-checking": "muss neu geprüft werden" };
const CHECK_DE: [RegExp, string][] = [[/^Core features /, "Kernfunktionen "], [/^Country availability /, "Länderverfügbarkeit "], [/^Pricing /, "Preise "], [/^Integrations /, "Integrationen "]];
export function checkDe(text: string): string {
  if (text === "Final pricing requires a quote") return "Endpreis nur auf Anfrage";
  for (const [re, de] of CHECK_DE) if (re.test(text)) { const rest = text.replace(re, ""); return de + (VTXT_DE[rest] ?? rest); }
  return text;
}

const PRICING_DE = { "free-plan": "Gratis-Tarif verfügbar, Bezahltarife für mehr", subscription: "Monatsabo", quote: "Preis auf Anfrage", usage: "Nutzungsbasierte Abrechnung", "no-monthly-fee": "Keine Monatsgebühr, Gebühren pro Transaktion" } as const;

/** German tool text: the reviewed guide translations first, then the full tool translations. */
export function toolDe(tool: Tool) {
  const t = toolTextDe[tool.slug];
  const g = toolsDe[tool.slug];
  const p = profileOf(tool);
  const verified = p.verification.pricing === "verified";
  return {
    tagline: t?.tagline ?? "",
    bestFor: g?.bestFor ?? t?.bestFor ?? [],
    benefits: t?.benefits ?? [],
    limitations: t?.limitations ?? [],
    ctaLabel: t?.ctaLabel ?? `${tool.name} besuchen`,
    price: verified && (g?.price ?? t?.price) ? (g?.price ?? t?.price)! : PRICING_DE[p.pricing.model],
  };
}

function whyDe(tool: Tool, intent: Intent, m: Match): string[] {
  const lines = m.score.covered.map((u) => `${USECASE_LABELS_DE[u]} – genau das, was Sie suchen`);
  const markets = intent.targets.filter((t) => tool.regions.includes(t) || (EU_MEMBERS.includes(t) && tool.regions.includes("EU")));
  if (markets.length) lines.push(`Geeignet für Verkäufe nach ${list(markets.map((t: Region) => REGION_SHORT_DE[t]))}`);
  else if (intent.targets.length && tool.regions.includes("GLOBAL")) lines.push("International nutzbar, auch in Ihren Zielmärkten");
  const bt = intent.businessType;
  if (bt && Array.isArray(tool.businessTypes) && tool.businessTypes.includes(bt)) lines.push(`Für ${BT_FOR_DE[bt]} gebaut`);
  const ints = intent.integrations.filter((i) => profileOf(tool).integrations.includes(i));
  if (ints.length) lines.push(`Verbindet sich mit ${list(ints.map((i) => i[0].toUpperCase() + i.slice(1)))}`);
  return lines.slice(0, 4);
}

function considerationsDe(tool: Tool, intent: Intent, m: Match): string[] {
  const p = profileOf(tool);
  const out: string[] = [];
  if (isBlockedFor(tool, intent)) out.push(`Nicht verfügbar für Unternehmen aus ${REGION_AUS_DE[intent.origin!]} – Sie bräuchten ein Unternehmen in einem unterstützten Land (z. B. eine UK Ltd).`);
  if (m.score.missing.length) {
    const partner = p.complements.map(getTool).find((t) => t && profileOf(t).useCases.some((u) => m.score.missing.includes(u)));
    out.push(`Deckt ${list(m.score.missing.map((u) => USECASE_LABELS_DE[u]))} nicht ab${partner ? ` – kombinieren Sie es mit ${partner.name}` : ""}.`);
  }
  const budget = m.score.breakdown.find((c) => c.key === "budget");
  if (budget && budget.status === "check" && intent.budgetUsd) out.push(`${noteDe(budget.note, intent) ?? budget.note} (Ihr Budget: ${num(intent.budgetUsd)} pro Monat).`);
  out.push(...toolDe(tool).limitations);
  return out.slice(0, 3);
}

/** The browser payload for one match, in German (same shape as slim()). */
export function slimDe(m: Match, intent: Intent) {
  const d = toolDe(m.tool);
  return {
    slug: m.tool.slug, name: m.tool.name, category: m.tool.category, tagline: d.tagline,
    need: m.need, needLabel: NEED_LABELS_DE[m.need],
    score: { ...m.score, label: MATCH_LABEL_DE[m.score.label] as typeof m.score.label, breakdown: m.score.breakdown.map((c) => ({ ...c, label: CRITERION_DE[c.key], note: noteDe(c.note, intent) ?? c.note })) },
    confidence: { level: m.confidence.level, checks: m.confidence.checks.map((c) => ({ ok: c.ok, text: checkDe(c.text) })) },
    why: whyDe(m.tool, intent, m), benefits: d.benefits, considerations: considerationsDe(m.tool, intent, m), bestFor: d.bestFor,
    ctaLabel: d.ctaLabel, pricingModel: d.price, pricingVerified: m.pricingVerified, checkedAt: m.checkedAt, sources: m.sources, useCases: profileOf(m.tool).useCases, languages: profileOf(m.tool).languages ?? [],
  };
}

/** "Das haben wir verstanden" chips. */
export function summarizeDe(i: Intent): string[] {
  const out: string[] = [];
  if (i.businessType) out.push(BT_DE[i.businessType]);
  if (i.origin || i.targets.length) {
    const from = i.origin ? REGION_SHORT_DE[i.origin] : "";
    const to = i.targets.map((r) => REGION_SHORT_DE[r]).join(", ");
    out.push(from && to ? `${from} → ${to}` : from ? `Sitz: ${from}` : `Zielmarkt: ${to}`);
  }
  const ucs = i.useCases.slice(0, 4).map((u) => USECASE_LABELS_DE[u]);
  out.push(...(ucs.length ? ucs : i.needs.map((n) => NEED_LABELS_DE[n])));
  if (i.budgetUsd === 0) out.push("Nur kostenlose Tools");
  else if (typeof i.budgetUsd === "number") out.push(`Budget bis ${num(i.budgetUsd)} pro Monat`);
  if (i.teamSize) out.push(i.teamSize === 1 ? "Nur Sie" : `${i.teamSize} Personen`);
  return out;
}

const Q_TITLE_DE: Record<string, string> = {
  need: "Was möchten Sie erreichen?", useCase: "Wofür werden Sie es hauptsächlich nutzen?", target: "In welchen Markt verkaufen Sie?",
  teamSize: "Wie viele Personen werden es nutzen?", budgetUsd: "Wie hoch ist Ihr monatliches Budget?",
  residence: "Wo leben die Inhaber (Sie als Gründer)?", usAddress: "Welche Geschäftsadresse können Sie angeben?", usState: "In welchem Bundesstaat soll die LLC sitzen?", businessType: "Was wird das Unternehmen machen?",
};
const CRM_JOBS_DE: Record<string, string> = {
  "find-buyers": "Neue Kunden finden", "sales-crm": "Bestehende Kunden verwalten", "pipeline-automation": "Nachfassen im Vertrieb automatisieren",
  whatsapp: "WhatsApp-Anfragen verwalten", calling: "Ein Telefonvertriebsteam führen",
};
const OPTION_DE: Record<string, string> = {
  "🇺🇸 USA": "🇺🇸 USA", "🇬🇧 UK": "🇬🇧 UK", "🇪🇺 Europe": "🇪🇺 Europa", "🇦🇪 UAE": "🇦🇪 VAE", "🇹🇷 Türkiye": "🇹🇷 Türkei", "🌍 Global": "🌍 Weltweit",
  "Just me": "Nur ich", "Free": "Kostenlos", "Under $50": "Unter 50 $", "$50–150": "50–150 $", "$150–500": "150–500 $", "Flexible": "Flexibel",
  "🇩🇪 Germany": "🇩🇪 Deutschland", "🇮🇳 India": "🇮🇳 Indien", "🌍 Elsewhere": "🌍 Anderswo", "Not sure yet": "Noch unsicher",
  "SaaS / software": "SaaS / Software", "E-commerce": "E-Commerce", "Affiliate marketing": "Affiliate-Marketing", "Agency / services": "Agentur / Dienstleistungen",
  "A real office in the US": "Ein echtes Büro in den USA", "My home or office outside the US": "Meine Wohnung oder mein Büro außerhalb der USA", "Only a registered-agent address": "Nur eine Registered-Agent-Adresse",
};

export function questionsDe(qs: Question[]): Question[] {
  return qs.map((q) => ({
    ...q,
    title: Q_TITLE_DE[q.id] ?? q.title,
    options: q.options.map((o) => ({
      ...o,
      label: q.id === "need" ? NEED_LABELS_DE[o.value as keyof typeof NEED_LABELS_DE]
        : q.id === "useCase" ? (CRM_JOBS_DE[String(o.value)] && q.options.length === 5 && q.options[0].value === "find-buyers" ? CRM_JOBS_DE[String(o.value)] : USECASE_LABELS_DE[o.value as keyof typeof USECASE_LABELS_DE])
        : OPTION_DE[o.label] ?? o.label,
    })),
  }));
}

const FEEL_DE: Record<NeedId, string> = {
  formation: "Zuerst muss das Unternehmen auf dem Papier stehen – ohne dass Sie dafür reisen müssen.",
  banking: "Meist ist das Schwierigste, ein Konto zu finden, das Sie überhaupt annimmt.",
  payments: "Ziel ist, Zahlungen aus dem Ausland zu erhalten, ohne einen großen Teil an Gebühren zu verlieren.",
  hiring: "Sie möchten die richtige Person einstellen, ohne im Land der Person eine Firma zu gründen.",
  accounting: "Sie möchten saubere Bücher und korrekte Steuern, ohne Ihre Abende dafür zu opfern.",
  logistics: "Sie möchten Bestellungen ohne Versandstress auf den Weg bringen.",
  leads: "Sie brauchen Menschen, die wirklich kaufen – und einen Weg, sie zu erreichen.",
  crm: "Kein Deal und kein Follow-up soll mehr verloren gehen.",
  marketing: "Kunden sollen wiederkommen, ohne dass Sie jeden Besuch bezahlen.",
  ai: "KI soll Ihnen echte Arbeit abnehmen, nicht noch ein Tool zum Lernen sein.",
  support: "Kunden sollen schnell Antwort bekommen, ohne dass Sie im Postfach leben.",
  ecommerce: "Der Shop soll im Hintergrund reibungslos laufen.",
  website: "Sie brauchen eine Website, die gut aussieht und Kunden bringt.",
  productivity: "Weniger Verwaltung, weniger Dinge, die untergehen.",
};
const VERDICT_DE: VerdictText = {
  who: (bt, origin, targets = []) => {
    const parts = [bt ? BT_DE[bt] : "", origin ? `Sitz ${REGION_IN_DE[origin]}` : "", targets.length ? `Verkauf nach ${targets.map((r) => REGION_SHORT_DE[r]).join(" und ")}` : ""].filter(Boolean);
    return parts.length ? `Ihre Situation: ${parts.join(", ")}.` : "";
  },
  job: (label) => `Der erste Schritt: ${label}.`,
  feel: (n) => FEEL_DE[n],
  needLabel: (n) => NEED_LABELS_DE[n],
  ucLabel: (u) => USECASE_LABELS_DE[u],
  reason: (m) => { const d = toolDe(m.tool); return d.benefits[0] ?? (d.tagline || "Passt am besten zu Ihrem Bedarf."); },
  nextStack: (label) => `Ergänzen Sie es danach für: ${label}.`,
  nextComplement: (label) => `Passt gut dazu, für: ${label}.`,
  avoid: (origin) => `Sie nehmen keine Unternehmen aus ${REGION_AUS_DE[origin]} an und würden Ihre Anmeldung ablehnen.`,
  avoidRules: () => "Ihre eigenen Regeln schließen Ihre Situation aus (Wohnsitz der Inhaber, Geschäftsadresse oder Geschäftsmodell), daher würden sie ablehnen.",
};

export const verdictDe = (intent: Intent, r: MatchResult) => buildVerdict(intent, r, VERDICT_DE);
