import { describe, expect, it } from "vitest";
import { scenariosFor } from "@/lib/home-scenarios";
import { GET } from "@/app/api/match/preview/route";

describe("homepage score card", () => {
  it("shows real matcher scores whose criteria add up to the total", () => {
    for (const locale of ["en", "de"] as const) {
      const s = scenariosFor(locale);
      expect(s.length).toBe(5);
      for (const { preview: p } of s) {
        const sum = Object.values(p.rows).reduce((a, [pts]) => a + pts, 0);
        expect(sum).toBe(p.total);
        expect(Object.values(p.rows).reduce((a, [, w]) => a + w, 0)).toBe(100);
      }
    }
  });

  it("live preview returns only display fields, nothing for short input", async () => {
    const short = await (await GET(new Request("http://x/api/match/preview?q=hi"))).json();
    expect(short.match).toBeNull();
    const res = await (await GET(new Request("http://x/api/match/preview?q=" + encodeURIComponent("email marketing for my online store")))).json();
    expect(Object.keys(res.match).sort()).toEqual(["label", "name", "rows", "slug", "total"]);
    expect(JSON.stringify(res)).not.toMatch(/commission|affiliate/i);
  });
});
