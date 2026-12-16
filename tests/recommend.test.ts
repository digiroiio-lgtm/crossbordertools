import { describe, expect, it } from "vitest";
import { recommendStack, scoreTool } from "@/lib/recommend";
import { getTool, tools } from "@/data/tools";
import { categories } from "@/data/categories";

describe("recommendStack", () => {
  it("TR → UK exporter needing logistics gets LondraDepo and Sendcloud, not US-only Shippo", () => {
    const [logistics] = recommendStack({ origin: "TR", target: "UK", businessType: "import-export", needs: ["logistics"] });
    const slugs = logistics.tools.map((t) => t.slug);
    expect(slugs[0]).toBe("londradepo");
    expect(slugs).toContain("sendcloud");
    expect(slugs).not.toContain("shippo");
  });

  it("US e-commerce formation returns US formation providers", () => {
    const [formation] = recommendStack({ origin: "TR", target: "US", businessType: "ecommerce", needs: ["formation"] });
    expect(formation.tools.map((t) => t.slug)).toEqual(expect.arrayContaining(["doola", "firstbase", "stripe-atlas"]));
  });

  it("returns one group per need, in the order requested, max 3 tools each", () => {
    const groups = recommendStack({ origin: "TR", target: "UK", businessType: "ecommerce", needs: ["banking", "crm", "hiring"] });
    expect(groups.map((g) => g.need)).toEqual(["banking", "crm", "hiring"]);
    groups.forEach((g) => expect(g.tools.length).toBeLessThanOrEqual(3));
  });

  it("excludes tools that do not fit the business type", () => {
    expect(scoreTool(getTool("shipbob")!, { origin: "TR", target: "US", businessType: "consulting", needs: [] })).toBe(-1);
  });
});

describe("data integrity", () => {
  it("every tool has a unique slug and a valid category", () => {
    const slugs = new Set(tools.map((t) => t.slug));
    expect(slugs.size).toBe(tools.length);
    const cats = new Set(categories.map((c) => c.slug));
    tools.forEach((t) => expect(cats.has(t.category), t.slug).toBe(true));
  });
});
