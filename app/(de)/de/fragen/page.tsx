import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { questionsDe } from "@/data/de/questions";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("de", {
  title: "Fragen zu Business-Tools, kurz beantwortet",
  description: "Kurze Antworten mit Quellen zu US-LLC, Employer of Record, internationalen Geschäftskonten, Auszahlungen, E-Signaturen und mehr.",
  alternates: { canonical: "/de/fragen", languages: { en: "/questions", de: "/de/fragen", "x-default": "/questions" } },
});

export default function FragenIndex() {
  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={breadcrumbLd([{ name: "Fragen", path: "/de/fragen" }])} />
      <h1 className="text-3xl font-extrabold">Fragen, kurz beantwortet</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-700">Kurze Antworten auf die Fragen, die sich Gründer vor der Wahl eines Tools stellen – auf Basis dessen, was jeder Anbieter auf seiner offiziellen Website veröffentlicht.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {questionsDe.map((q) => (
          <li key={q.slug}>
            <Link href={`/de/fragen/${q.slug}`} className="block h-full rounded-2xl border border-slate-200 p-5 hover:border-brand-500">
              <h2 className="hyphens-auto break-words font-bold" lang="de">{q.question}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">{q.answer}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
