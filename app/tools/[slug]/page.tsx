import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTool, tools, toolsInCategory } from "@/data/tools";
import { getCategory } from "@/data/categories";
import { AffiliateButton } from "@/components/AffiliateButton";
import { ToolCard } from "@/components/ToolCard";
import { profileOf } from "@/lib/match/score";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getTool((await params).slug);
  if (!tool) return {};
  return { title: `${tool.name} review: features, pricing & who it's for`, description: tool.tagline };
}

export default async function ToolPage({ params }: Props) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();
  const category = getCategory(tool.category)!;
  const alternatives = toolsInCategory(tool.category).filter((t) => t.slug !== tool.slug);

  return (
    <div className="container-page py-12">
      <nav className="text-sm text-slate-500">
        <Link href="/tools" className="hover:text-ink">Tools</Link> / <Link href={`/categories/${category.slug}`} className="hover:text-ink">{category.name}</Link>
      </nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl font-bold text-brand-700">{tool.name[0]}</span>
            <div>
              <h1 className="text-3xl font-extrabold">{tool.name}</h1>
              <p className="text-slate-600">{tool.tagline}</p>
            </div>
          </div>
          <h2 className="mt-10 text-xl font-bold">What is {tool.name}?</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{tool.description}</p>
          <h2 className="mt-8 text-xl font-bold">Best for</h2>
          <ul className="mt-3 list-inside list-disc space-y-1 text-slate-700">
            {tool.bestFor.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <h2 className="mt-8 text-xl font-bold">Pricing</h2>
          <p className="mt-3 text-slate-700">{verifiedPricing(tool) ?? tool.pricingNote}</p>
        </article>
        <aside className="h-fit rounded-2xl border border-slate-200 p-6 lg:sticky lg:top-24">
          <p className="text-sm text-slate-500">Category</p>
          <p className="font-semibold">{category.name}</p>
          <AffiliateButton tool={tool} source={`tool-${tool.slug}`} className="btn-primary mt-6 w-full" />
          <Link href="/stack" className="btn-secondary mt-3 w-full">Build my full stack</Link>
          <p className="mt-4 text-xs text-slate-400">We may earn a commission if you sign up via our links. <Link href="/disclosure" className="underline">Learn more</Link>.</p>
        </aside>
      </div>
      {alternatives.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold">{tool.name} alternatives</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {alternatives.map((t) => <ToolCard key={t.slug} tool={t} showCategory={false} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function verifiedPricing(tool: Parameters<typeof profileOf>[0]): string | null {
  const p = profileOf(tool);
  if (p.verification.pricing !== "verified" || !p.pricing.note || !p.verification.checkedAt) return null;
  return `${p.pricing.note} (checked on the official website, ${p.verification.checkedAt}). Prices can change — confirm before you buy.`;
}
