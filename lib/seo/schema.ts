import { hasEs } from "@/lib/es-pages";
import { site } from "@/lib/site";
import { hasDe } from "@/lib/tool-de";
import { lastModified } from "@/lib/sitemap-entries";
import { absUrl, fullTitle, type Locale } from "@/lib/seo/meta";

/**
 * The one place page structured data is built. Every page outputs a single JSON-LD @graph:
 * Organization + WebSite + WebPage (+ BreadcrumbList) + the page's own nodes, linked by @id.
 */
export const ORG_ID = `${site.url}/#organization`;
const homeOf = (locale: Locale) => (locale === "en" ? "" : `/${locale}`);
const websiteId = (locale: Locale) => `${site.url}${homeOf(locale)}/#website`;

/** A tool's page URL in the page's language: German pages link to the German tool page when one exists. */
export const localizedToolUrl = (slug: string, locale: Locale) =>
  absUrl(locale === "de" && hasDe(slug) ? `/de/tools/${slug}` : locale === "es" && hasEs(slug) ? `/es/herramientas/${slug}` : `/tools/${slug}`);

export type Crumb = { name: string; path: string };
type Node = Record<string, unknown>;

export interface PageSchemaInput {
  locale: Locale;
  path: string;
  title?: string;
  description?: string;
  /** Trail to this page; the home page is added in front when missing. */
  crumbs?: Crumb[];
  pageType?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "ItemPage" | "FAQPage";
  /** The page's own nodes (ItemList, SoftwareApplication, FAQPage, …); their @context is dropped. */
  extra?: Node[];
  /** The home page also declares the site search. */
  home?: boolean;
  datePublished?: string;
}

const strip = ({ "@context": _c, ...rest }: Node) => rest;

export function pageSchema({ locale, path, title, description, crumbs, pageType = "WebPage", extra = [], home, datePublished }: PageSchemaInput): Node {
  const url = absUrl(path || "");
  const pageId = `${url}#webpage`;
  const crumbId = `${url}#breadcrumb`;
  const modified = lastModified(path);
  const org: Node = {
    "@type": "Organization", "@id": ORG_ID, name: site.name, legalName: site.legal.entity, url: site.url,
    logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png`, width: 512, height: 512 }, email: site.legal.email,
    sameAs: [site.social.linkedin],
    ...(home && locale === "en" ? { slogan: site.tagline } : {}),
  };
  const website: Node = {
    "@type": "WebSite", "@id": websiteId(locale), name: site.name, url: absUrl(homeOf(locale)), inLanguage: locale, publisher: { "@id": ORG_ID },
    ...(home ? { potentialAction: { "@type": "SearchAction", target: `${site.url}${locale === "de" ? "/de/finder" : "/find"}?q={search_term_string}`, "query-input": "required name=search_term_string" } } : {}),
  };
  const page: Node = {
    "@type": pageType, "@id": pageId, url, ...(title ? { name: fullTitle(title) } : {}), ...(description ? { description } : {}), inLanguage: locale,
    isPartOf: { "@id": websiteId(locale) }, publisher: { "@id": ORG_ID },
    ...(home ? { about: { "@id": ORG_ID } } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(modified ? { dateModified: modified } : {}),
    ...(crumbs?.length ? { breadcrumb: { "@id": crumbId } } : {}),
  };
  const nodes: Node[] = [org, website, page];
  const homePath = homeOf(locale);
  if (crumbs?.length && crumbs[0].path !== homePath && crumbs[0].path !== "/") crumbs = [{ name: locale === "de" ? "Startseite" : locale === "es" ? "Inicio" : "Home", path: homePath }, ...crumbs];
  if (crumbs?.length) {
    nodes.push({
      "@type": "BreadcrumbList", "@id": crumbId,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absUrl(c.path) })),
    });
  }
  for (const n of extra) {
    if (n["@type"] === "BreadcrumbList") continue; // the trail comes from crumbs
    nodes.push(strip(n));
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}
