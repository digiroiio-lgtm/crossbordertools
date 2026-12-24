import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { calculatorsDe } from "@/lib/calculators-de";

export const metadata: Metadata = seo("de", {
  title: "Kostenlose Business-Rechner & Geschäftskonto-Check",
  description: "Kostenlose Rechner für Employer-of-Record-, UK-Limited- und 3PL-Kosten sowie ein Check, welche Geschäftskonten Unternehmen aus Ihrem Land annehmen.",
  alternates: { canonical: "/de/rechner", languages: { en: "/calculators", de: "/de/rechner", "x-default": "/calculators" } },
});

export default function RechnerIndex() {
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Rechner", path: "/de/rechner" }]} pageType="CollectionPage" />
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Kostenlose Kostenrechner für Unternehmen</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {calculatorsDe.map((c) => (
          <Link key={c.slug} href={`/de/rechner/${c.slug}`} className="card">
            <h2 className="font-semibold">{c.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{c.intro}</p>
          </Link>
        ))}
        <Link href="/de/rechner/geschaeftskonto-pruefen" className="card">
          <h2 className="font-semibold">Geschäftskonto-Check</h2>
          <p className="mt-2 text-sm text-slate-600">Sehen Sie, welche Geschäftskonten und Zahlungsanbieter Unternehmen aus Ihrem Land annehmen.</p>
        </Link>
      </div>
      <HubFaqs hub="calculators" locale="de" />
    </div>
    </>
  );
}
