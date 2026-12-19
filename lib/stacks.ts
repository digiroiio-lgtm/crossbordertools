import { FEATURED_STACKS, type StackIcon } from "@/data/stacks";
import { getPlaybook } from "@/data/playbooks";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { rankPlaybook } from "@/lib/playbooks";

export interface StackCard {
  id: string;
  icon: StackIcon;
  title: string;
  text: string;
  cta: string;
  href: string;
  personaliseHref: string;
  /** Top picks of the required steps, by Tool Match Score (max 3 shown). */
  logos: { slug: string; name: string }[];
  /** Distinct tools compared across all steps. */
  toolCount: number;
  steps: number;
}

/** Homepage stack cards, every number computed from the playbook data. */
export function stackCards(locale: "en" | "de"): StackCard[] {
  return FEATURED_STACKS.flatMap((s) => {
    const pb = getPlaybook(s.playbook);
    const de = PLAYBOOKS_DE[s.playbook];
    if (!pb || (locale === "de" && !de)) return [];
    const ranked = rankPlaybook(pb);
    const logos: StackCard["logos"] = [];
    for (const r of ranked) {
      const top = r.ranked[0]?.tool;
      if (r.step.optional || !top || logos.some((l) => l.slug === top.slug)) continue;
      logos.push({ slug: top.slug, name: top.name });
    }
    const copy = s[locale];
    return [{
      id: s.id, icon: s.icon, title: copy.title, text: copy.text, cta: copy.cta,
      href: locale === "de" ? `/de/plaene/${de.slug}` : `/playbooks/${pb.slug}`,
      personaliseHref: `${locale === "de" ? "/de/finder" : "/find"}?q=${encodeURIComponent(pb.query)}`,
      logos,
      toolCount: new Set(pb.steps.flatMap((x) => x.tools)).size,
      steps: pb.steps.length,
    }];
  });
}
