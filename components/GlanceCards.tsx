import Link from "next/link";
import type { Tool } from "@/data/types";
import { AffiliateButton } from "@/components/AffiliateButton";

export interface GlanceItem { tool: Tool; href: string; score?: number; bestFor?: string; price: string; tagline?: string }
const T = { en: { best: "Best for: ", price: "Price: ", visit: "Visit site" }, de: { best: "Ideal für: ", price: "Preis: ", visit: "Zur Website" } } as const;

/** Mobile version of the "at a glance" tables: one card per tool, Visit button always on screen. */
export function GlanceCards({ items, source, numbered = false, locale = "en" }: { items: GlanceItem[]; source: string; numbered?: boolean; locale?: "en" | "de" }) {
  const t = T[locale];
  return (
    <ol className="mt-4 space-y-3 sm:hidden">
      {items.map((it, i) => (
        <li key={it.tool.slug} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.03]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link href={it.href} className="font-bold hover:text-brand-700">{numbered && <span className="mr-1 text-slate-400">{i + 1}.</span>}{it.tool.name}</Link>
              <p className="mt-0.5 text-sm text-slate-500">{it.tagline ?? it.tool.tagline}</p>
            </div>
            {it.score !== undefined && <span className="shrink-0 rounded-lg bg-brand-50 px-2 py-1 text-sm font-bold text-brand-700">{it.score}<span className="font-normal text-slate-400">/100</span></span>}
          </div>
          <dl className="mt-3 space-y-1 text-sm text-slate-600">
            {it.bestFor && <div><dt className="inline font-semibold text-ink">{t.best}</dt><dd className="inline">{it.bestFor}</dd></div>}
            <div><dt className="inline font-semibold text-ink">{t.price}</dt><dd className="inline">{it.price}</dd></div>
          </dl>
          <AffiliateButton tool={it.tool} source={source} label={t.visit} className="btn-secondary mt-3 w-full !py-2" />
        </li>
      ))}
    </ol>
  );
}
