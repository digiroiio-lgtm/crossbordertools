import Link from "next/link";
import { getTool } from "@/data/tools";
import { prerequisiteFor } from "@/data/prerequisites";
import { AffiliateButton } from "@/components/AffiliateButton";

/** "You need X first" box on a tool page, pointing to the partner tool that provides it. */
export function PrerequisiteCallout({ slug, locale }: { slug: string; locale: "en" | "de" }) {
  const pre = prerequisiteFor(slug);
  const partner = pre && getTool(pre.tool);
  if (!pre || !partner) return null;
  const t = pre[locale];
  return (
    <aside className="mt-6 rounded-2xl border border-brand-200 bg-brand-50 p-5">
      <p className="font-semibold text-ink">{t.need}</p>
      <p className="mt-2 text-slate-700">{t.offer}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <AffiliateButton tool={partner} source={`prereq-${slug}`} label={t.cta} className="btn-primary" />
        <Link href={t.question} className="text-sm font-medium text-brand-700 underline hover:text-ink">{t.questionLabel}</Link>
      </div>
    </aside>
  );
}
