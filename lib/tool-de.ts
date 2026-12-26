import { splitTopLevel } from "@/lib/tool-seo";
import type { Tool } from "@/data/types";
import type { Faq } from "@/data/seo";
import { toolTextDe } from "@/data/de/tool-text";
import { toolsDe } from "@/data/de/tools";
import { toolDescriptionsDe } from "@/data/de/tool-descriptions";
import { guidesDe } from "@/data/de/guides";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { playbooks } from "@/data/playbooks";
import { profileOf } from "@/lib/match/score";
import { needOfTool } from "@/lib/match/match";
import { NEED_LABELS_DE, USECASE_LABELS_DE } from "@/lib/match/labels-de";
import { alternativesOf, prettyIntegration } from "@/lib/tool-seo";
import { pairsOf, toolFit } from "@/lib/tool-fit";
import { monatLabel, REGION_DE } from "@/lib/de";

/**
 * German tool page content, built from the reviewed German translations and the verified
 * profile. Nothing here adds facts: a field without a German translation is left out.
 */
const oder = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} oder ${xs.at(-1)}` : xs[0] ?? "");
const und = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} und ${xs.at(-1)}` : xs[0] ?? "");
const PRICING_DE = { "free-plan": "hat einen Gratis-Tarif und Bezahltarife für mehr Funktionen", subscription: "wird als Monatsabo verkauft", quote: "hat Preise auf Anfrage", usage: "rechnet pro Transaktion ab", "no-monthly-fee": "hat keine Monatsgebühr; Sie zahlen pro Transaktion" } as const;

export const hasDe = (slug: string) => Boolean(toolTextDe[slug]);

/** Link to the German tool page, or to the English one when no German page exists. */
export const toolHrefDe = (slug: string) => (hasDe(slug) ? `/de/tools/${slug}` : `/tools/${slug}`);

export function blockedDe(tool: Tool): string[] {
  const p = profileOf(tool);
  if (!p.notForCompaniesIn?.length || p.verification.countries !== "verified") return [];
  return p.notForCompaniesIn.filter((r) => !(r === "DE" && p.notForCompaniesIn!.includes("EU"))).map((r) => REGION_DE[r]);
}

export function toolPageDe(tool: Tool) {
  const t = toolTextDe[tool.slug]!;
  const p = profileOf(tool);
  const verified = p.verification.pricing === "verified" && p.verification.checkedAt;
  const price = verified ? (toolsDe[tool.slug]?.price ?? t.price) : undefined;
  const blocked = blockedDe(tool);
  const fit = toolFit(tool);
  const pairs = pairsOf(tool).map(({ tool: x }) => {
    const need = needOfTool(x);
    return { tool: x, purpose: need ? NEED_LABELS_DE[need] : "", tagline: toolTextDe[x.slug]?.tagline ?? "" };
  });
  const guideDe = fit.guide && guidesDe.find((g) => g.en === fit.guide!.slug);
  const pb = playbooks.find((x) => x.steps.some((s) => s.tools.includes(tool.slug)) && PLAYBOOKS_DE[x.slug]);
  return {
    tagline: t.tagline,
    description: toolDescriptionsDe[tool.slug] ?? t.tagline,
    bestFor: toolsDe[tool.slug]?.bestFor ?? t.bestFor,
    benefits: t.benefits,
    ctaLabel: t.ctaLabel,
    price,
    checkedAt: p.verification.checkedAt,
    jobs: p.useCases.slice(0, 5).map((u) => USECASE_LABELS_DE[u]),
    skipIf: [
      ...(blocked.length ? [`Ihre Firma ist in ${oder(blocked)} registriert: ${tool.name} nimmt sie nicht an`] : []),
      ...t.limitations.filter((l) => !blocked.some((r) => l.includes(r))),
    ],
    pairs,
    integrations: p.verification.integrations === "verified" ? p.integrations.map(prettyIntegration) : [],
    finderQuery: p.useCases[0] ? USECASE_LABELS_DE[p.useCases[0]] : undefined,
    guideDe: guideDe ? { href: `/de/beste/${guideDe.slug}`, h1: guideDe.h1 } : undefined,
    planDe: pb ? { href: `/de/plaene/${PLAYBOOKS_DE[pb.slug].slug}`, h1: PLAYBOOKS_DE[pb.slug].h1 } : undefined,
    blocked,
    pricingModel: PRICING_DE[p.pricing.model],
  };
}

