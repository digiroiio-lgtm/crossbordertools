import type { Playbook } from "@/data/playbooks";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { toolsDe } from "@/data/de/tools";
import { toolTextDe } from "@/data/de/tool-text";
import { photoFor, STATUS } from "@/data/photos";
import { monthLabel } from "@/lib/guides";
import { monatLabel, REGION_DE } from "@/lib/de";
import { rankPlaybook } from "@/lib/playbooks";
import { REGION_LABELS } from "@/lib/match/vocab";
import type { NeedId } from "@/data/types";

/** Plain, serialisable data for the visual step block. Every value comes from the ranked playbook. */
export interface ShowcaseStep {
  title: string;
  summary: string;
  need: NeedId;
  optional: boolean;
  anchor: string;
  photo: { src: string; alt: string };
  status: string;
  pick?: { slug: string; name: string; score: number; price?: string; checked?: string; fit?: string };
}

/** First sentence, so the block stays short; the full text is in the step section below. */
const firstSentence = (s: string) => (s.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? s).trim();

export function showcaseSteps(pb: Playbook, locale: "en" | "de"): ShowcaseStep[] {
  const de = locale === "de" ? PLAYBOOKS_DE[pb.slug] : undefined;
  return rankPlaybook(pb).map((s, i) => {
    const m = s.ranked[0];
    const origin = s.step.origin;
    let pick: ShowcaseStep["pick"];
    if (m) {
      const priceDe = m.pricingVerified ? (toolsDe[m.tool.slug]?.price ?? toolTextDe[m.tool.slug]?.price) : undefined;
      const price = locale === "de" ? priceDe : m.pricingVerified ? m.pricingModel : undefined;
      pick = {
        slug: m.tool.slug, name: m.tool.name, score: m.score.total,
        ...(price ? { price } : {}),
        ...(price && m.checkedAt ? { checked: locale === "de" ? monatLabel(m.checkedAt) : monthLabel(m.checkedAt) } : {}),
        ...(s.pickAcceptsOrigin && origin ? { fit: locale === "de" ? `Nimmt Firmen aus: ${REGION_DE[origin]}` : `Accepts companies from ${REGION_LABELS[origin]}` } : {}),
      };
    }
    const photo = photoFor(s.step.need);
    return {
      title: de?.steps[i]?.title ?? s.step.title,
      summary: firstSentence(de?.steps[i]?.why ?? s.step.why),
      need: s.step.need,
      optional: Boolean(s.step.optional),
      anchor: `${locale === "de" ? "schritt" : "step"}-${i + 1}`,
      photo: { src: photo.src, alt: photo.alt[locale] },
      status: STATUS[s.step.need][locale],
      ...(pick ? { pick } : {}),
    };
  });
}
