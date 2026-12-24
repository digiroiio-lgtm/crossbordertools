import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { alternativePages } from "@/lib/alternatives";
import { needLabelDe } from "@/lib/alternatives-de";

export const metadata: Metadata = seo("de", {
  title: "Alternativen zu bekannten Business-Tools",
  description: "Alternativen zu Shopify, HubSpot, Xero, Deel, Wise und mehr – sortiert nach Tool Match Score, mit geprüften Preisen und Länderbeschränkungen.",
  alternates: { canonical: "/de/alternativen", languages: { en: "/alternatives", de: "/de/alternativen", "x-default": "/alternatives" } },
  openGraph: { url: "/de/alternativen", locale: "de_DE" },
});

export default function AlternativenIndex() {
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Alternativen", path: "/de/alternativen" }]} pageType="CollectionPage" />
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Alternativen zu bekannten Business-Tools</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Für jedes Tool zeigen wir Alternativen, die dieselbe Aufgabe erledigen – sortiert nach Tool Match Score, nie nach Provision.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {alternativePages().map((a) => (
          <Link key={a.base.slug} href={`/de/alternativen/${a.base.slug}`} className="card">
            <h2 className="font-semibold">Alternativen zu {a.base.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{a.alts.length} Tools für {needLabelDe(a)}: {a.alts.slice(0, 3).map((m) => m.tool.name).join(", ")} …</p>
          </Link>
        ))}
      </div>
      <HubFaqs hub="alternatives" locale="de" />
    </div>
    </>
  );
}
