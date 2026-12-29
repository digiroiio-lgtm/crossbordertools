import { mcpFor } from "@/data/mcp";
import { RelatedQuestions } from "@/components/RelatedQuestions";
import { PrerequisiteCallout } from "@/components/PrerequisiteCallout";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTool, tools, toolsInCategory } from "@/data/tools";
import { getCategory } from "@/data/categories";
import { AffiliateButton } from "@/components/AffiliateButton";
import { CouponNote } from "@/components/CouponNote";
import { ToolCard } from "@/components/ToolCard";
import { profileOf } from "@/lib/match/score";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { prettyIntegration, toolDescription, toolFaqs, toolTitle, verifiedPrice } from "@/lib/tool-seo";
import { toolFit } from "@/lib/tool-fit";
import { site } from "@/lib/site";
import { hasDe } from "@/lib/tool-de";
import { comparisonsFor } from "@/data/comparisons";
import { alternativePages } from "@/lib/alternatives";
import { feeTableFor } from "@/data/fee-tables";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getTool((await params).slug);
  if (!tool) return {};
  const title = toolTitle(tool), description = toolDescription(tool);
  return seo("en", { title, description, alternates: { canonical: `/tools/${tool.slug}`, ...(hasDe(tool.slug) ? { languages: { en: `/tools/${tool.slug}`, de: `/de/tools/${tool.slug}`, "x-default": `/tools/${tool.slug}` } } : {}) }, openGraph: { title, description, url: `/tools/${tool.slug}` } });
}

