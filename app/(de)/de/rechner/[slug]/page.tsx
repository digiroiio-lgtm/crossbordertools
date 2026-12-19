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
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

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
      <JsonLd locale="de" data={breadcrumbLd([{ name: "Rechner", path: "/de/rechner" }, { name: c.title, path: `/de/rechner/${c.slug}` }])} />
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
    </div>
  );
}
