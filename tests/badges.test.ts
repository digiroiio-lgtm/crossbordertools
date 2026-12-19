import { describe, expect, it } from "vitest";
import { badgeAwards, badgeEmbed, badgeSvg, getBadge } from "@/lib/badges";
import { guides } from "@/data/guides";
import { awardsFor, rankGuide } from "@/lib/guides";

describe("award badges", () => {
  it("match the awards shown on each guide, with unique ids", () => {
    const all = badgeAwards();
    expect(new Set(all.map((b) => b.id)).size).toBe(all.length);
    for (const g of guides) {
      const shown = awardsFor(rankGuide(g)).map((a) => `${a.label}:${a.match.tool.slug}`);
      expect(all.filter((b) => b.guide.slug === g.slug).map((b) => `${b.label}:${b.toolSlug}`)).toEqual(shown);
    }
  });
  it("render valid, escaped SVG and fall back to a neutral badge", () => {
    for (const b of badgeAwards()) {
      const svg = badgeSvg(b);
      expect(svg.startsWith("<svg")).toBe(true);
      expect(svg).not.toMatch(/&(?!amp;|lt;|gt;|quot;)/);
      expect(svg).toContain(b.label.toUpperCase());
    }
    expect(badgeSvg(getBadge("no-such-award"))).toContain("LISTED ON");
    expect(badgeSvg(badgeAwards()[0])).toContain("YourGrowthTools");
  });
  it("embed code links to the guide", () => {
    const b = badgeAwards()[0];
    expect(badgeEmbed(b)).toContain(`/best/${b.guide.slug}"`);
    expect(badgeEmbed(b)).toContain(`/badges/${b.id}.svg"`);
  });
});
