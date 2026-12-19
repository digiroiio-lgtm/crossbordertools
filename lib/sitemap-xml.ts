import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Sitemap XML for one language: German pages live under /de, everything else is English. */
export function sitemapXml(entries: MetadataRoute.Sitemap, locale: "en" | "de"): Response {
  const de = `${site.url}/de`;
  const isDe = (u: string) => u === de || u.startsWith(`${de}/`);
  const urls = entries.filter((e) => (locale === "de" ? isDe(e.url) : !isDe(e.url)));
  const body = urls.map((e) => {
    const lastmod = e.lastModified ? `<lastmod>${esc(new Date(e.lastModified).toISOString().slice(0, 10))}</lastmod>` : "";
    const alts = Object.entries(e.alternates?.languages ?? {}).map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${esc(lang)}" href="${esc(String(href))}"/>`).join("");
    return `<url><loc>${esc(e.url)}</loc>${alts}${lastmod}</url>`;
  }).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
