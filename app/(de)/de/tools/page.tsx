import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { categories } from "@/data/categories";
import { tools, toolsInCategory } from "@/data/tools";
import { categoryDeByEn } from "@/data/de/categories";
import { taglineDe } from "@/lib/compare-de";
import { CATEGORY_DE } from "@/lib/de";
import { toolHrefDe } from "@/lib/tool-de";

export const metadata: Metadata = seo("de", {
  title: `Business-Software: ${tools.length} Tools im Vergleich`,
  description: "Business-Software für Firmengründung, Geschäftskonten, Zahlungen, Einstellen im Ausland, Buchhaltung, Logistik, Vertrieb und Marketing – mit geprüften Preisen.",
  alternates: { canonical: "/de/tools", languages: { en: "/tools", de: "/de/tools", "x-default": "/tools" } },
  openGraph: { url: "/de/tools", locale: "de_DE" },
});

export default function ToolsDePage() {
  const withTools = categories.filter((c) => toolsInCategory(c.slug).length);
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Tools", path: "/de/tools" }]} pageType="CollectionPage" />
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Business-Software im Überblick</h1>
      <p className="mt-3 max-w-2xl text-slate-600">{tools.length} Tools, um ein Unternehmen zu gründen, zu führen und international wachsen zu lassen – sortiert nach Aufgabe.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {withTools.map((c) => <a key={c.slug} href={`#${c.slug}`} className="rounded-full border border-slate-200 px-3 py-1 text-sm hover:border-brand-500">{CATEGORY_DE[c.slug] ?? c.name}</a>)}
      </div>
      {withTools.map((c) => {
        const de = categoryDeByEn(c.slug);
        return (
          <section key={c.slug} id={c.slug} className="mt-12 scroll-mt-20">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-xl font-bold">{CATEGORY_DE[c.slug] ?? c.name}</h2>
              {de && <Link href={`/de/kategorien/${de.slug}`} className="shrink-0 text-sm font-semibold text-brand-700">Vergleichen →</Link>}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {toolsInCategory(c.slug).map((t) => (
                <Link key={t.slug} href={toolHrefDe(t.slug)} className="card flex h-full flex-col gap-2">
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-slate-600">{taglineDe(t)}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
    </>
  );
}
