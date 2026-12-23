import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { tools, toolsInCategory, getTool } from "@/data/tools";
import { categories } from "@/data/categories";
import { calculators } from "@/lib/calculators";
import { MIN_TOOLS_TO_INDEX } from "@/data/seo";
import { comparisons } from "@/data/comparisons";
import { guides } from "@/data/guides";
import { playbooks } from "@/data/playbooks";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { questions } from "@/data/questions";
import { questionsDe } from "@/data/de/questions";
import { calculatorsDe } from "@/lib/calculators-de";
import { alternativePages } from "@/lib/alternatives";
import { profileOf } from "@/lib/match/score";
import { guidesDe } from "@/data/de/guides";
import { hasDe } from "@/lib/tool-de";
import { categoriesDe } from "@/data/de/categories";
import { COUNTRY_PAGES } from "@/lib/country-pages";
import { mcpServers } from "@/data/mcp";
import { esPagePairs } from "@/lib/es-pages";
const MCP_CHECKED = mcpServers.map((m) => m.checkedAt).sort().at(-1)!;
import { COUNTRY_CHECKS } from "@/data/country-checks";

/** Last significant content change of the site's static pages (update when they change). */
const SITE_UPDATED = "2026-12-18";

/** Newest per-country eligibility check (country pages change when it does). */
const COUNTRY_CHECKED = Object.values(COUNTRY_CHECKS).map((c) => c.checkedAt).sort().at(-1) ?? SITE_UPDATED;

/** Newest verification date among the given tools — the page content changes when their data does. */
const latest = (slugs: string[]) =>
  slugs.map((s) => getTool(s)).filter((t) => !!t).map((t) => profileOf(t!).verification.checkedAt ?? "").sort().at(-1) || SITE_UPDATED;

/** Every indexable canonical URL of the site, all languages, with hreflang alternates and real change dates. */
export function sitemapEntries(): MetadataRoute.Sitemap {
  const all = tools.map((t) => t.slug);
  const entries: [string, string][] = [
    ...["", "/tools", "/stack", "/calculators", "/compare", "/best", "/playbooks", "/alternatives", "/questions", "/resources", "/methodology"].map((p): [string, string] => [p, latest(all)]),
    ...["/disclosure", "/about", "/partners", "/contact", "/terms", "/privacy", "/cookies"].map((p): [string, string] => [p, SITE_UPDATED]),
    ...tools.map((t): [string, string] => [`/tools/${t.slug}`, profileOf(t).verification.checkedAt ?? SITE_UPDATED]),
    ...categories.filter((c) => toolsInCategory(c.slug).length >= MIN_TOOLS_TO_INDEX).map((c): [string, string] => [`/categories/${c.slug}`, latest(toolsInCategory(c.slug).map((t) => t.slug))]),
    ...calculators.map((c): [string, string] => [`/calculators/${c.slug}`, latest(c.partners)]),
    ["/calculators/business-account-eligibility", SITE_UPDATED],
    ...comparisons.map((c): [string, string] => [`/compare/${c.slug}`, latest([c.a, c.b])]),
    ...guides.map((g): [string, string] => [`/best/${g.slug}`, g.reviewedAt]),
    ...playbooks.map((p): [string, string] => [`/playbooks/${p.slug}`, p.reviewedAt]),
    ...alternativePages().map((a): [string, string] => [`/alternatives/${a.base.slug}`, latest([a.base.slug, ...a.alts.map((m) => m.tool.slug)])]),
    ...questions.map((q): [string, string] => [`/questions/${q.slug}`, q.reviewedAt]),
    ["/business-accounts", COUNTRY_CHECKED],
    ["/mcp", MCP_CHECKED],
    ...COUNTRY_PAGES.map((c): [string, string] => [`/business-accounts/${c.enSlug}`, COUNTRY_CHECKED]),
  ];
  const all2: [string, string][] = [...entries, ...languagePairs().map(([, de, d]): [string, string] => [de, d]), ...spanishPairs().map(([, es, d]): [string, string] => [es, d])];
  return all2.map(([p, d]) => { const languages = alternatesFor(p); return { url: `${site.url}${p}`, lastModified: d, ...(languages ? { alternates: { languages } } : {}) }; });
}

