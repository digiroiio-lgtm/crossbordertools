import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCalculator } from "@/lib/calculators";
import { calculatorsDe, getCalculatorDe } from "@/lib/calculators-de";
import { getTool } from "@/data/tools";
import { Calculator } from "@/components/Calculator";
import { AffiliateButton } from "@/components/AffiliateButton";
import { taglineDe } from "@/lib/compare-de";
import { hasDe } from "@/lib/tool-de";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { categoryDeByEn } from "@/data/de/categories";
import { getGuide } from "@/data/guides";
import { guidesDe } from "@/data/de/guides";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => calculatorsDe.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCalculatorDe((await params).slug);
  if (!c) return {};
  const path = `/de/rechner/${c.slug}`, en = `/calculators/${c.en}`;
  return seo("de", { title: c.seoTitle, description: c.seoDescription, alternates: { canonical: path, languages: { en, de: path, "x-default": en } } });
}

export default async function RechnerPage({ params }: Props) {
  const c = getCalculatorDe((await params).slug);
  const def = c && getCalculator(c.en);
  if (!c || !def) notFound();
  const partners = def.partners.map(getTool).filter((t) => !!t);
  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[breadcrumbLd([{ name: "Rechner", path: "/de/rechner" }, { name: c.title, path: `/de/rechner/${c.slug}` }]), faqLd(c.faqs)]} />
      <nav className="text-sm text-slate-500"><Link href="/de/rechner" className="hover:text-ink">Rechner</Link> / {c.title}</nav>
      <h1 className="mt-4 min-w-0 hyphens-auto break-words text-3xl font-extrabold" lang="de">{c.title}</h1>
      <p className="mt-3 max-w-2xl text-slate-600">{c.intro}</p>
      <div className="mt-10"><Calculator slug={def.slug} locale="de" /></div>
      <section className="mt-16">
        <h2 className="text-xl font-bold">Echte Angebote bei diesen Anbietern einholen</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((t) => (
            <article key={t.slug} className="card flex flex-col">
              <h3 className="font-semibold">{hasDe(t.slug) ? <Link href={`/de/tools/${t.slug}`} className="hover:text-brand-700">{t.name}</Link> : t.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{taglineDe(t)}</p>
              <div className="mt-auto pt-4"><AffiliateButton tool={t} source={`de-calc-${c.en}`} label="Zur Website" className="btn-secondary !py-2" /></div>
            </article>
          ))}
        </div>
      </section>
      <section className="mt-16 max-w-3xl">
        <h2 className="text-xl font-bold">So funktioniert die Schätzung</h2>
        <p className="mt-3 text-slate-700">Der Rechner addiert diese Angaben. Alle Standardwerte sind änderbare Schätzungen; passen Sie sie an Ihren Fall an:</p>
        <ul className="mt-3 list-disc space-y-1 pl-6 text-slate-700">
          {def.fields.map((f) => { const l = c.fields[f.key]; return <li key={f.key}>{l?.label ?? f.label}{l?.suffix ? ` (${l.suffix})` : ""}</li>; })}
        </ul>
        <p className="mt-3 text-sm text-slate-500">{c.note}</p>
      </section>
      <FaqSection title="Häufige Fragen" faqs={c.faqs} />
      {(() => {
        const cat = categoryDeByEn(def.category);
        const gs = guidesDe.filter((g) => getGuide(g.en)?.categories.includes(def.category));
        return (
          <section className="mt-12">
            <h2 className="text-xl font-bold">Anbieter vergleichen</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {cat && <Link href={`/de/kategorien/${cat.slug}`} className="chip border-brand-200 font-semibold hover:border-brand-500">{cat.name} →</Link>}
              {gs.map((g) => <Link key={g.slug} href={`/de/beste/${g.slug}`} className="chip border-slate-200 hover:border-brand-500">{g.h1} →</Link>)}
              <Link href="/de/rechner" className="chip border-slate-200 hover:border-brand-500">Alle Rechner →</Link>
            </div>
          </section>
        );
      })()}
    </div>
  );
}
