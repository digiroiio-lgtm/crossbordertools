import { describe, expect, it } from "vitest";
import { guides, guideFor } from "@/data/guides";
import { getTool } from "@/data/tools";
import { getCategory } from "@/data/categories";
import { categorySeo } from "@/data/seo";
import { profileOf } from "@/lib/match/score";
import { parseIntent } from "@/lib/match/intent";
import { awardsFor, listYear, rankGuide, yearTitle } from "@/lib/guides";

describe("buyer's guides", () => {
  it("have unique slugs and SEO-safe lengths", () => {
    expect(new Set(guides.map((g) => g.slug)).size).toBe(guides.length);
    for (const g of guides) {
      expect(`${g.title} | YourGrowthTools`.length, g.slug).toBeLessThanOrEqual(70);
      expect(g.description.length, g.slug).toBeLessThanOrEqual(160);
    }
  });

  it("don't target the same H1 as a category page", () => {
    const catH1 = new Set(Object.values(categorySeo).map((c) => c.h1.toLowerCase()));
    for (const g of guides) expect(catH1.has(g.h1.toLowerCase()), g.slug).toBe(false);
  });

  it("rank every listed tool and link to real categories", () => {
    for (const g of guides) {
      for (const s of g.tools) expect(getTool(s), `${g.slug}: ${s}`).toBeTruthy();
      for (const c of g.categories) expect(getCategory(c), `${g.slug}: ${c}`).toBeTruthy();
      const ranked = rankGuide(g);
      expect(ranked.map((m) => m.tool.slug).sort(), g.slug).toEqual([...g.tools].sort());
      expect(ranked.length, g.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it("only quote prices and percentages found in the listed tools' verified data", () => {
    for (const g of guides) {
      const facts = g.tools.map((s) => { const p = profileOf(getTool(s)!); return [p.pricing.note ?? "", ...p.benefits, ...p.limitations].join(" "); }).join(" ").replace(/,/g, "");
      const copy = [g.intro, ...g.howToChoose.map((h) => h.text), ...g.faqs.map((f) => f.a), g.priceTable?.lead ?? "", ...(g.priceTable?.rows ?? []).map((r) => r.price)].join(" ");
      for (const m of copy.matchAll(/[$€£]\s?[\d,.]+|[\d.]+%/g)) {
        const v = m[0].replace(/,/g, "").replace(/\.$/, "");
        expect(facts.includes(v), `${g.slug}: "${m[0]}" not in verified data`).toBe(true);
      }
    }
  });

  it("are suggested for matching searches", () => {
    const q = (s: string) => { const i = parseIntent(s); return guideFor(i.needs[0], i.useCases, i.businessType, s)?.slug; };
    expect(q("cold email software for outreach")).toBe("cold-email-software");
    expect(q("schedule social media posts")).toBe("social-media-scheduling-tools");
    expect(q("pay international contractors")).toBe("pay-international-contractors");
    expect(q("accounting software for my small business")).toBeUndefined();
    expect(q("accounting software for my online store")).toBe("ecommerce-accounting-software");
    expect(q("email marketing for my online store")).toBe("ecommerce-email-marketing");
    expect(q("AI assistant for my inbox")).toBe("ai-email-assistants");
    expect(q("AI meeting note taker")).toBe("ai-meeting-note-takers");
    expect(q("e-signature for contracts")).toBe("e-signature-software");
    expect(q("free CRM for my small business")).toBe("free-crm-software");
    expect(q("CRM for my sales team")).toBeUndefined();
    expect(q("how to get paid by international clients")).toBe("receive-international-payments");
    expect(q("returns management for my online store")).toBe("ecommerce-returns-management");
    expect(q("registered agent for my US LLC")).toBe("registered-agent-services");
    expect(q("AI presentation maker for sales decks")).toBe("ai-presentation-makers");
    expect(q("get a US phone number for my business from abroad")).toBe("us-phone-number-from-abroad");
    expect(q("business phone system for my team")).toBeUndefined();
    expect(q("AI voice generator")).toBeUndefined();
  });

  it("only show a year while the review is fresh, and keep titles within 70 characters", () => {
    expect(listYear("2026-12-18", new Date("2027-03-01"))).toBe(2027);
    expect(listYear("2026-06-01", new Date("2026-07-01"))).toBe(2026);
    expect(listYear("2026-12-18", new Date("2028-01-01"))).toBeUndefined();
    for (const g of guides) {
      const t = yearTitle(g.title, g.tools.length, 2027);
      expect(`${t} | YourGrowthTools`.length, t).toBeLessThanOrEqual(70);
      expect(t, g.slug).toContain("2027");
    }
  });

  it("give each award to a different tool, from verified data", () => {
    for (const g of guides) {
      const a = awardsFor(rankGuide(g));
      expect(a[0]?.label, g.slug).toBe("Best overall");
      expect(new Set(a.map((x) => x.match.tool.slug)).size, g.slug).toBe(a.length);
      for (const x of a.filter((x) => x.label === "Best value")) expect(x.match.pricingVerified, g.slug).toBe(true);
    }
  });
});

describe("guide price tables", () => {
  it("keep the same tools and amounts in German and Spanish", async () => {
    const { guidesDe } = await import("@/data/de/guides");
    const { guidesEs } = await import("@/data/es/guides");
    const nums = (s: string) => (s.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(",", ".")).sort().join("|");
    for (const g of guides.filter((x) => x.priceTable)) {
      for (const t of [guidesDe.find((d) => d.en === g.slug)?.priceTable, guidesEs.find((d) => d.en === g.slug)?.priceTable]) {
        if (!t) continue;
        expect(t.rows.map((r) => r.tool)).toEqual(g.priceTable!.rows.map((r) => r.tool));
        t.rows.forEach((r, i) => expect(nums(r.price), `${g.slug} ${r.tool}`).toBe(nums(g.priceTable!.rows[i].price)));
      }
    }
  });
});
