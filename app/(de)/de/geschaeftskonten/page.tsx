import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { COUNTRY_PAGES, countryData } from "@/lib/country-pages";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

const title = "Geschäftskonten nach Land: Wer nimmt Ihre Firma an?";
export const metadata: Metadata = seo("de", {
  title,
  description: "Welche Geschäftskonten und Zahlungsanbieter Unternehmen aus Ihrem Land annehmen. Land für Land auf den offiziellen Seiten der Anbieter geprüft.",
  alternates: { canonical: "/de/geschaeftskonten", languages: { en: "/business-accounts", de: "/de/geschaeftskonten", "x-default": "/business-accounts" } },
});

export default function GeschaeftskontenIndex() {
  const rows = COUNTRY_PAGES.map((c) => ({ c, d: countryData(c, "de") }));
  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={breadcrumbLd([{ name: "Geschäftskonten nach Land", path: "/de/geschaeftskonten" }])} />
      <h1 className="text-3xl font-extrabold">Geschäftskonten nach Land</h1>
      <p className="mt-3 max-w-3xl text-slate-700">Die meisten Anbieter für Geschäftskonten und Zahlungen nehmen nur Unternehmen aus bestimmten Ländern an. Wählen Sie das Land, in dem Ihre Firma registriert ist, und sehen Sie, welche Anbieter sie annehmen, welche nicht und welche wir nicht bestätigen konnten. Jede Angabe stammt von der offiziellen Seite des Anbieters, mit Prüfdatum.</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ c, d }) => (
          <li key={c.deSlug}>
            <Link href={`/de/geschaeftskonten/${c.deSlug}`} className="card block hover:border-brand-500">
              <p className="font-bold">{c.flag} {c.de}</p>
              <p className="mt-1 text-sm text-slate-600">{d.accepts.length} von {d.total} Anbietern nehmen an · {d.rejects.length} nicht</p>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-12 max-w-3xl">
        <h2 className="text-xl font-bold">Weitere Länder</h2>
        <p className="mt-2 text-slate-700">Für Unternehmen in der <Link href="/de/fragen/geschaeftskonto-fuer-tuerkisches-unternehmen" className="font-semibold text-brand-700 underline">Türkei</Link> und den <Link href="/de/fragen/geschaeftskonto-fuer-unternehmen-in-den-vae" className="font-semibold text-brand-700 underline">VAE</Link> beantworten wir das ausführlich. Für Deutschland, das Vereinigte Königreich und die USA nutzen Sie den <Link href="/de/rechner/geschaeftskonto-pruefen" className="font-semibold text-brand-700 underline">Geschäftskonto-Check</Link>.</p>
      </section>
      <HubFaqs hub="accounts" locale="de" />
    </div>
  );
}
