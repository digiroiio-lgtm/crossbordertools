import type { Metadata } from "next";
import { GuidePriceTable } from "@/components/GuidePriceTable";
import { seo } from "@/lib/seo/meta";
import { NextStep } from "@/components/NextStep";
import Link from "next/link";
import { AffiliateNotice } from "@/components/AffiliateNotice";
import { Trophy, Rocket, BadgeDollarSign, Globe2 } from "lucide-react";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/data/guides";
import { deGuideForEn } from "@/data/de/guides";
import { awardsFor, listYear, monthLabel, rankGuide, yearTitle } from "@/lib/guides";
import { getTool, toolsInCategory } from "@/data/tools";
import { MIN_TOOLS_TO_INDEX } from "@/data/seo";
import { calculatorsFor } from "@/lib/calculators";
import { getCategory } from "@/data/categories";
import { comparisons } from "@/data/comparisons";
import { AffiliateButton } from "@/components/AffiliateButton";
import { GlanceCards } from "@/components/GlanceCards";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { REGION_LABELS } from "@/lib/match/vocab";
import { site } from "@/lib/site";
import { StepShowcase } from "@/components/StepShowcase";
import { guideShowcase } from "@/lib/guide-showcase";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  const title = yearTitle(g.title, g.tools.length, listYear(g.reviewedAt));
  return seo("en", {
    title,
    description: g.description,
    alternates: { canonical: `/best/${g.slug}`, ...(() => { const de = deGuideForEn(g.slug); return de ? { languages: { en: `/best/${g.slug}`, de: `/de/beste/${de.slug}`, "x-default": `/best/${g.slug}` } } : {}; })() },
    openGraph: { title, description: g.description, url: `/best/${g.slug}` },
  });
}

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} or ${xs.at(-1)}`);

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const ranked = rankGuide(g);
  const year = listYear(g.reviewedAt);
  const awards = awardsFor(ranked);
  const slugs = new Set(g.tools);
  const related = comparisons.filter((c) => slugs.has(c.a) && slugs.has(c.b));
  const cats = g.categories.map(getCategory).filter((c): c is NonNullable<typeof c> => Boolean(c) && toolsInCategory(c!.slug).length >= MIN_TOOLS_TO_INDEX);
  const calcs = calculatorsFor(g.categories);

  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={[
        breadcrumbLd([{ name: "Best tools", path: "/best" }, { name: g.h1, path: `/best/${g.slug}` }]),
        {
          "@context": "https://schema.org", "@type": "ItemList", name: g.h1,
          itemListElement: ranked.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.tool.name, url: `${site.url}/tools/${m.tool.slug}` })),
        },
        faqLd(g.faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/best" className="hover:text-ink">Best tools</Link> / {g.h1.replace(/^Best (.)/, (_, c: string) => c.toUpperCase())}</nav>
      <h1 className="mt-4 text-3xl font-extrabold">{g.h1}{year ? ` in ${year}` : ""}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{g.intro}</p>
      <AffiliateNotice />
      <p className="mt-2 text-sm text-slate-500">
        Last reviewed {monthLabel(g.reviewedAt)} · Prices, features and countries checked on official websites ·{" "}
        <Link href="/methodology" className="underline hover:text-ink">How we rank</Link>
      </p>

      {awards.length > 0 && (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {awards.map((a) => (
            <a key={a.label} href={`#${a.match.tool.slug}`} className="card !p-3 sm:!p-4">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase leading-tight tracking-wide text-brand-700 sm:text-xs">{(() => { const I = /overall/i.test(a.label) ? Trophy : /startup/i.test(a.label) ? Rocket : /value/i.test(a.label) ? BadgeDollarSign : Globe2; return <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-300/60 text-navy-900"><I aria-hidden className="h-4 w-4" strokeWidth={2} /></span>; })()}{a.label}</p>
              <p className="mt-2 text-base font-bold sm:mt-1 sm:text-lg">{a.match.tool.name}</p>
              <p className="mt-1 hidden text-sm text-slate-600 sm:block">{a.reason}</p>
            </a>
          ))}
        </div>
      )}

      {g.priceTable && <GuidePriceTable t={g.priceTable} toolHref={(s) => `/tools/${s}`} />}

      <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Want a ranking for your own business?</p>
        <p className="mt-1 text-sm text-slate-600">Tell us your country, budget and team size and get a personal Tool Match Score for each option.</p>
        <Link href={`/find?q=${encodeURIComponent(g.query)}`} className="btn-primary mt-3 inline-block !py-2">Match me with the right tool →</Link>
      </div>

      <h2 className="mt-10 text-2xl font-bold">{g.h1.replace(/^Best /, "Top ").replace(/^./, (c) => c.toUpperCase())} at a glance</h2>
      <GlanceCards source={`best-${g.slug}`} numbered items={ranked.map((m) => ({ tool: m.tool, href: `#${m.tool.slug}`, score: m.score.total, bestFor: m.bestFor.slice(0, 2).join(" · "), price: m.pricingVerified ? m.pricingModel : "See the official site" }))} />
      <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-slate-200 sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr><th className="p-4">#</th><th className="p-4">Tool</th><th className="p-4">Score</th><th className="p-4">Best for</th><th className="p-4">Starting price</th><th className="p-4"></th></tr>
          </thead>
          <tbody>
            {ranked.map((m, i) => (
              <tr key={m.tool.slug} className="border-t border-slate-100 align-top">
                <td className="p-4 font-bold text-slate-400">{i + 1}</td>
                <td className="p-4"><a href={`#${m.tool.slug}`} className="font-semibold hover:text-brand-700">{m.tool.name}</a><p className="mt-1 text-slate-500">{m.tool.tagline}</p></td>
                <td className="p-4 whitespace-nowrap font-semibold">{m.score.total}<span className="font-normal text-slate-400">/100</span></td>
                <td className="p-4 text-slate-600">{m.bestFor.slice(0, 2).join(" · ")}</td>
                <td className="p-4 text-slate-600">{m.pricingVerified ? m.pricingModel : "See the official site"}</td>
                <td className="p-4 text-right"><AffiliateButton tool={m.tool} source={`best-${g.slug}`} label="Visit" className="btn-secondary !py-2" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-12 space-y-6">
        {ranked.map((m, i) => {
          const p = profileOf(m.tool);
          const not = p.notForCompaniesIn?.map((r) => REGION_LABELS[r]) ?? [];
          return (
            <article key={m.tool.slug} id={m.tool.slug} className="scroll-mt-24 rounded-2xl border border-slate-200 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">{i + 1}. {m.tool.name}</h2>
                  <p className="mt-1 text-slate-600">{m.tool.tagline}</p>
                </div>
                <AffiliateButton tool={m.tool} source={`best-${g.slug}`} label={m.ctaLabel} className="btn-primary !py-2" />
              </div>
              <dl className="mt-4 grid gap-1 text-sm text-slate-600 sm:grid-cols-2">
                <div><dt className="inline font-semibold text-ink">Best for: </dt><dd className="inline">{m.bestFor.join(" · ")}</dd></div>
                <div><dt className="inline font-semibold text-ink">Price: </dt><dd className="inline">{m.pricingVerified ? m.pricingModel : "See the official site"}</dd></div>
                {not.length > 0 && <div className="sm:col-span-2"><dt className="inline font-semibold text-ink">Not available for: </dt><dd className="inline">companies registered in {list(not)}</dd></div>}
                {p.verification.countries !== "verified" && <div className="sm:col-span-2 text-amber-700">Country availability partly verified: check the provider&apos;s terms for your country.</div>}
              </dl>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-semibold">What stands out</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{m.benefits.slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
                <div>
                  <h3 className="font-semibold">Watch out for</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{p.limitations.slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              </div>
              <Link href={`/tools/${m.tool.slug}`} className="mt-4 inline-block text-sm font-semibold text-brand-700 underline">Full {m.tool.name} review →</Link>
            </article>
          );
        })}
      </section>

      <div className="mt-12">
        <StepShowcase id="how-to-choose" locale="en" heading="How to choose" intro="What to check before you pick, with our current #1 for this list." items={guideShowcase(g, g.howToChoose, "en")} />
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Head-to-head comparisons</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {related.map((c) => <Link key={c.slug} href={`/compare/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{getTool(c.a)!.name} vs {getTool(c.b)!.name} →</Link>)}
          </div>
        </section>
      )}

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">How we rank these tools</h2>
        <p className="mt-3 text-slate-700">
          We check prices, supported countries and integrations on each provider&apos;s own website. The order above comes from our 100-point
          Tool Match Score for this need, then how much of the data we could verify. Affiliate commissions never change the score or the order.
          The score here is for a typical business with this need; <Link href={`/find?q=${encodeURIComponent(g.query)}`} className="font-semibold text-brand-700 underline">get your own</Link>.
          {" "}<Link href="/methodology" className="font-semibold text-brand-700 underline">Full methodology</Link> ·{" "}
          <Link href="/disclosure" className="font-semibold text-brand-700 underline">How we make money</Link>
        </p>
      </section>

      <FaqSection title="Frequently asked questions" faqs={g.faqs} />
      <NextStep tools={g.tools} query={g.query} current={`/best/${g.slug}`} />

      {cats.length + calcs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Explore more tools</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {cats.map((c) => <Link key={c.slug} href={`/categories/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{c.name} →</Link>)}
            {calcs.map((c) => <Link key={c.slug} href={`/calculators/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{c.title} →</Link>)}
          </div>
        </section>
      )}
    </div>
  );
}
