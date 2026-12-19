import type { Metadata } from "next";
import { site } from "@/lib/site";
import { languagePairs } from "@/lib/sitemap-entries";

/**
 * The one place page metadata is built: title, description, canonical, hreflang, Open Graph,
 * Twitter card and robots. Every page calls pageMeta(); nothing sets these tags by hand.
 */
export type Locale = "en" | "de";

const OG_LOCALE: Record<Locale, string> = { en: "en_US", de: "de_DE" };

/** Page-type label shown on the share image, from the first path segment. */
const KICKERS: Record<string, [string, string]> = {
  tools: ["Tool review", "Tool-Profil"], categories: ["Category", "Kategorie"], kategorien: ["Category", "Kategorie"],
  compare: ["Comparison", "Vergleich"], vergleich: ["Comparison", "Vergleich"], best: ["Best tools", "Bestenliste"], beste: ["Best tools", "Bestenliste"],
  alternatives: ["Alternatives", "Alternativen"], alternativen: ["Alternatives", "Alternativen"], playbooks: ["Playbook", "Plan"], plaene: ["Playbook", "Plan"],
  questions: ["Question", "Frage"], fragen: ["Question", "Frage"], calculators: ["Calculator", "Rechner"], rechner: ["Calculator", "Rechner"],
  "business-accounts": ["Business accounts", "Geschäftskonten"], geschaeftskonten: ["Business accounts", "Geschäftskonten"],
  stack: ["Tool stack", "Tool-Stack"], "tool-stack": ["Tool stack", "Tool-Stack"], resources: ["Resources", "Ressourcen"], ressourcen: ["Resources", "Ressourcen"],
};
export function kickerFor(path: string, locale: Locale): string {
  const seg = path.replace(/^\/de/, "").split("/")[1] ?? "";
  const k = KICKERS[seg];
  return k ? k[locale === "de" ? 1 : 0] : locale === "de" ? "Business-Software im Vergleich" : "Business tools compared";
}

let pairMap: Map<string, { en: string; de: string }> | undefined;
/** hreflang alternates for a path, from the same EN↔DE pairs as the sitemap. */
export function languagesFor(path: string): Record<string, string> | undefined {
  if (!pairMap) {
    pairMap = new Map();
    for (const [en, de] of languagePairs()) { pairMap.set(en, { en, de }); pairMap.set(de, { en, de }); }
  }
  const p = pairMap.get(path);
  return p ? { en: `${site.url}${p.en}`, de: `${site.url}${p.de}`, "x-default": `${site.url}${p.en}` } : undefined;
}

export const fullTitle = (title: string) => (title.endsWith(`| ${site.name}`) ? title : `${title} | ${site.name}`);
export const absUrl = (path: string) => `${site.url}${path}`;

export function ogImageUrl(title: string, path: string, locale: Locale): string {
  const q = new URLSearchParams({ t: title.replace(` | ${site.name}`, ""), k: kickerFor(path, locale), l: locale });
  return `${site.url}/og?${q.toString()}`;
}

export interface PageMetaInput {
  locale: Locale;
  /** Site-relative path of the page, e.g. "/tools/wise-business" or "/de/tools/wise-business" ("" for the home page). */
  path: string;
  /** Page title without the site name (it is added once here). */
  title: string;
  description: string;
  /** Kept out of search results: no canonical, no hreflang. */
  noindex?: boolean;
  ogType?: "website" | "article";
}

export function pageMeta({ locale, path, title, description, noindex, ogType = "website" }: PageMetaInput): Metadata {
  const t = fullTitle(title);
  const url = absUrl(path);
  const languages = noindex ? undefined : languagesFor(path);
  const image = { url: ogImageUrl(t, path, locale), width: 1200, height: 630, alt: t };
  return {
    title: { absolute: t },
    description,
    ...(noindex ? { robots: { index: false, follow: true } } : { alternates: { canonical: url, ...(languages ? { languages } : {}) } }),
    openGraph: {
      title: t, description, url, siteName: site.name, type: ogType, locale: OG_LOCALE[locale],
      ...(languages ? { alternateLocale: [OG_LOCALE[locale === "en" ? "de" : "en"]] } : {}),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: t, description, images: [image.url] },
  };
}

/** Defaults for a language's root layout; every page overrides them through pageMeta(). */
export function siteMeta(locale: Locale): Metadata {
  const title = locale === "de" ? "Business-Software im Vergleich" : "Business Tools Compared & Matched to You";
  const description = locale === "de"
    ? "Business-Software unabhängig verglichen: Geschäftskonten, Zahlungen, Rechnungen, E-Mail-Marketing und mehr, mit geprüften Preisen und Länderregeln."
    : site.description;
  const base = pageMeta({ locale, path: locale === "de" ? "/de" : "", title, description });
  // No canonical or hreflang here: a page without its own pageMeta() (e.g. a 404) must not claim the home page's URL.
  return {
    metadataBase: new URL(site.url),
    title: { default: fullTitle(title), template: `%s | ${site.name}` },
    description,
    openGraph: { ...base.openGraph, url: undefined },
    twitter: base.twitter,
  };
}

/**
 * Normalises a page's own metadata through pageMeta(): the page names its title, description and
 * canonical path; hreflang, Open Graph, Twitter and robots always come from here.
 */
export function seo(locale: Locale, m: Metadata): Metadata {
  const t = m.title;
  const title = typeof t === "string" ? t : t && typeof t === "object" && "absolute" in t ? String(t.absolute) : "";
  const canonical = m.alternates?.canonical;
  const raw = typeof canonical === "string" ? canonical : canonical instanceof URL ? canonical.pathname : canonical?.url?.toString() ?? "";
  const path = raw === "/" ? "" : raw;
  const r = m.robots;
  const noindex = !!r && typeof r === "object" && r.index === false;
  const out = pageMeta({ locale, path, title, description: m.description ?? "", noindex: noindex || !raw });
  if (noindex && typeof r === "object" && r.follow === false) out.robots = { index: false, follow: false };
  return out;
}
