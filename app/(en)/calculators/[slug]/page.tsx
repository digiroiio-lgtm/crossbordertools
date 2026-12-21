import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { getCategory } from "@/data/categories";
import { guides } from "@/data/guides";
import Link from "next/link";
import { notFound } from "next/navigation";
import { calculators, getCalculator } from "@/lib/calculators";
import { getTool } from "@/data/tools";
import { Calculator } from "@/components/Calculator";
import { ToolCard } from "@/components/ToolCard";
import { calculatorDeByEn } from "@/lib/calculators-de";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => calculators.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCalculator((await params).slug);
  if (!c) return {};
  const de = calculatorDeByEn(c.slug);
  const path = `/calculators/${c.slug}`;
  return seo("en", { title: c.seoTitle ?? c.title, description: c.seoDescription ?? c.intro, alternates: { canonical: path, ...(de ? { languages: { en: path, de: `/de/rechner/${de.slug}`, "x-default": path } } : {}) } });
}

export default async function CalculatorPage({ params }: Props) {
  const def = getCalculator((await params).slug);
  if (!def) notFound();
  const partners = def.partners.map(getTool).filter((t) => !!t);
  return (
    <>
    <JsonLd locale="en" data={[faqLd(def.faqs)]} crumbs={[{ name: "Calculators", path: "/calculators" }, { name: def.title, path: `/calculators/${def.slug}` }]} />
    <div className="container-page py-12">
      <nav className="text-sm text-slate-500"><Link href="/calculators" className="hover:text-ink">Calculators</Link> / {def.title}</nav>
      <h1 className="mt-4 text-3xl font-extrabold">{def.title}</h1>
      <p className="mt-3 max-w-2xl text-slate-600">{def.intro}</p>
      <div className="mt-10"><Calculator slug={def.slug} /></div>
      <section className="mt-16">
        <h2 className="text-xl font-bold">Get real quotes from these providers</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </section>
      <section className="mt-16 max-w-3xl">
        <h2 className="text-xl font-bold">How this estimate works</h2>
        <p className="mt-3 text-slate-700">The calculator adds up these inputs. Every default is an editable estimate, so change them to match your case:</p>
        <ul className="mt-3 list-disc space-y-1 pl-6 text-slate-700">
          {def.fields.map((f) => <li key={f.key}>{f.label}{f.suffix ? ` (${f.suffix})` : ""}</li>)}
        </ul>
        <p className="mt-3 text-sm text-slate-500">{def.note}</p>
      </section>
      <FaqSection title="Frequently asked questions" faqs={def.faqs} />
      {(() => {
        const cat = getCategory(def.category);
        const gs = guides.filter((g) => g.categories.includes(def.category));
        return (
          <section className="mt-12">
            <h2 className="text-xl font-bold">Compare providers</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {cat && <Link href={`/categories/${cat.slug}`} className="chip border-brand-200 font-semibold hover:border-brand-500">{cat.name} →</Link>}
              {gs.map((g) => <Link key={g.slug} href={`/best/${g.slug}`} className="chip border-slate-200 hover:border-brand-500">{g.h1} →</Link>)}
              <Link href="/calculators" className="chip border-slate-200 hover:border-brand-500">All calculators →</Link>
            </div>
          </section>
        );
      })()}
    </div>
    </>
  );
}
