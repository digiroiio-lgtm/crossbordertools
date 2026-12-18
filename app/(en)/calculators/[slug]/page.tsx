import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { calculators, getCalculator } from "@/lib/calculators";
import { getTool } from "@/data/tools";
import { Calculator } from "@/components/Calculator";
import { ToolCard } from "@/components/ToolCard";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => calculators.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCalculator((await params).slug);
  return c ? { title: c.seoTitle ?? c.title, description: c.seoDescription ?? c.intro, alternates: { canonical: `/calculators/${c.slug}` } } : {};
}

export default async function CalculatorPage({ params }: Props) {
  const def = getCalculator((await params).slug);
  if (!def) notFound();
  const partners = def.partners.map(getTool).filter((t) => !!t);
  return (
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
    </div>
  );
}
