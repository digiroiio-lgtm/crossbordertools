import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { sitemapEntries } from "@/lib/sitemap-entries";

/**
 * Languages with their own sitemap (/sitemap-<code>.xml), all listed in the /sitemap.xml index.
 * English is the default (no URL prefix); every other language lives under /<code>.
 * To add a language: add its code here once its pages exist.
 */
export const SITEMAP_LOCALES = ["en", "de", "es"] as const;
export type SitemapLocale = (typeof SITEMAP_LOCALES)[number];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const xmlResponse = (xml: string) => new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
const day = (d: string | Date) => new Date(d).toISOString().slice(0, 10);

/** Language of a URL: the first path segment when it is a non-default language code, else "en". */
export function localeOf(url: string): SitemapLocale {
  const first = url.replace(site.url, "").split("/")[1] ?? "";
  return (SITEMAP_LOCALES as readonly string[]).includes(first) && first !== "en" ? (first as SitemapLocale) : "en";
}

export const entriesFor = (locale: SitemapLocale, all: MetadataRoute.Sitemap = sitemapEntries()) => all.filter((e) => localeOf(e.url) === locale);

/** <urlset> for one language, with hreflang alternates and lastmod. */
export function localeSitemap(locale: SitemapLocale): Response {
  const body = entriesFor(locale).map((e) => {
    const alts = Object.entries(e.alternates?.languages ?? {}).map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${esc(lang)}" href="${esc(String(href))}"/>`).join("");
    const lastmod = e.lastModified ? `<lastmod>${day(e.lastModified)}</lastmod>` : "";
    return `<url><loc>${esc(e.url)}</loc>${alts}${lastmod}</url>`;
  }).join("\n");
  return xmlResponse(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`);
}

/** <sitemapindex> listing every language sitemap; lastmod is the newest change in it. */
export function sitemapIndex(): Response {
  const all = sitemapEntries();
  const body = SITEMAP_LOCALES.map((l) => {
    const latest = entriesFor(l, all).map((e) => (e.lastModified ? day(e.lastModified) : "")).sort().at(-1);
    return `<sitemap><loc>${site.url}/sitemap-${l}.xml</loc>${latest ? `<lastmod>${latest}</lastmod>` : ""}</sitemap>`;
  }).join("\n");
  return xmlResponse(`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`);
}
