import { describe, expect, it } from "vitest";
import { pageMeta, seo, languagesFor, fullTitle } from "@/lib/seo/meta";
import { pageSchema, localizedToolUrl } from "@/lib/seo/schema";
import { languagePairs, sitemapEntries } from "@/lib/sitemap-entries";
import { site } from "@/lib/site";
import { hasDe } from "@/lib/tool-de";
import { tools } from "@/data/tools";

describe("central page metadata", () => {
  it("builds canonical, hreflang, Open Graph and Twitter from one input", () => {
    const m = pageMeta({ locale: "de", path: "/de/vergleich", title: "Vergleich", description: "Beschreibung" });
    expect(m.title).toEqual({ absolute: `Vergleich | ${site.name}` });
    expect(m.alternates?.canonical).toBe(`${site.url}/de/vergleich`);
    expect(m.alternates?.languages).toEqual({ en: `${site.url}/compare`, de: `${site.url}/de/vergleich`, "x-default": `${site.url}/compare` });
    const og = m.openGraph as Record<string, unknown>;
    expect(og).toMatchObject({ title: `Vergleich | ${site.name}`, url: `${site.url}/de/vergleich`, siteName: site.name, type: "website", locale: "de_DE", alternateLocale: ["en_US"] });
    expect((og.images as { url: string }[])[0].url).toContain("/og?");
    expect(m.twitter).toMatchObject({ card: "summary_large_image", title: `Vergleich | ${site.name}` });
  });

  it("keeps noindex pages out of search without a canonical", () => {
    const m = seo("en", { title: "Find", description: "x", robots: { index: false, follow: true } });
    expect(m.robots).toEqual({ index: false, follow: true });
    expect(m.alternates).toBeUndefined();
  });

  it("adds the site name to a title exactly once", () => {
    expect(fullTitle(`A | ${site.name}`)).toBe(`A | ${site.name}`);
    expect(fullTitle("A")).toBe(`A | ${site.name}`);
  });
});

describe("language pairs", () => {
  const urls = new Set(sitemapEntries().map((e) => e.url));
  it("every pair points both ways and both pages are in the sitemap", () => {
    for (const [en, de] of languagePairs()) {
      expect(languagesFor(en)).toEqual(languagesFor(de));
      expect(urls.has(`${site.url}${en}`), en).toBe(true);
      expect(urls.has(`${site.url}${de}`), de).toBe(true);
    }
  });
  it("no page is paired twice", () => {
    const seen = languagePairs().flatMap(([en, de]) => [en, de]);
    expect(new Set(seen).size).toBe(seen.length);
  });
});

describe("structured data", () => {
  it("links WebPage, WebSite, Organization and BreadcrumbList in one graph", () => {
    const g = pageSchema({ locale: "de", path: "/de/beste", title: "Ratgeber", crumbs: [{ name: "Ratgeber", path: "/de/beste" }] })["@graph"] as Record<string, any>[];
    const page = g.find((n) => n["@type"] === "WebPage")!;
    expect(page.inLanguage).toBe("de");
    expect(page.isPartOf["@id"]).toBe(g.find((n) => n["@type"] === "WebSite")!["@id"]);
    const crumbs = g.find((n) => n["@type"] === "BreadcrumbList")!;
    expect(page.breadcrumb["@id"]).toBe(crumbs["@id"]);
    expect(crumbs.itemListElement[0]).toMatchObject({ name: "Startseite", item: `${site.url}/de` });
    expect(g.every((n) => !("@context" in n))).toBe(true);
  });
  it("German pages link German tool pages when they exist", () => {
    for (const t of tools) {
      expect(localizedToolUrl(t.slug, "de")).toBe(`${site.url}${hasDe(t.slug) ? "/de" : ""}/tools/${t.slug}`);
      expect(localizedToolUrl(t.slug, "en")).toBe(`${site.url}/tools/${t.slug}`);
    }
  });
});

describe("seo() guards", () => {
  it("refuses a page with neither a canonical nor an explicit noindex", () => {
    expect(() => seo("en", { title: "No canonical", description: "x".repeat(60) })).toThrow(/no canonical/);
    expect(seo("en", { title: "Private", description: "x".repeat(60), robots: { index: false, follow: true } }).robots).toEqual({ index: false, follow: true });
  });
});
