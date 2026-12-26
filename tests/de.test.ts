import { describe, expect, it } from "vitest";
import { guidesDe } from "@/data/de/guides";
import { toolsDe } from "@/data/de/tools";
import { getGuide } from "@/data/guides";
import { getTool } from "@/data/tools";
import { profileOf } from "@/lib/match/score";
import { rankGuide, listYear } from "@/lib/guides";
import { yearTitleDe } from "@/lib/de";
import { toolTextDe } from "@/data/de/tool-text";
import { tools } from "@/data/tools";
import { parseIntent } from "@/lib/match/intent";
import { findMatches } from "@/lib/match/match";
import { noteDe, slimDe, summarizeDe } from "@/lib/match/de";
import { categoriesDe } from "@/data/de/categories";
import { categories } from "@/data/categories";
import { seoForCategory } from "@/data/seo";
import { toolsInCategory } from "@/data/tools";
import { feeTables } from "@/data/fee-tables";
import { feeTablesDe } from "@/data/de/fee-tables";

/** Money/percent amounts in German text ("29,95 $", "6.000 $", "0,23 %", "15 ¢", "50 £"), as plain numbers. */
const deAmounts = (s: string) =>
  [...s.matchAll(/(\d{1,3}(?:\.\d{3})*(?:,\d+)?|\d+(?:,\d+)?)\s?(?:\$|£|€|%|¢)/g)].map((m) => Number(m[1].replace(/\./g, "").replace(",", ".")));

/** Every number in English text ("$29.95", "$6,000", "0.23%"), as plain numbers. */
const enNumbers = (s: string) => new Set([...s.matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => Number(m[0].replace(/,/g, ""))));

const toolText = (slug: string) => {
  const t = getTool(slug);
  return t ? JSON.stringify([t, profileOf(t)]) : "";
};

