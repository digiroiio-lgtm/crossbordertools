import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import { analyticsEnabled, totals, type Dim } from "@/lib/analytics";
import { tools } from "@/data/tools";
import { NEED_LABELS } from "@/lib/match/vocab";

export const dynamic = "force-dynamic";
export const metadata: Metadata = seo("en", { title: "Admin", robots: { index: false, follow: false } });

const byslug = new Map(tools.map((t) => [t.slug, t]));
const name = (s: string) => byslug.get(s)?.name ?? s;
const linked = (s: string) => !!byslug.get(s)?.affiliateUrl;

function Table({ title, rows, label, extra }: { title: string; rows: [string, number][]; label?: (k: string) => string; extra?: { head: string; cell: (k: string) => string } }) {
  return (
    <section className="card">
      <h2 className="text-lg font-bold">{title}</h2>
      {rows.length === 0 ? <p className="mt-2 text-sm text-slate-500">No data yet.</p> : (
        <table className="mt-3 w-full text-sm">
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k} className="border-t border-slate-100">
                <td className="py-1.5 pr-3">{label ? label(k) : k}</td>
                {extra && <td className="py-1.5 pr-3 text-slate-500">{extra.cell(k)}</td>}
                <td className="py-1.5 text-right font-semibold tabular-nums">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const days = (await searchParams).days === "7" ? 7 : (await searchParams).days === "90" ? 90 : 30;
  if (!analyticsEnabled) {
    return <div className="mx-auto max-w-3xl px-4 py-16"><h1 className="text-2xl font-extrabold">Admin</h1><p className="mt-4">Storage isn&apos;t connected yet. In Vercel: project → Storage → Upstash Redis → Connect, then redeploy.</p></div>;
  }
  const dims: Dim[] = ["click", "src", "country", "search", "nomatch", "rec", "helpful", "missing"];
  const [click, src, country, search, nomatch, rec, helpful, missing] = await Promise.all(dims.map((d) => totals(d, days)));
  const clicks = click.reduce((a, [, v]) => a + v, 0);
  const recNoLink = rec.filter(([s]) => !linked(s)).slice(0, 30);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-extrabold">Revenue &amp; demand panel</h1>
      <p className="mt-1 text-sm text-slate-500">
        Last {days} days · {clicks} outbound clicks ·{" "}
        {[7, 30, 90].map((d) => <a key={d} href={`/admin?days=${d}`} className={`mr-2 underline ${d === days ? "font-bold" : ""}`}>{d}d</a>)}
      </p>
      <p className="mt-1 text-xs text-slate-400">Sales and commissions are in each network&apos;s own dashboard (Reditus, PartnerStack…). Anonymous counts only — no IPs, no cookies.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Table title="Clicks by tool" rows={click.slice(0, 40)} label={name} extra={{ head: "Link", cell: (k) => (linked(k) ? "affiliate" : "no link") }} />
        <Table title="Clicks by page (source)" rows={src.slice(0, 40)} />
        <Table title="Clicks by country" rows={country.slice(0, 30)} />
        <Table title="Searches by need" rows={search.slice(0, 30)} label={(k) => NEED_LABELS[k as keyof typeof NEED_LABELS] ?? k} />
        <Table title="Recommended most, but no affiliate link (apply first)" rows={recNoLink} label={name} extra={{ head: "Network", cell: (k) => byslug.get(k)?.network ?? "" }} />
        <Table title="Most recommended tools (top 3 in /find)" rows={rec.slice(0, 30)} label={name} extra={{ head: "Link", cell: (k) => (linked(k) ? "affiliate" : "no link") }} />
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Table title="Did this help? (place:yes / place:no)" rows={helpful.slice(0, 40)} />
        <Table title="What was missing (from 'Not really')" rows={missing.slice(0, 40)} />
      </div>
      <div className="mt-6"><Table title="Searches with no good match (add tools / pages)" rows={nomatch.slice(0, 50)} /></div>
    </div>
  );
}