let pairCache: [string, string, string][] | undefined;
/** English ↔ German page pairs (EN path, DE path, last change), announced to search engines as language alternates. One source for the sitemap and every page's hreflang. */
export function languagePairs(): [string, string, string][] {
  if (pairCache) return pairCache;
  const all = tools.map((t) => t.slug);
  const pairs: [string, string, string][] = [
    ["", "/de", latest(all)],
    ["/best", "/de/beste", SITE_UPDATED],
    ["/calculators/business-account-eligibility", "/de/rechner/geschaeftskonto-pruefen", SITE_UPDATED],
    ["/playbooks", "/de/plaene", SITE_UPDATED],
    ["/compare", "/de/vergleich", SITE_UPDATED],
    ["/tools", "/de/tools", SITE_UPDATED],
    ["/stack", "/de/tool-stack", latest(all)],
    ["/calculators", "/de/rechner", SITE_UPDATED],
    ...calculatorsDe.map((c): [string, string, string] => [`/calculators/${c.en}`, `/de/rechner/${c.slug}`, SITE_UPDATED]),
    ["/questions", "/de/fragen", SITE_UPDATED],
    ...questionsDe.map((q): [string, string, string] => [`/questions/${q.en}`, `/de/fragen/${q.slug}`, questions.find((x) => x.slug === q.en)?.reviewedAt ?? SITE_UPDATED]),
    ["/resources", "/de/ressourcen", SITE_UPDATED],
    ["/business-accounts", "/de/geschaeftskonten", COUNTRY_CHECKED],
    ["/mcp", "/de/mcp", MCP_CHECKED],
    ...COUNTRY_PAGES.map((c): [string, string, string] => [`/business-accounts/${c.enSlug}`, `/de/geschaeftskonten/${c.deSlug}`, COUNTRY_CHECKED]),
    ["/methodology", "/de/methodik", SITE_UPDATED],
    ["/about", "/de/ueber-uns", SITE_UPDATED],
    ["/contact", "/de/kontakt", SITE_UPDATED],
    ["/disclosure", "/de/affiliate-hinweis", SITE_UPDATED],
    ["/terms", "/de/nutzungsbedingungen", SITE_UPDATED],
    ["/privacy", "/de/datenschutz", SITE_UPDATED],
    ["/cookies", "/de/cookies", SITE_UPDATED],
    ...categoriesDe.filter((c) => toolsInCategory(c.en).length >= MIN_TOOLS_TO_INDEX).map((c): [string, string, string] => [`/categories/${c.en}`, `/de/kategorien/${c.slug}`, latest(toolsInCategory(c.en).map((t) => t.slug))]),
    ["/alternatives", "/de/alternativen", SITE_UPDATED],
    ...comparisons.map((c): [string, string, string] => [`/compare/${c.slug}`, `/de/vergleich/${c.slug}`, latest([c.a, c.b])]),
    ...alternativePages().map((a): [string, string, string] => [`/alternatives/${a.base.slug}`, `/de/alternativen/${a.base.slug}`, latest([a.base.slug, ...a.alts.map((m) => m.tool.slug)])]),
    ...tools.filter((t) => hasDe(t.slug)).map((t): [string, string, string] => [`/tools/${t.slug}`, `/de/tools/${t.slug}`, profileOf(t).verification.checkedAt ?? SITE_UPDATED]),
    ...playbooks.filter((p) => PLAYBOOKS_DE[p.slug]).map((p): [string, string, string] => [`/playbooks/${p.slug}`, `/de/plaene/${PLAYBOOKS_DE[p.slug].slug}`, p.reviewedAt]),
    ...guidesDe.map((g): [string, string, string] => [`/best/${g.en}`, `/de/beste/${g.slug}`, guides.find((x) => x.slug === g.en)?.reviewedAt ?? SITE_UPDATED]),
  ];
  return (pairCache = pairs);
}

let spanishCache: [string, string, string][] | undefined;
/** English ↔ Spanish page pairs (EN path, ES path, last change): the Spanish pilot (30 pages). */
export function spanishPairs(): [string, string, string][] {
  return (spanishCache ??= esPagePairs().map(([en, es]): [string, string, string] => [en, es, lastEnChange(en)]));
}
const lastEnChange = (en: string) => sitemapEntriesEnDe().get(en) ?? SITE_UPDATED;
let enDeCache: Map<string, string> | undefined;
function sitemapEntriesEnDe(): Map<string, string> {
  if (!enDeCache) { enDeCache = new Map(); for (const [en, , d] of languagePairs()) enDeCache.set(en, d); }
  return enDeCache;
}

let groupCache: Map<string, Record<string, string>> | undefined;
/** hreflang group of a path: English plus every translation of it (de, es), with x-default = English. */
export function alternatesFor(path: string): Record<string, string> | undefined {
  if (!groupCache) {
    const byEn = new Map<string, { de?: string; es?: string }>();
    for (const [en, de] of languagePairs()) byEn.set(en, { ...byEn.get(en), de });
    for (const [en, es] of spanishPairs()) byEn.set(en, { ...byEn.get(en), es });
    groupCache = new Map();
    for (const [en, t] of byEn) {
      const g: Record<string, string> = { en: `${site.url}${en}`, ...(t.de ? { de: `${site.url}${t.de}` } : {}), ...(t.es ? { es: `${site.url}${t.es}` } : {}), "x-default": `${site.url}${en}` };
      groupCache.set(en, g); if (t.de) groupCache.set(t.de, g); if (t.es) groupCache.set(t.es, g);
    }
  }
  return groupCache.get(path);
}

let modCache: Map<string, string> | undefined;
/** Last real content change of an indexable page (the sitemap's lastmod), or undefined. */
export function lastModified(path: string): string | undefined {
  modCache ??= new Map(sitemapEntries().map((e) => [e.url.replace(site.url, ""), String(e.lastModified)]));
  return modCache.get(path);
}

