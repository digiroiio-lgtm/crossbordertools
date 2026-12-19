import type { Guide } from "@/data/guides";
import { toolsDe } from "@/data/de/tools";
import { toolTextDe } from "@/data/de/tool-text";
import { HOW_PHOTOS, photoFor } from "@/data/photos";
import { monthLabel, rankGuide } from "@/lib/guides";
import { monatLabel } from "@/lib/de";
import type { ShowcaseItem } from "@/components/StepShowcase";

/** "How to choose" tips as a visual block. The card shows the guide's real #1 pick; price only when verified. */
export function guideShowcase(g: Guide, tips: { title: string; text: string }[], locale: "en" | "de"): ShowcaseItem[] {
  const top = rankGuide(g)[0];
  const de = locale === "de";
  const need = photoFor(g.need);
  const photos = [need, HOW_PHOTOS.score, HOW_PHOTOS.describe, HOW_PHOTOS.answer];
  let pick: ShowcaseItem["pick"];
  if (top) {
    const price = top.pricingVerified ? (de ? toolsDe[top.tool.slug]?.price ?? toolTextDe[top.tool.slug]?.price : top.pricingModel) : undefined;
    pick = {
      slug: top.tool.slug, name: top.tool.name, score: top.score.total,
      ...(price ? { price } : {}),
      ...(price && top.checkedAt ? { checked: de ? monatLabel(top.checkedAt) : monthLabel(top.checkedAt) } : {}),
    };
  }
  return tips.map((h, i) => {
    const p = photos[i % photos.length];
    return {
      title: h.title, summary: h.text, icon: g.need,
      photo: { src: p.src, alt: p.alt[locale] },
      status: de ? `Tipp ${i + 1} von ${tips.length}` : `Tip ${i + 1} of ${tips.length}`,
      ...(pick ? { pick } : {}),
    };
  });
}
