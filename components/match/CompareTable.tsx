import type { SlimMatch } from "@/lib/match/slim";
import { NEED_USECASES } from "@/lib/match/vocab";
import { UI, useCaseLabels, type Locale } from "@/lib/match/ui";
import type { NeedId, UseCase } from "@/data/types";
import { ScoreBadge } from "./ScoreBadge";

export function CompareTable({ items, source, locale = "en" }: { items: SlimMatch[]; source: string; locale?: Locale }) {
  if (items.length < 2) return null;
  const t = UI[locale];
  const USECASE_LABELS = useCaseLabels(locale);
  const needs = [...new Set(items.map((m) => m.need))] as NeedId[];
  const rows = [...new Set(needs.flatMap((n) => NEED_USECASES[n].all))].filter((u) => items.some((m) => m.useCases.includes(u))) as UseCase[];
  const [best, ...rest] = [...items].sort((a, b) => b.score.total - a.score.total);
  const uniq = (m: SlimMatch) => rows.find((u) => m.useCases.includes(u) && !best.useCases.includes(u));
  const extra = rest.find((m) => uniq(m));

  return (
    <section id="compare" className="scroll-mt-20">
      <h2 className="text-2xl font-extrabold">{t.whichOne}</h2>
      <p className="mt-1 text-slate-600">{t.basedOn}</p>
      <p className="mt-3 text-xs font-semibold text-slate-500 sm:hidden">{t.swipe}</p>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr><th className="sticky left-0 z-10 w-28 bg-slate-50 p-3 text-left text-slate-500"></th>{items.map((m) => <th key={m.slug} className="min-w-[9.5rem] p-3 text-left text-base">{m.name}</th>)}</tr>
          </thead>
          <tbody>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 font-medium">{t.yourMatch}</td>{items.map((m) => <td key={m.slug} className="p-3"><ScoreBadge score={m.score.total} size="sm" locale={locale} /></td>)}</tr>
            {rows.map((u) => (
              <tr key={u} className="border-t border-slate-100">
                <td className="sticky left-0 z-10 bg-white p-3 text-slate-700">{USECASE_LABELS[u]}</td>
                {items.map((m) => <td key={m.slug} className="p-3">{m.useCases.includes(u) ? "✅" : "—"}</td>)}
              </tr>
            ))}
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 text-slate-700">{t.budgetFit}</td>{items.map((m) => {
              const b = m.score.breakdown.find((c) => c.key === "budget") ?? m.score.breakdown.find((c) => c.key === "costs");
              if (!b) return <td key={m.slug} className="p-3 text-xs">—</td>;
              return <td key={m.slug} className="p-3 text-xs">{b.status === "good" ? t.fits : b.status === "check" ? t.checkB : b.status === "ok" || b.status === "na" ? "—" : "❌"}</td>;
            })}</tr>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 text-slate-700">{t.pricingRow}</td>{items.map((m) => <td key={m.slug} className="p-3 text-xs text-slate-600">{m.pricingModel}</td>)}</tr>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 text-slate-700">{t.dataConf}</td>{items.map((m) => <td key={m.slug} className="p-3 text-xs">{t.confLevel[m.confidence.level]}</td>)}</tr>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 font-medium">{t.recommendation}</td>{items.map((m) => (
              <td key={m.slug} className="p-3 text-xs font-semibold">{m.slug === best.slug ? t.bestStar : uniq(m) ? t.complementary : t.alternative}</td>
            ))}</tr>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3"></td>{items.map((m) => (
              <td key={m.slug} className="p-3"><a href={`/go/${m.slug}?src=${source}-compare`} target="_blank" rel="sponsored nofollow noopener" className="btn-secondary !px-3 !py-2 text-xs">{t.explore}</a></td>
            ))}</tr>
          </tbody>
        </table>
      </div>
      <div className="mt-4 rounded-2xl bg-brand-50 p-5">
        <p className="font-bold">{t.ourReco}</p>
        <p className="mt-1 text-slate-700">
          {t.startWith} <b>{best.name}</b>{best.score.covered[0] ? t.ifPriority(USECASE_LABELS[best.score.covered[0]]) : ""}.
          {extra && <> {t.add} <b>{extra.name}</b>{t.ifAlso(USECASE_LABELS[uniq(extra)!])}</>}
        </p>
        <a href={`/go/${best.slug}?src=${source}-compare-reco`} target="_blank" rel="sponsored nofollow noopener" className="btn-primary mt-4">{best.ctaLabel} ↗</a>
      </div>
    </section>
  );
}
