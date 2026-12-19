import { describe, expect, it } from "vitest";
import { COUNTRY_PAGES, cap, countryData } from "@/lib/country-pages";
import { companyCountry, isIneligible } from "@/lib/match/score";
import { parseIntent } from "@/lib/match/intent";

describe("country pages", () => {
  it("have unique slugs and SEO-safe titles", () => {
    expect(new Set(COUNTRY_PAGES.map((c) => c.enSlug)).size).toBe(COUNTRY_PAGES.length);
    expect(new Set(COUNTRY_PAGES.map((c) => c.deSlug)).size).toBe(COUNTRY_PAGES.length);
    for (const c of COUNTRY_PAGES) {
      expect(`Business Accounts for Companies in ${cap(c.en)} | YourGrowthTools`.length, c.enSlug).toBeLessThanOrEqual(70);
      expect(`Geschäftskonten für Unternehmen ${c.deIn} | YourGrowthTools`.length, c.deSlug).toBeLessThanOrEqual(70);
    }
  });

  it("list a provider as accepting only when the data says so, with a source", () => {
    for (const c of COUNTRY_PAGES) {
      const d = countryData(c);
      for (const r of d.accepts) {
        expect(companyCountry(r.tool, c.region).status, `${c.enSlug} ${r.tool.slug}`).toBe("accepts");
        expect(r.source, `${c.enSlug} ${r.tool.slug}`).toBeTruthy();
      }
      for (const r of d.rejects) expect(isIneligible(r.tool, { ...parseIntent(""), origin: c.region }), `${c.enSlug} ${r.tool.slug}`).toBe(true);
      expect(d.accepts.length + d.rejects.length + d.unverified.length).toBe(d.total);
      const scores = d.accepts.map((r) => r.score ?? 0);
      expect([...scores].sort((a, b) => b - a)).toEqual(scores);
    }
  });
});
