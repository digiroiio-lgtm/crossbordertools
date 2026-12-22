import { describe, expect, it } from "vitest";
import { alternativePages } from "@/lib/alternatives";
import { COUNTRY_PAGES } from "@/lib/country-pages";
import { sitemapEntries } from "@/lib/sitemap-entries";
import { site } from "@/lib/site";

describe("internal link blocks", () => {
  it("only link pages that are in the sitemap, in both languages", () => {
    const urls = new Set(sitemapEntries().map((e) => e.url.replace(site.url, "")));
    const linked = [
      ...alternativePages().flatMap((a) => [`/alternatives/${a.base.slug}`, `/de/alternativen/${a.base.slug}`]),
      ...COUNTRY_PAGES.flatMap((c) => [`/business-accounts/${c.enSlug}`, `/de/geschaeftskonten/${c.deSlug}`]),
    ];
    for (const p of linked) expect(urls.has(p), p).toBe(true);
  });
});
