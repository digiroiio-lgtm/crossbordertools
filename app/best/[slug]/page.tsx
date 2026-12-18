import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/data/guides";
import { rankGuide } from "@/lib/guides";
import { getTool } from "@/data/tools";
import { getCategory } from "@/data/categories";
import { comparisons } from "@/data/comparisons";
import { AffiliateButton } from "@/components/AffiliateButton";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { REGION_LABELS } from "@/lib/match/vocab";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/best/${g.slug}` },
    openGraph: { title: g.title, description: g.description, url: `/best/${g.slug}` },
  };
}

const month = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} or ${xs.at(-1)}`);

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const ranked = rankGuide(g);
  const checked = ranked.map((m) => m.checkedAt).filter(Boolean).sort().at(-1);
  const slugs = new Set(g.tools);
  const related = comparisons.filter((c) => slugs.has(c.a) && slugs.has(c.b));
  const cats = g.categories.map(getCategory).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="container-page py-12">
      <JsonLd data={[
        breadcrumbLd([{ name: "Guides", path: "/best" }, { name: g.h1, path: `/best/${g.slug}` }]),
        {
          "@context": "https://schema.org", "@type": "ItemList", name: g.h1,
          itemListElement: ranked.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.tool.name, url: `${site.url}/tools/${m.tool.slug}` })),
        },
        faqLd(g.faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/best" className="hover:text-ink">Guides</Link> / {g.h1.replace(/^Best (.)/, (_, c: string) => c.toUpperCase())}</nav>
      <h1 className="mt-4 text-3xl font-extrabold">{g.h1}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{g.intro}</p>
      {checked && <p className="mt-2 text-sm text-slate-500">Prices, features and supported countries checked on official websites · {month(checked)}</p>}

      <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Want a ranking for your own business?</p>
        <p className="mt-1 text-sm text-slate-600">Tell us your country, budget and team size and get a personal Tool Match Score for each option.</p>
        <Link href={`/find?q=${encodeURIComponent(g.query)}`} className="btn-primary mt-3 inline-block !py-2">Match me with the right tool →</Link>
      </div>

      <h2 className="mt-10 text-2xl font-bold">{g.h1.replace(/^Best /, "Top ").replace(/^./, (c) => c.toUpperCase())} at a glance</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr><th className="p-4">#</th><th className="p-4">Tool</th><th className="p-4">Best for</th><th className="p-4">Starting price</th><th className="p-4"></th></tr>
          </thead>
          <tbody>
            {ranked.map((m, i) => (
              <tr key={m.tool.slug} className="border-t border-slate-100 align-top">
                <td className="p-4 font-bold text-slate-400">{i + 1}</td>
                <td className="p-4"><a href={`#${m.tool.slug}`} className="font-semibold hover:text-brand-700">{m.tool.name}</a><p className="mt-1 text-slate-500">{m.tool.tagline}</p></td>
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

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">How to choose</h2>
        {g.howToChoose.map((h) => (
          <div key={h.title} className="mt-5">
            <h3 className="text-lg font-semibold">{h.title}</h3>
            <p className="mt-1 text-slate-700">{h.text}</p>
          </div>
        ))}
      </section>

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
          {" "}<Link href="/disclosure" className="font-semibold text-brand-700 underline">How we make money</Link>
        </p>
      </section>

      <FaqSection title="Frequently asked questions" faqs={g.faqs} />

      {cats.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Explore more tools</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {cats.map((c) => <Link key={c.slug} href={`/categories/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{c.name} →</Link>)}
          </div>
        </section>
      )}
    </div>
  );
}
