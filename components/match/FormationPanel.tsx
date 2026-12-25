import Link from "next/link";
import { toolHref } from "@/lib/de";
import type { Locale } from "@/lib/match/ui";

type CostRow = { slug?: string; name: string; firstYear: number | null; perYearAfter: number | null; threeYear: number | null; note: string; source: string };
type BankRow = { slug: string; name: string; status: "accepts" | "blocked" | "limited" | "unknown"; note?: string; source?: string };
export type FormationInfo = {
  checked: string;
  costs?: { state: { name: string; filing: number; annual: number | null; annualNote: string; source: string }; rows: CostRow[] };
  banks?: { country: string; rows: BankRow[] };
};

const T = {
  en: {
    costTitle: (s: string) => `What an LLC in ${s} costs over 3 years`,
    costLead: (f: number, note: string) => `State filing fee $${f}; ${note}. Totals include the provider's charge and state fees.`,
    cols: ["Option", "Year 1", "Each year after", "3-year total"], check: "check",
    bankTitle: (c: string) => `Which banks open accounts for a founder living in ${c}`,
    bank: { accepts: "✅ Accepts", blocked: "❌ Not available", limited: "🟡 Limited", unknown: "⚪ Not confirmed — ask the bank" },
    src: "Source", checked: (d: string) => `Checked on official pages, ${d}. Fees can change; confirm before you pay.`,
  },
  de: {
    costTitle: (s: string) => `Was eine LLC in ${s} über 3 Jahre kostet`,
    costLead: (f: number, note: string) => `Gründungsgebühr des Bundesstaats ${f} $; ${note}. Summen inklusive Anbieterpreis und staatlicher Gebühren.`,
    cols: ["Option", "Jahr 1", "Jedes weitere Jahr", "Summe 3 Jahre"], check: "prüfen",
    bankTitle: (c: string) => `Welche Banken Konten für Gründer mit Wohnsitz in ${c} eröffnen`,
    bank: { accepts: "✅ Möglich", blocked: "❌ Nicht verfügbar", limited: "🟡 Eingeschränkt", unknown: "⚪ Nicht bestätigt – bei der Bank fragen" },
    src: "Quelle", checked: (d: string) => `Auf offiziellen Seiten geprüft am ${d}. Gebühren können sich ändern; vor dem Bezahlen prüfen.`,
  },
};

const usd = (n: number | null, check: string) => (n === null ? check : `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`);

/** 3-year formation cost by state (with a DIY row) and bank eligibility by the founder's country of residence. */
export function FormationPanel({ info, locale = "en" }: { info: FormationInfo; locale?: Locale }) {
  const t = T[locale === "de" ? "de" : "en"];
  if (!info.costs && !info.banks) return null;
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      {info.costs && (
        <>
          <h2 className="text-xl font-extrabold">{t.costTitle(info.costs.state.name)}</h2>
          <p className="mt-1 text-sm text-slate-600">{t.costLead(info.costs.state.filing, info.costs.state.annualNote)}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead><tr className="border-b border-slate-200">{t.cols.map((c) => <th key={c} className="py-2 pr-3">{c}</th>)}</tr></thead>
              <tbody className="align-top">
                {info.costs.rows.map((r) => (
                  <tr key={r.name} className="border-b border-slate-100">
                    <td className="py-2 pr-3">
                      {r.slug ? <Link href={toolHref(r.slug, locale)} className="font-semibold underline">{r.name}</Link> : <b>{r.name}</b>}
                      <div className="text-xs text-slate-500">{r.note} · <a href={r.source} rel="nofollow noopener" target="_blank" className="underline">{t.src}</a></div>
                    </td>
                    <td className="py-2 pr-3">{usd(r.firstYear, t.check)}</td>
                    <td className="py-2 pr-3">{usd(r.perYearAfter, t.check)}</td>
                    <td className="py-2 font-semibold">{usd(r.threeYear, t.check)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {info.banks && (
        <div className={info.costs ? "mt-8" : ""}>
          <h2 className="text-xl font-extrabold">{t.bankTitle(info.banks.country)}</h2>
          <ul className="mt-3 grid gap-2 text-sm">
            {info.banks.rows.map((b) => (
              <li key={b.slug} className="flex flex-wrap items-baseline gap-x-2">
                <Link href={toolHref(b.slug, locale)} className="font-semibold underline">{b.name}</Link>
                <span>{t.bank[b.status]}</span>
                {b.note && <span className="text-slate-500">— {b.note}</span>}
                {b.source && <a href={b.source} rel="nofollow noopener" target="_blank" className="text-xs text-slate-500 underline">{t.src}</a>}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-4 text-xs text-slate-500">{t.checked(info.checked)}</p>
    </section>
  );
}
