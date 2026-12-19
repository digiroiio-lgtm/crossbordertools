import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { guidesDe } from "@/data/de/guides";

export const metadata: Metadata = seo("de", {
  title: "Die besten Business-Tools: Ratgeber",
  description: "Unabhängige Ratgeber zu Geschäftskonten, Buchhaltung, CRM, E-Mail- und SMS-Marketing, Versand, KI-Tools und mehr – mit geprüften Preisen.",
  alternates: { canonical: "/de/beste", languages: { en: "/best", de: "/de/beste", "x-default": "/best" } },
});

export default function BesteIndex() {
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Ratgeber", path: "/de/beste" }]} pageType="CollectionPage" />
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Die besten Business-Tools</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Jeder Ratgeber vergleicht Tools nach dem gleichen Tool Match Score, mit Preisen und Länderregeln von den offiziellen Websites. Provisionen beeinflussen das Ranking nie.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {guidesDe.map((g) => (
          <Link key={g.slug} href={`/de/beste/${g.slug}`} className="card">
            <h2 className="font-semibold">{g.h1}</h2>
            <p className="mt-2 text-sm text-slate-600">{g.description}</p>
          </Link>
        ))}
      </div>
    </div>
    </>
  );
}
