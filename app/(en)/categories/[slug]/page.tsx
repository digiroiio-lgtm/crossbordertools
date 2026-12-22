import { RelatedQuestions } from "@/components/RelatedQuestions";
import { AlternativeLinks, CountryLinks } from "@/components/seo/RelatedPages";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import { NextStep } from "@/components/NextStep";
import Link from "next/link";
import { AffiliateNotice } from "@/components/AffiliateNotice";
import { CategoryIcon } from "@/components/Icon";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { toolsInCategory } from "@/data/tools";
import { MIN_TOOLS_TO_INDEX, seoForCategory } from "@/data/seo";
import { AffiliateButton } from "@/components/AffiliateButton";
import { GlanceCards } from "@/components/GlanceCards";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { site } from "@/lib/site";
import { comparisons } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { guides } from "@/data/guides";
import { categoryDeByEn } from "@/data/de/categories";
import { calculatorsFor } from "@/lib/calculators";
import { featuredByCategory } from "@/data/featured";
import { FeaturedPartner } from "@/components/FeaturedPartner";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.filter((c) => toolsInCategory(c.slug).length).map((c) => ({ slug: c.slug }));

const seoOf = (slug: string) => {
  const c = getCategory(slug)!;
  return seoForCategory(c.slug, c.name, c.description, toolsInCategory(c.slug).map((t) => t.name));
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!getCategory(slug)) return {};
  const s = seoOf(slug);
  return seo("en", {
    title: s.title,
    description: s.description,
    alternates: { canonical: `/categories/${slug}`, ...(categoryDeByEn(slug) ? { languages: { en: `/categories/${slug}`, de: `/de/kategorien/${categoryDeByEn(slug)!.slug}`, "x-default": `/categories/${slug}` } } : {}) },
    openGraph: { title: s.title, description: s.description, url: `/categories/${slug}` },
    robots: toolsInCategory(slug).length < MIN_TOOLS_TO_INDEX ? { index: false, follow: true } : undefined,
  });
}

const latest = (dates: (string | undefined)[]) => dates.filter(Boolean).sort().at(-1);
const month = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).slug);
  if (!category) notFound();
  const s = seoOf(category.slug);
  const list = toolsInCategory(category.slug);
  const featured = list.find((t) => t.slug === featuredByCategory[category.slug] && t.affiliateUrl);
  const checked = latest(list.map((t) => profileOf(t).verification.checkedAt));

  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={[
        breadcrumbLd([{ name: "Tools", path: "/tools" }, { name: category.name, path: `/categories/${category.slug}` }]),
        {
          "@context": "https://schema.org", "@type": "ItemList", name: s.h1,
          itemListElement: list.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `${site.url}/tools/${t.slug}` })),
        },
        ...(s.faqs.length ? [faqLd(s.faqs)] : []),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/tools" className="hover:text-ink">Tools</Link> / {category.name}</nav>
      <div className="mt-4 flex items-center gap-4"><span className="icon-tile !h-12 !w-12"><CategoryIcon slug={category.slug} className="h-6 w-6" /></span><h1 className="text-3xl font-extrabold">{s.h1}</h1></div>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{s.intro}</p>
      <AffiliateNotice />
      {checked && <p className="mt-2 text-sm text-slate-500">Prices and features checked on official websites · {month(checked)}</p>}
      {["business-banking", "international-payments"].includes(category.slug) && (
        <p className="mt-3 text-sm"><Link href="/calculators/business-account-eligibility" className="font-semibold text-brand-700 underline">Free tool: which accounts accept companies from your country? →</Link></p>
      )}

      {featured && <FeaturedPartner tool={featured} source={`featured-cat-${category.slug}`} />}

      <h2 className="mt-10 text-2xl font-bold">{s.h1.replace(/^Best /, "Top ").replace(/^./, (c) => c.toUpperCase())} at a glance</h2>
      <GlanceCards source={`cat-${category.slug}`} items={list.map((t) => { const p = profileOf(t); return { tool: t, href: `/tools/${t.slug}`, bestFor: t.bestFor.join(" · "), price: p.verification.pricing === "verified" && p.pricing.note ? p.pricing.note : "See the official site" }; })} />
      <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-slate-200 sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr><th className="p-4">Tool</th><th className="p-4">Best for</th><th className="p-4">Starting price</th><th className="p-4"></th></tr>
          </thead>
          <tbody>
            {list.map((t) => {
              const p = profileOf(t);
              const price = p.verification.pricing === "verified" && p.pricing.note ? p.pricing.note : "See the official site";
              return (
                <tr key={t.slug} className="border-t border-slate-100 align-top">
                  <td className="p-4"><Link href={`/tools/${t.slug}`} className="font-semibold hover:text-brand-700">{t.name}</Link><p className="mt-1 text-slate-500">{t.tagline}</p></td>
                  <td className="p-4 text-slate-600">{t.bestFor.join(" · ")}</td>
                  <td className="p-4 text-slate-600">{price}</td>
                  <td className="p-4 text-right"><AffiliateButton tool={t} source={`cat-${category.slug}`} label="Visit" className="btn-secondary !py-2" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {(() => {
        const inCat = comparisons.filter((c) => list.some((t) => t.slug === c.a) || list.some((t) => t.slug === c.b));
        return inCat.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">Head-to-head comparisons</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {inCat.map((c) => <Link key={c.slug} href={`/compare/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{getTool(c.a)!.name} vs {getTool(c.b)!.name} →</Link>)}
            </div>
          </section>
        );
      })()}

      {(() => {
        const gs = guides.filter((g) => g.categories.includes(category.slug));
        return gs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">Buyer&apos;s guides</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {gs.map((g) => <Link key={g.slug} href={`/best/${g.slug}`} className="chip border-slate-200 hover:border-brand-500">{g.h1} →</Link>)}
            </div>
          </section>
        );
      })()}

      {calculatorsFor([category.slug]).length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Free cost calculator</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {calculatorsFor([category.slug]).map((c) => <Link key={c.slug} href={`/calculators/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{c.title} →</Link>)}
          </div>
        </section>
      )}

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">How we compare these tools</h2>
        <p className="mt-3 text-slate-700">
          We check prices, supported countries and integrations on each provider&apos;s own website and show the date we checked.
          When you <Link href="/find" className="font-semibold text-brand-700 underline">describe your business</Link>, each tool gets a 100-point
          Tool Match Score based on your needs, budget, market and company size. Affiliate commissions never change the score or the order.
          {" "}<Link href="/methodology" className="font-semibold text-brand-700 underline">How we rank</Link>
        </p>
      </section>

      <AlternativeLinks tools={list.map((t) => t.slug)} />
      {["business-banking", "international-payments"].includes(category.slug) && <CountryLinks />}
      <RelatedQuestions tools={list.map((t) => t.slug)} limit={8} />
      <FaqSection title="Frequently asked questions" faqs={s.faqs} />
      <NextStep tools={list.map((t) => t.slug)} need={category.need} current={`/categories/${category.slug}`} />
    </div>
  );
}