export default async function ToolPage({ params }: Props) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();
  const category = getCategory(tool.category)!;
  const alternatives = toolsInCategory(tool.category).filter((t) => t.slug !== tool.slug);
  const p = profileOf(tool);
  const vp = verifiedPrice(tool);
  const faqs = toolFaqs(tool);
  const fit = toolFit(tool);
  const fees = feeTableFor(tool.slug);
  const comps = comparisonsFor(tool.slug);
  const hasAlt = alternativePages().some((a) => a.base.slug === tool.slug);
  const firstOther = comps[0] && getTool(comps[0].a === tool.slug ? comps[0].b : comps[0].a);
  const compareHref = hasAlt ? `/alternatives/${tool.slug}` : comps[0] ? `/compare/${comps[0].slug}` : `/categories/${category.slug}`;
  const compareLabel = hasAlt ? `${tool.name} alternatives` : firstOther ? `${tool.name} vs ${firstOther.name}` : `Other ${category.name.toLowerCase()} tools`;

  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={[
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
          <PrerequisiteCallout slug={tool.slug} locale="en" />
          <dl className="mt-6 grid gap-4 rounded-2xl border border-slate-200 p-5 text-sm sm:grid-cols-3">
            <div><dt className="text-slate-500">Best for</dt><dd className="mt-1 font-medium">{tool.bestFor.join(" · ")}</dd></div>
            <div><dt className="text-slate-500">Starting price</dt><dd className="mt-1 font-medium">{vp ? vp.text : "See the official site"}</dd></div>
            <div><dt className="text-slate-500">Last checked</dt><dd className="mt-1 font-medium">{p.verification.checkedAt ? fmt(p.verification.checkedAt) : "Not yet verified"}</dd></div>
          </dl>
          <h2 className="mt-8 text-xl font-bold">{tool.name} pricing</h2>
          <p className="mt-3 text-slate-700">{vp ? <>{vp.text}. <span className="text-slate-500">Checked on the official website on {fmt(vp.checked)}. Prices can change, so confirm before you buy.</span></> : tool.pricingNote}</p>
          {fees && <>
            <h2 className="mt-8 text-xl font-bold">{tool.name} {fees.kind === "fees" ? "fees" : "plans and prices"} ({fees.region})</h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="p-3 font-semibold">What you pay for</th><th className="p-3 font-semibold">Fee</th></tr></thead>
                <tbody>{fees.rows.map((r) => <tr key={r.item} className="border-t border-slate-200"><td className="p-3 text-slate-700">{r.item}</td><td className="p-3 font-medium">{r.fee}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-slate-500">From <a href={fees.source} target="_blank" rel="noopener nofollow" className="underline hover:text-ink">{tool.name}&apos;s official pricing page</a>, checked {fmt(fees.checkedAt)}. Fees differ by country and can change, so confirm before you sign up.</p>
          </>}
          <h2 className="mt-10 text-xl font-bold">Is {tool.name} right for you?</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-emerald-50 p-5">
              <h3 className="font-semibold text-emerald-800">A good fit if you are</h3>
              <ul className="mt-2 space-y-1 text-sm text-emerald-900">{fit.goodFor.map((b) => <li key={b}>✓ {b}</li>)}</ul>
              {fit.jobs.length > 0 && <>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-emerald-700">and you need</p>
                <div className="mt-2 flex flex-wrap gap-1.5">{fit.jobs.map((j) => <span key={j} className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-emerald-900">{j}</span>)}</div>
              </>}
            </div>
            <div className="rounded-2xl bg-amber-50 p-5">
              <h3 className="font-semibold text-amber-800">Watch out for</h3>
              <ul className="mt-2 space-y-1 text-sm text-amber-900">{fit.skipIf.map((b) => <li key={b}>⚠ {b}</li>)}</ul>
            </div>
          </div>
          {p.benefits.length > 0 && <>
            <h2 className="mt-8 text-xl font-bold">What {tool.name} does well</h2>
            <ul className="mt-3 space-y-1.5 text-slate-700">{p.benefits.map((b) => <li key={b}>✓ {b}</li>)}</ul>
          </>}
          {fit.pairs.length > 0 && <>
            <h2 className="mt-8 text-xl font-bold">What do people use with {tool.name}?</h2>
            <p className="mt-2 text-slate-600">{tool.name} covers one job. These tools fill the gap next to it.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {fit.pairs.map(({ tool: t, purpose }) => (
                <Link key={t.slug} href={`/tools/${t.slug}`} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
                  <p className="font-semibold">{t.name} <span className="font-normal text-slate-500">· for {purpose.toLowerCase()}</span></p>
                  <p className="mt-1 text-sm text-slate-600">{t.tagline}</p>
                </Link>
              ))}
            </div>
          </>}
          {fit.integrations.length > 0 && <>
            <h2 className="mt-8 text-xl font-bold">Does {tool.name} work with your tools?</h2>
            <p className="mt-2 text-slate-600">{tool.name} connects with these, checked on its official website{p.verification.checkedAt ? ` (${fmt(p.verification.checkedAt)})` : ""}:</p>
            <div className="mt-3 flex flex-wrap gap-2">{fit.integrations.map((i) => <span key={i} className="chip border-slate-200">{prettyIntegration(i)}</span>)}</div>
          </>}
          {mcpFor(tool.slug) && (() => { const m = mcpFor(tool.slug)!; return <>
            <h2 className="mt-8 text-xl font-bold">Use {tool.name} with Claude, ChatGPT and other AI assistants</h2>
            <p className="mt-2 text-slate-600">{tool.name} has an official MCP server, so an AI assistant can work with your {tool.name} account{m.clients.length ? ` (named on its site: ${m.clients.join(", ")})` : ""}. {m.plan.en}.</p>
            <p className="mt-2 text-sm"><a href={m.url} target="_blank" rel="noopener nofollow" className="font-semibold text-brand-700 underline">Official MCP setup guide ↗</a> · <a href="/mcp" className="font-semibold text-brand-700 underline">More MCP-ready business tools</a></p>
          </>; })()}
          <h2 className="mt-10 text-xl font-bold">Not sure yet?</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <Link href={compareHref} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Compare</p>
              <p className="mt-1 font-semibold">{compareLabel} →</p>
            </Link>
            <Link href={fit.finderQuery ? `/find?q=${encodeURIComponent(fit.finderQuery)}` : "/find"} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Get a match</p>
              <p className="mt-1 font-semibold">Tell us your situation, we&apos;ll pick the tool →</p>
            </Link>
            {fit.guide ? (
              <Link href={`/best/${fit.guide.slug}`} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Read the guide</p>
                <p className="mt-1 font-semibold">{fit.guide.h1} →</p>
              </Link>
            ) : (
              <Link href={`/categories/${category.slug}`} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Browse</p>
                <p className="mt-1 font-semibold">All {category.name.toLowerCase()} tools →</p>
              </Link>
            )}
          </div>
        </article>
        <aside className="h-fit rounded-2xl border border-slate-200 p-6 lg:sticky lg:top-24">
          <p className="text-sm text-slate-500">Category</p>
          <p className="font-semibold">{category.name}</p>
          <AffiliateButton tool={tool} source={`tool-${tool.slug}`} className="btn-primary mt-6 w-full" />
          <CouponNote tool={tool} locale="en" />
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
      <RelatedQuestions tools={[tool.slug]} />
      <FaqSection title={`${tool.name} FAQs`} faqs={faqs} />
    </div>
  );
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
