import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { comparisons, getComparison } from "@/data/comparisons";
import { getCategory } from "@/data/categories";
import { bestForDe, buildComparisonDe, type SideDe } from "@/lib/compare-de";
import { toolTextDe } from "@/data/de/tool-text";
import { AffiliateButton } from "@/components/AffiliateButton";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => comparisons.map((c) => ({ slug: c.slug }));

const view = (slug: string) => { const c = getComparison(slug); return c ? buildComparisonDe(c) : null; };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = view(slug);
  if (!v) return {};
  return seo("de", {
    title: v.title, description: v.description,
    alternates: { canonical: `/de/vergleich/${slug}`, languages: { en: `/compare/${slug}`, de: `/de/vergleich/${slug}`, "x-default": `/compare/${slug}` } },
    openGraph: { title: v.title, description: v.description, url: `/de/vergleich/${slug}`, locale: "de_DE" },
  });
}

function ChooseCard({ s, slug }: { s: SideDe; slug: string }) {
  return (
    <div className="card">
      <h3 className="text-lg font-bold">Wählen Sie {s.tool.name}, wenn …</h3>
      <ul className="mt-3 space-y-2 text-slate-700">
        {s.reasons.map((r) => <li key={r}>✓ {cap(r)}</li>)}
        <li className="text-slate-500">Ideal für: {bestForDe(s.tool).join(" · ")}</li>
      </ul>
      <AffiliateButton tool={s.tool} source={`de-compare-${slug}`} label={`${toolTextDe[s.tool.slug]?.ctaLabel ?? `Zu ${s.tool.name}`} ↗`} className="btn-primary mt-5 w-full" />
      <Link href={`/de/tools/${s.tool.slug}`} className="mt-3 block text-center text-sm font-semibold text-brand-700">{s.tool.name}: Preise &amp; Details →</Link>
    </div>
  );
}

export default async function VergleichPage({ params }: Props) {
  const { slug } = await params;
  const v = view(slug);
  if (!v) notFound();
  const { a, b } = v;
  const need = getCategory(a.tool.category)?.need;

  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[
        breadcrumbLd([{ name: "Vergleiche", path: "/de/vergleich" }, { name: `${a.tool.name} vs ${b.tool.name}`, path: `/de/vergleich/${slug}` }]),
        faqLd(v.faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/de/vergleich" className="hover:text-ink">Vergleiche</Link> / {a.tool.name} vs {b.tool.name}</nav>
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{v.h1}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{v.verdict}</p>

      <h2 className="mt-12 text-2xl font-bold">{a.tool.name} vs {b.tool.name} auf einen Blick</h2>
      <p className="mt-3 text-xs font-semibold text-slate-500 sm:hidden">Zum Vergleichen wischen →</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm sm:min-w-[640px]">
          <thead className="bg-slate-50"><tr><th className="sticky left-0 z-10 w-28 bg-slate-50 p-4 text-slate-500 sm:w-1/4"></th><th className="min-w-[11rem] p-4">{a.tool.name}</th><th className="min-w-[11rem] p-4">{b.tool.name}</th></tr></thead>
          <tbody>
            {v.rows.map((r) => (
              <tr key={r.label} className="border-t border-slate-100 align-top">
                <th className="sticky left-0 z-10 bg-white p-4 font-medium text-slate-500">{r.label}</th><td className="p-4 text-slate-700">{r.a}</td><td className="p-4 text-slate-700">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 text-2xl font-bold">Was die beiden abdecken</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50"><tr><th className="p-4 text-slate-500">Aufgabe</th><th className="p-4 text-center">{a.tool.name}</th><th className="p-4 text-center">{b.tool.name}</th></tr></thead>
          <tbody>
            {v.coverage.map((r) => (
              <tr key={r.label} className="border-t border-slate-100"><td className="p-4">{r.label}</td><td className="p-4 text-center">{r.a ? "✓" : "—"}</td><td className="p-4 text-center">{r.b ? "✓" : "—"}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 text-2xl font-bold">{a.tool.name} oder {b.tool.name}: Welches sollten Sie wählen?</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <ChooseCard s={a} slug={slug} />
        <ChooseCard s={b} slug={slug} />
      </div>

      <div className="mt-8 rounded-2xl bg-brand-50 p-6">
        <p className="font-semibold">Noch unsicher?</p>
        <p className="mt-1 text-slate-700">Beschreiben Sie Ihr Unternehmen und erhalten Sie für beide einen Match-Score von 100 Punkten – passend zu Markt, Budget und Teamgröße. Provisionen beeinflussen den Score nie.</p>
        <Link href={need ? `/de/finder?needs=${need}` : "/de/finder"} className="btn-primary mt-4">Meinen Match-Score berechnen</Link>
      </div>

      <FaqSection title={`${a.tool.name} vs ${b.tool.name}: häufige Fragen`} faqs={v.faqs} />

      <p className="mt-10 text-xs text-slate-500">
        Quellen: {[...a.sources, ...b.sources].map((u, i) => <span key={u}>{i ? ", " : ""}<a href={u} target="_blank" rel="nofollow noopener" title={u} className="underline">{new URL(u).hostname.replace(/^www\./, "")} ({i + 1})</a></span>)}.
        Wir erhalten eventuell eine Provision, wenn Sie sich über unsere Links anmelden; unsere Vergleiche ändert das nie. <Link href="/de/affiliate-hinweis" className="underline">Offenlegung</Link> · <Link href={`/compare/${slug}`} hrefLang="en" className="underline">English version</Link>.
      </p>
    </div>
  );
}
