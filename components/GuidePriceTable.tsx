import Link from "next/link";

export interface PriceTable {
  title: string;
  lead?: string;
  cols: [string, string, string, string];
  rows: { tool: string; model: string; price: string; trial: string }[];
  note: string;
}

/** "How much does it cost?" table near the top of a guide. Every amount comes from the tools' verified pricing. */
export function GuidePriceTable({ t, toolHref }: { t: PriceTable; toolHref: (slug: string) => string }) {
  return (
    <section className="mt-8" id="prices">
      <h2 className="text-2xl font-bold">{t.title}</h2>
      {t.lead && <p className="mt-2 max-w-3xl text-slate-700">{t.lead}</p>}
      <ul className="mt-4 grid gap-3 sm:hidden">
        {t.rows.map((r) => (
          <li key={r.tool} className="rounded-2xl border border-slate-200 p-4 text-sm">
            <Link href={toolHref(r.tool)} className="text-base font-semibold hover:text-brand-700">{NAMES[r.tool] ?? r.tool}</Link>
            <p className="mt-1 text-slate-500">{t.cols[1]}: {r.model}</p>
            <p className="mt-1"><span className="text-slate-500">{t.cols[2]}:</span> {r.price}</p>
            <p className="mt-1 text-slate-500">{t.cols[3]}: {r.trial}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-slate-200 sm:block">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr>{t.cols.map((c) => <th key={c} className="p-3">{c}</th>)}</tr></thead>
          <tbody className="align-top">
            {t.rows.map((r) => (
              <tr key={r.tool} className="border-t border-slate-100">
                <td className="p-3 font-semibold"><Link href={toolHref(r.tool)} className="hover:text-brand-700">{NAMES[r.tool] ?? r.tool}</Link></td>
                <td className="p-3 text-slate-600">{r.model}</td>
                <td className="p-3">{r.price}</td>
                <td className="p-3 text-slate-600">{r.trial}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500">{t.note}</p>
    </section>
  );
}
const NAMES: Record<string, string> = { quaderno: "Quaderno", avalara: "Avalara", anrok: "Anrok", fonoa: "Fonoa", paddle: "Paddle", taxjar: "TaxJar", "stripe-tax": "Stripe Tax" };
