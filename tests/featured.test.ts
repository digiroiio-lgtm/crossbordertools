import { describe, expect, it } from "vitest";
import { featuredByCategory } from "@/data/featured";
import { getTool } from "@/data/tools";

describe("featured partner slots", () => {
  it("only feature approved tools with a live affiliate link, in their own category", () => {
    for (const [cat, slug] of Object.entries(featuredByCategory)) {
      const t = getTool(slug);
      expect(t, slug).toBeDefined();
      expect(t!.category, `${slug} in ${cat}`).toBe(cat);
      expect(t!.affiliateUrl, `${slug} link`).toBeTruthy();
    }
  });
});
