import Link from "next/link";
import type { Tool } from "@/data/types";
import { AffiliateButton } from "@/components/AffiliateButton";
import { profileOf } from "@/lib/match/score";

/** Clearly labelled partner card. Sits outside the ranked list and never affects scores. */
export function FeaturedPartner({ tool, source }: { tool: Tool; source: string }) {
  const p = profileOf(tool);
  return (
    <aside aria-label="Featured partner" className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:flex sm:items-center sm:gap-6">
      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          Featured partner · <Link href="/disclosure" className="underline hover:text-amber-900">we may earn a commission</Link>
        </p>
        <p className="mt-1 text-lg font-bold">
          <Link href={`/tools/${tool.slug}`} className="hover:text-brand-700">{tool.name}</Link>
          <span className="font-normal text-slate-600"> — {tool.tagline}</span>
        </p>
        {p.benefits[0] && <p className="mt-1 text-sm text-slate-700">{p.benefits[0]}</p>}
        <p className="mt-2 text-xs text-slate-500">Featured placement does not change our rankings or scores.</p>
      </div>
      <AffiliateButton tool={tool} source={source} label={p.ctaLabel || `Visit ${tool.name} →`} className="btn-primary mt-4 shrink-0 sm:mt-0" />
    </aside>
  );
}
