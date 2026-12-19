import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { comparisons } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { alternativePages } from "@/lib/alternatives";
import { taglineDe } from "@/lib/compare-de";

export const metadata: Metadata = seo("de", {
  title: "Business-Software im direkten Vergleich",
  description: "Business-Tools im direkten Vergleich – Xero vs QuickBooks, Airwallex vs Wise und mehr – mit Preisen und Länderregeln, geprüft auf den offiziellen Websites.",
  alternates: { canonical: "/de/vergleich", languages: { en: "/compare", de: "/de/vergleich", "x-default": "/compare" } },
  openGraph: { url: "/de/vergleich", locale: "de_DE" },
});

export default function VergleichIndex() {
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Vergleiche", path: "/de/vergleich" }]} pageType="CollectionPage" />
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Business-Software im Vergleich</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Direkte Vergleiche, nur aus Fakten, die wir auf den offiziellen Websites der Anbieter geprüft haben.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {comparisons.map((c) => {
          const a = getTool(c.a)!, b = getTool(c.b)!;
          return (
            <Link key={c.slug} href={`/de/vergleich/${c.slug}`} className="card">
              <h2 className="font-semibold">{a.name} vs {b.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{taglineDe(a)} – {taglineDe(b)}</p>
            </Link>
          );
        })}
      </div>
      <h2 className="mt-14 text-2xl font-bold">Alternativen zu bekannten Tools</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {alternativePages().map((x) => <Link key={x.base.slug} href={`/de/alternativen/${x.base.slug}`} className="chip border-slate-200 hover:border-brand-500">Alternativen zu {x.base.name} →</Link>)}
      </div>
    </div>
    </>
  );
}
