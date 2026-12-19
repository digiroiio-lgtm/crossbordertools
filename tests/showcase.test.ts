import { describe, expect, it } from "vitest";
import { playbooks } from "@/data/playbooks";
import { rankPlaybook } from "@/lib/playbooks";
import { showcaseSteps } from "@/lib/showcase";
import { howItWorks } from "@/lib/how-it-works";
import { scenariosFor } from "@/lib/home-scenarios";
import { existsSync } from "node:fs";

describe("step showcase uses real data only", () => {
  for (const pb of playbooks) {
    for (const locale of ["en", "de"] as const) {
      it(`${pb.slug} (${locale})`, () => {
        const ranked = rankPlaybook(pb);
        const items = showcaseSteps(pb, locale);
        expect(items).toHaveLength(ranked.length);
        items.forEach((it, i) => {
          const m = ranked[i].ranked[0];
          expect(existsSync(`public${it.photo.src}`)).toBe(true);
          if (!m) { expect(it.pick).toBeUndefined(); return; }
          expect(it.pick?.slug).toBe(m.tool.slug);
          expect(it.pick?.score).toBe(m.score.total);
          if (!m.pricingVerified) expect(it.pick?.price).toBeUndefined();
          if (locale === "en" && m.pricingVerified) expect(it.pick?.price).toBe(m.pricingModel);
          if (it.pick?.fit) expect(ranked[i].pickAcceptsOrigin).toBe(true);
        });
      });
    }
  }

  it("how it works shows the real example score", () => {
    for (const locale of ["en", "de"] as const) {
      const p = scenariosFor(locale)[0].preview;
      const items = howItWorks(locale);
      expect(items).toHaveLength(4);
      expect(items[2].pick).toMatchObject({ slug: p.slug, score: p.total });
      items.forEach((it) => expect(existsSync(`public${it.photo.src}`)).toBe(true));
    }
  });
});