/** Titles matched to what German searchers type, where the default doesn't. */
const TITLE_DE: Record<string, string> = { "revolut-business": "Revolut Business: Geschäftskonto, Kosten & Tarife" };
export function toolTitleDe(tool: Tool) {
  if (TITLE_DE[tool.slug]) return TITLE_DE[tool.slug];
  const full = `${tool.name}: Preise, Funktionen & Alternativen`;
  return full.length > 52 ? `${tool.name}: Preise & Alternativen` : full;
}

export function toolDescriptionDe(tool: Tool): string {
  const d = toolPageDe(tool);
  const alts = alternativesOf(tool).slice(0, 2).map((x) => x.name);
  const opts = [
    d.price && alts.length ? `${tool.name} Preise: ${d.price}. Vor- und Nachteile und Alternativen wie ${und(alts)}.` : "",
    d.price ? `${tool.name} Preise: ${d.price}. Vor- und Nachteile und Alternativen.` : "",
    d.price ? `${tool.name} Preise: ${d.price.replace(/[.\s]+$/, "")}.` : "",
    ...(d.price ? splitTopLevel(d.price).map((_, i, parts) => parts.slice(0, parts.length - 1 - i).join("; ")).filter(Boolean).flatMap((short) => [`${tool.name} Preise: ${short.replace(/[.,]$/, "")}. Tarife, Vor- und Nachteile und Alternativen.`, `${tool.name} Preise: ${short.replace(/[.,]$/, "")}.`]) : []),
    `${tool.name}: Preise, Funktionen, Vor- und Nachteile, für wen es passt${alts.length ? ` und Alternativen wie ${und(alts)}` : ""}. ${d.tagline}`,
    `${tool.name}: Preise, Funktionen, Vor- und Nachteile, für wen es passt${alts.length ? ` und Alternativen wie ${und(alts)}` : ""}.`,
  ].filter(Boolean);
  return opts.find((o) => o.length <= 160) ?? opts.at(-1)!.slice(0, 157) + "…";
}

export function toolFaqsDe(tool: Tool): Faq[] {
  const d = toolPageDe(tool);
  const p = profileOf(tool);
  const faqs: Faq[] = [];
  faqs.push({
    q: `Was kostet ${tool.name}?`,
    a: d.price ? `${d.price} – laut offizieller Website von ${tool.name} (geprüft im ${monatLabel(d.checkedAt!)}). Preise können sich ändern, prüfen Sie sie vor dem Kauf.`
      : `${tool.name} ${d.pricingModel}. Aktuelle Preise haben wir noch nicht geprüft – sehen Sie auf der offiziellen Website nach.`,
  });
  faqs.push({
    q: `Passt ${tool.name} zu meinem Unternehmen?`,
    a: `Gut geeignet für: ${d.bestFor.join("; ")}.${d.skipIf[0] ? ` Achten Sie auf: ${d.skipIf[0].replace(/\.$/, "")}.` : ""}`,
  });
  const pairs = d.pairs.filter((x) => x.purpose);
  if (pairs.length) faqs.push({ q: `Was nutzt man zusammen mit ${tool.name}?`, a: pairs.map((x) => `${x.tool.name} für ${x.purpose}`).join("; ") + "." });
  if (d.blocked.length) {
    faqs.push({ q: `Können in ${oder(d.blocked)} registrierte Firmen ${tool.name} nutzen?`, a: `Nein. Stand ${monatLabel(p.verification.checkedAt!)} nimmt ${tool.name} keine in ${oder(d.blocked)} registrierten Firmen an. Eine Möglichkeit ist eine Firma in einem unterstützten Land.` });
  }
  if (d.integrations.length) faqs.push({ q: `Womit lässt sich ${tool.name} verbinden?`, a: `${tool.name} verbindet sich unter anderem mit ${und(d.integrations.slice(0, 6))}.` });
  const alts = alternativesOf(tool).filter((x) => toolTextDe[x.slug]).slice(0, 3);
  if (alts.length) faqs.push({ q: `Was sind die besten Alternativen zu ${tool.name}?`, a: alts.map((x) => `${x.name}: ${toolTextDe[x.slug].tagline.replace(/\.$/, "")}`).join("; ") + "." });
  return faqs;
}

