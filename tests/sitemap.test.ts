import { describe, expect, it } from "vitest";
import { sitemapEntries } from "@/lib/sitemap-entries";
import { entriesFor, localeOf, SITEMAP_LOCALES } from "@/lib/sitemap-xml";
import { site } from "@/lib/site";

describe("sitemaps", () => {
  const all = sitemapEntries();
  it("list each canonical URL once, never redirects or private paths", () => {
    const urls = all.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const u of urls) {
      expect(u.startsWith(site.url), u).toBe(true);
      expect(u, u).not.toMatch(/\/(go|api|admin|find|de\/finder)(\/|$)|[?#]/);
    }
  });
  it("split every URL into exactly one language sitemap", () => {
    const parts = SITEMAP_LOCALES.map((l) => entriesFor(l, all).length);
    expect(parts.reduce((a, b) => a + b, 0)).toBe(all.length);
    expect(localeOf(`${site.url}/de/tools`)).toBe("de");
    expect(localeOf(`${site.url}/tools/deel`)).toBe("en");
    expect(localeOf(site.url)).toBe("en");
  });
  it("give every German page an English pair, x-default and a change date", () => {
    for (const e of entriesFor("de", all)) {
      const l = e.alternates?.languages as Record<string, string> | undefined;
      expect(l?.de, e.url).toBe(e.url);
      expect(l?.en, e.url).toBeTruthy();
      expect(l?.["x-default"], e.url).toBe(l?.en);
      expect(e.lastModified, e.url).toBeTruthy();
    }
  });
});
