import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTool, tools, toolsInCategory } from "@/data/tools";
import { getCategory } from "@/data/categories";
import { AffiliateButton } from "@/components/AffiliateButton";
import { ToolCard } from "@/components/ToolCard";
import { profileOf } from "@/lib/match/score";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { toolDescription, toolFaqs, toolTitle, verifiedPrice } from "@/lib/tool-seo";
import { site } from "@/lib/site";
import { comparisonsFor } from "@/data/comparisons";
import { alternativePages } from "@/lib/alternatives";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getTool((await params).slug);
  if (!tool) return {};
  const title = toolTitle(tool), description = toolDescription(tool);
  return { title, description, alternates: { canonical: `/tools/${tool.slug}` }, openGraph: { title, description, url: `/tools/${tool.slug}` } };
}

export default async function ToolPage({ params }: Props) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();
  const category = getCategory(tool.category)!;
  const alternatives = toolsInCategory(tool.category).filter((t) => t.slug !== tool.slug);
  const p = profileOf(tool);
  const vp = verifiedPrice(tool);
  const faqs = toolFaqs(tool);

  return (
    <div className="container-page py-12">
      <JsonLd data={[
        breadcrumbLd([{ name: "Tools", path: "/tools" }, { name: category.name, path: `/categories/${category.slug}` }, { name: tool.name, path: `/tools/${tool.slug}` }]),
        {
          "@context": "https://schema.org", "@type": "SoftwareApplication", name: tool.name, url: tool.officialUrl,
          applicationCategory: "BusinessApplication", operatingSystem: "Web", description: tool.description,
          ...(vp && p.pricing.fromMonthlyUsd !== undefined && /\$/.test(vp.text) ? { offers: { "@type": "Offer", price: p.pricing.fromMonthlyUsd, priceCurrency: "USD", url: `${site.url}/tools/${tool.slug}` } } : {}),
        },
        faqLd(faqs),
      ]} />
      <nav className="text-sm text-slate-500">
        <Link href="/tools" className="hover:text-ink">Tools</Link> / <Link href={`/categories/${category.slug}`} className="hover:text-ink">{category.name}</Link>
      </nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl font-bold text-brand-700">{tool.name[0]}</span>
            <div>
              <h1 className="text-3xl font-extrabold">{tool.name}: pricing, features &amp; alternatives</h1>
              <p className="text-slate-600">{tool.tagline}</p>
            </div>
          </div>
          <h2 className="mt-10 text-xl font-bold">What is {tool.name}?</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-700">{tool.description}</p>
          <dl className="mt-6 grid gap-4 rounded-2xl border border-slate-200 p-5 text-sm sm:grid-cols-3">
            <div><dt className="text-slate-500">Best for</dt><dd className="mt-1 font-medium">{tool.bestFor.join(" · ")}</dd></div>
            <div><dt className="text-slate-500">Starting price</dt><dd className="mt-1 font-medium">{vp ? vp.text : "See the official site"}</dd></div>
            <div><dt className="text-slate-500">Last checked</dt><dd className="mt-1 font-medium">{p.verification.checkedAt ? fmt(p.verification.checkedAt) : "Not yet verified"}</dd></div>
          </dl>
          <h2 className="mt-8 text-xl font-bold">{tool.name} pricing</h2>
          <p className="mt-3 text-slate-700">{vp ? <>{vp.text}. <span className="text-slate-500">Checked on the official website on {fmt(vp.checked)}. Prices can change, so confirm before you buy.</span></> : tool.pricingNote}</p>
          <h2 className="mt-8 text-xl font-bold">Who is {tool.name} best for?</h2>
          <ul className="mt-3 list-inside list-disc space-y-1 text-slate-700">
            {tool.bestFor.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <h2 className="mt-8 text-xl font-bold">{tool.name} pros and cons</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-emerald-50 p-4"><h3 className="font-semibold text-emerald-800">Pros</h3><ul className="mt-2 space-y-1 text-sm text-emerald-900">{p.benefits.map((b) => <li key={b}>✓ {b}</li>)}</ul></div>
            <div className="rounded-2xl bg-amber-50 p-4"><h3 className="font-semibold text-amber-800">Cons</h3><ul className="mt-2 space-y-1 text-sm text-amber-900">{p.limitations.map((b) => <li key={b}>⚠ {b}</li>)}</ul></div>
          </div>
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
          <h2 className="text-xl font-bold">Best {tool.name} alternatives</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {alternatives.map((t) => <ToolCard key={t.slug} tool={t} showCategory={false} />)}
          </div>
        </section>
      )}
      {(comparisonsFor(tool.slug).length > 0 || alternativePages().some((a) => a.base.slug === tool.slug)) && (
        <section className="mt-16">
          <h2 className="text-xl font-bold">Compare {tool.name}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {alternativePages().some((a) => a.base.slug === tool.slug) && <Link href={`/alternatives/${tool.slug}`} className="chip border-brand-200 font-semibold hover:border-brand-500">{tool.name} alternatives →</Link>}
            {comparisonsFor(tool.slug).map((c) => {
              const other = getTool(c.a === tool.slug ? c.b : c.a)!;
              return <Link key={c.slug} href={`/compare/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{tool.name} vs {other.name} →</Link>;
            })}
          </div>
        </section>
      )}
      <FaqSection title={`${tool.name} FAQs`} faqs={faqs} />
    </div>
  );
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