describe("German pages", () => {
  it("every German price amount exists in the English tool data", () => {
    for (const [slug, d] of Object.entries(toolsDe)) {
      expect(getTool(slug), slug).toBeTruthy();
      if (!d.price) continue;
      const en = enNumbers(toolText(slug));
      for (const n of deAmounts(d.price)) expect(en.has(n), `${slug}: ${n} in "${d.price}"`).toBe(true);
    }
  });

  it("every amount in a German guide exists in the English guide or its tools", () => {
    for (const g of guidesDe) {
      const en = getGuide(g.en);
      expect(en, g.en).toBeTruthy();
      const corpus = enNumbers(JSON.stringify(en) + en!.tools.map(toolText).join(" "));
      for (const n of deAmounts(JSON.stringify(g))) expect(corpus.has(n), `${g.slug}: ${n}`).toBe(true);
    }
  });

  it("titles and descriptions fit search results; ranked tools have German text", () => {
    for (const g of guidesDe) {
      const en = getGuide(g.en)!;
      expect(`${yearTitleDe(g.title, listYear(en.reviewedAt))} | YourGrowthTools`.length, g.slug).toBeLessThanOrEqual(70);
      expect(g.description.length, g.slug).toBeLessThanOrEqual(160);
      for (const m of rankGuide(en)) expect(toolsDe[m.tool.slug], `${g.slug}: ${m.tool.slug}`).toBeTruthy();
    }
    expect(new Set(guidesDe.map((g) => g.slug)).size).toBe(guidesDe.length);
  });

  it("never links a German reader to a tool page that doesn't exist", async () => {
    const { toolHref } = await import("@/lib/de");
    for (const t of tools) expect(toolHref(t.slug, "de"), t.slug).toBe(toolTextDe[t.slug] ? `/de/tools/${t.slug}` : `/tools/${t.slug}`);
    expect(toolHref("stripe", "de")).toBe("/de/tools/stripe");
    expect(toolHref("mukellef", "de")).toBe("/de/tools/mukellef");
  });

  it("every amount in the German tool texts exists in the English tool data", () => {
    // Missing German text never blocks a release: the German pages hide those fields instead.
    // Run `npm run de:missing` to export them for the monthly translation batch.
    const missing = tools.map((t) => t.slug).filter((s) => !toolTextDe[s]);
    if (missing.length) console.warn(`German text missing for ${missing.length} tool(s): ${missing.join(", ")}`);
    expect(Object.keys(toolTextDe).filter((s) => !getTool(s)), "German text for unknown tools").toEqual([]);
    const bad: string[] = [];
    for (const [slug, d] of Object.entries(toolTextDe)) {
      const en = enNumbers(toolText(slug));
      for (const n of deAmounts(JSON.stringify(d))) if (!en.has(n)) bad.push(`${slug}: ${n}`);
    }
    expect(bad).toEqual([]);
  });

  it("German finder output has no English notes left", () => {
    const queries = ["Geschäftskonto für meine GmbH aus der Türkei", "E-Mail-Marketing für meinen Onlineshop unter 50 €", "Mitarbeiter in Deutschland einstellen, 10 Personen",
      "Buchhaltung und Rechnungen, kostenlos", "B2B-Kunden in den USA finden mit HubSpot", "Website mit KI erstellen", "Verträge elektronisch unterschreiben", "CRM für 5 Personen, Budget 100 $"];
    for (const q of queries) {
      const intent = parseIntent(q);
      expect(intent.needs.length, q).toBeGreaterThan(0);
      for (const m of findMatches(intent).results) for (const c of m.score.breakdown) expect(noteDe(c.note, intent), `${q}: ${c.note}`).toBeTruthy();
      for (const m of findMatches(intent).results) {
        const d = slimDe(m, intent);
        if (toolTextDe[m.tool.slug]) expect(d.tagline, m.tool.slug).toBeTruthy();
        // Never English text in place of a missing translation.
        else expect([d.tagline, ...d.benefits, ...d.bestFor].join(""), m.tool.slug).toBe("");
      }
      expect(summarizeDe(intent).join(" "), q).not.toMatch(/Budget \$|Just you|Based in/);
    }
  });

  it("German category pages keep every amount of the English page and fit search results", () => {
    /** Money/percent amounts in English text ("$29.95", "£4.50", "€24", "0.23%", "30¢"), as plain numbers. */
    const enAmounts = (s: string) =>
      [...s.matchAll(/[$£€](\d[\d,]*(?:\.\d+)?)|(\d[\d,]*(?:\.\d+)?)\s?(?:%|¢)/g)].map((m) => Number((m[1] ?? m[2]).replace(/,/g, "")));
    /** Every number in German text ("1.999", "0,23"), as plain numbers. */
    const deNumbers = (s: string) =>
      new Set([...s.matchAll(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g)].map((m) => Number(m[0].replace(/\./g, "").replace(",", "."))));
    expect(categoriesDe.map((c) => c.en)).toEqual(categories.map((c) => c.slug));
    expect(new Set(categoriesDe.map((c) => c.slug)).size).toBe(categoriesDe.length);
    for (const d of categoriesDe) {
      const c = categories.find((x) => x.slug === d.en)!;
      const en = seoForCategory(c.slug, c.name, c.description, toolsInCategory(c.slug).map((t) => t.name));
      const { title: _title, ...enBody } = en;
      const enText = JSON.stringify([enBody.h1, enBody.description, enBody.intro, enBody.faqs]);
      const deText = JSON.stringify([d.h1, d.description, d.intro, d.faqs]);
      expect(d.slug, d.en).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(d.title.length, d.slug).toBeLessThanOrEqual(47);
      expect(d.description.length, d.slug).toBeLessThanOrEqual(160);
      expect(d.faqs.length, d.slug).toBe(en.faqs.length);
      // Same amounts both ways, and every number of the English page (counts, dates) appears in German.
      const de = deNumbers(deText);
      for (const n of enAmounts(enText)) expect(de.has(n), `${d.slug}: ${n} missing`).toBe(true);
      for (const n of enNumbers(enText)) expect(de.has(n), `${d.slug}: number ${n} missing`).toBe(true);
      const enSet = new Set(enAmounts(enText));
      for (const n of deAmounts(deText)) expect(enSet.has(n), `${d.slug}: ${n} not in English`).toBe(true);
    }
  });

  it("German fee tables keep the English rows, FAQs and amounts", () => {
    for (const slug of Object.keys(feeTablesDe)) expect(feeTables[slug], slug).toBeTruthy();
    expect(Object.values(feeTables).every((f) => f.de), "every fee table has a German version").toBe(true);
    for (const [slug, f] of Object.entries(feeTables)) {
      if (!f.de) continue;
      if (f.de.region) {
        // The German market's own table: must cite the vendor's official German page.
        const host = (u: string) => new URL(u).hostname.replace(/^www\./, "");
        expect(f.de.source && host(f.de.source), slug).toBe(host(f.source));
        expect(f.de.faqs.length, slug).toBeGreaterThan(0);
        continue;
      }
      expect(f.de.rows.length, slug).toBe(f.rows.length);
      expect(f.de.faqs.length, slug).toBe(f.faqs.length);
      const en = enNumbers(JSON.stringify([f.rows, f.faqs]));
      for (const n of deAmounts(JSON.stringify([f.de.rows, f.de.faqs]))) expect(en.has(n), `${slug}: ${n}`).toBe(true);
    }
  });
});
