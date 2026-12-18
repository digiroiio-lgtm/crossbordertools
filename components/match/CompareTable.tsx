import type { SlimMatch } from "@/lib/match/slim";
import { NEED_USECASES, USECASE_LABELS } from "@/lib/match/vocab";
import type { NeedId, UseCase } from "@/data/types";
import { ScoreBadge } from "./ScoreBadge";

export function CompareTable({ items, source }: { items: SlimMatch[]; source: string }) {
  if (items.length < 2) return null;
  const needs = [...new Set(items.map((m) => m.need))] as NeedId[];
  const rows = [...new Set(needs.flatMap((n) => NEED_USECASES[n].all))].filter((u) => items.some((m) => m.useCases.includes(u))) as UseCase[];
  const [best, ...rest] = [...items].sort((a, b) => b.score.total - a.score.total);
  const uniq = (m: SlimMatch) => rows.find((u) => m.useCases.includes(u) && !best.useCases.includes(u));
  const extra = rest.find((m) => uniq(m));

  return (
    <section id="compare" className="scroll-mt-20">
      <h2 className="text-2xl font-extrabold">Which one is right for you?</h2>
      <p className="mt-1 text-slate-600">Based on your business requirements.</p>
      <p className="mt-3 text-xs font-semibold text-slate-500 sm:hidden">Swipe to compare →</p>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr><th className="sticky left-0 z-10 w-28 bg-slate-50 p-3 text-left text-slate-500"></th>{items.map((m) => <th key={m.slug} className="min-w-[9.5rem] p-3 text-left text-base">{m.name}</th>)}</tr>
          </thead>
          <tbody>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 font-medium">Your match</td>{items.map((m) => <td key={m.slug} className="p-3"><ScoreBadge score={m.score.total} size="sm" /></td>)}</tr>
            {rows.map((u) => (
              <tr key={u} className="border-t border-slate-100">
                <td className="sticky left-0 z-10 bg-white p-3 text-slate-700">{USECASE_LABELS[u]}</td>
                {items.map((m) => <td key={m.slug} className="p-3">{m.useCases.includes(u) ? "✅" : "—"}</td>)}
              </tr>
            ))}
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 text-slate-700">Budget fit</td>{items.map((m) => {
              const b = m.score.breakdown.find((c) => c.key === "budget")!;
              return <td key={m.slug} className="p-3 text-xs">{b.status === "good" ? "✅ Fits" : b.status === "check" ? "🟡 Check" : b.status === "ok" ? "—" : "❌"}</td>;
            })}</tr>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 text-slate-700">Pricing</td>{items.map((m) => <td key={m.slug} className="p-3 text-xs text-slate-600">{m.pricingModel}</td>)}</tr>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 text-slate-700">Data confidence</td>{items.map((m) => <td key={m.slug} className="p-3 text-xs">{m.confidence.level}</td>)}</tr>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3 font-medium">Recommendation</td>{items.map((m) => (
              <td key={m.slug} className="p-3 text-xs font-semibold">{m.slug === best.slug ? "⭐ Best match" : uniq(m) ? "Complementary" : "Alternative"}</td>
            ))}</tr>
            <tr className="border-t border-slate-100"><td className="sticky left-0 z-10 bg-white p-3"></td>{items.map((m) => (
              <td key={m.slug} className="p-3"><a href={`/go/${m.slug}?src=${source}-compare`} target="_blank" rel="sponsored nofollow noopener" className="btn-secondary !px-3 !py-2 text-xs">Explore ↗</a></td>
            ))}</tr>
          </tbody>
        </table>
      </div>
      <div className="mt-4 rounded-2xl bg-brand-50 p-5">
        <p className="font-bold">Our recommendation</p>
        <p className="mt-1 text-slate-700">
          Start with <b>{best.name}</b>{best.score.covered[0] ? ` if your priority is ${USECASE_LABELS[best.score.covered[0]].toLowerCase()}` : ""}.
          {extra && <> Add <b>{extra.name}</b> if you also need {USECASE_LABELS[uniq(extra)!].toLowerCase()}.</>}
        </p>
        <a href={`/go/${best.slug}?src=${source}-compare-reco`} target="_blank" rel="sponsored nofollow noopener" className="btn-primary mt-4">{best.ctaLabel} ↗</a>
      </div>
    </section>
  );
}
