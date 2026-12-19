import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import { getCategory } from "@/data/categories";
import { NextStep } from "@/components/NextStep";
import Link from "next/link";
import { AffiliateNotice } from "@/components/AffiliateNotice";
import { notFound } from "next/navigation";
import { altDescription, altFaqs, alternativePages, alternativesFor, MIN_ALTERNATIVES } from "@/lib/alternatives";
import { listYear, monthLabel, yearTitle } from "@/lib/guides";
import { side } from "@/lib/compare";
import { comparisons } from "@/data/comparisons";
import { guides } from "@/data/guides";
import { AffiliateButton } from "@/components/AffiliateButton";
import { GlanceCards } from "@/components/GlanceCards";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { REGION_LABELS } from "@/lib/match/vocab";
import { verifiedPrice } from "@/lib/tool-seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => alternativePages().map((a) => ({ slug: a.base.slug }));

const load = (slug: string) => { const a = alternativesFor(slug); return a && a.alts.length >= MIN_ALTERNATIVES ? a : undefined; };
const orList = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} or ${xs.at(-1)}`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = load((await params).slug);
  if (!a) return {};
  const title = yearTitle(`Best ${a.base.name} Alternatives`, a.alts.length, a.reviewedAt ? listYear(a.reviewedAt) : undefined);
  const description = altDescription(a);
  return seo("en", { title, description, alternates: { canonical: `/alternatives/${a.base.slug}`, languages: { en: `/alternatives/${a.base.slug}`, de: `/de/alternativen/${a.base.slug}`, "x-default": `/alternatives/${a.base.slug}` } }, openGraph: { title, description, url: `/alternatives/${a.base.slug}` } });
}

export default async function AlternativesPage({ params }: Props) {
  const a = load((await params).slug);
  if (!a) notFound();
  const X = a.base.name;
  const year = a.reviewedAt ? listYear(a.reviewedAt) : undefined;
  const bp = profileOf(a.base);
  const basePrice = verifiedPrice(a.base);
  const faqs = altFaqs(a);
  const cmp = (s: string) => comparisons.find((c) => (c.a === s && c.b === a.base.slug) || (c.b === s && c.a === a.base.slug));
  const relatedGuides = guides.filter((g) => g.tools.includes(a.base.slug));
  const q = `${a.needLabel} like ${X}`;

  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={[
        breadcrumbLd([{ name: "Alternatives", path: "/alternatives" }, { name: `${X} alternatives`, path: `/alternatives/${a.base.slug}` }]),
        { "@context": "https://schema.org", "@type": "ItemList", name: `${X} alternatives`, itemListElement: a.alts.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.tool.name, url: `${site.url}/tools/${m.tool.slug}` })) },
        faqLd(faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/alternatives" className="hover:text-ink">Alternatives</Link> / {X}</nav>
      <h1 className="mt-4 text-3xl font-extrabold">Best {X} alternatives{year ? ` in ${year}` : ""}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
        Looking for an alternative to {X}? These {a.alts.length} tools also cover {a.needLabel.toLowerCase()}, ranked by our Tool Match Score.
        {" "}{a.alts[0].tool.name} ranks first. Below you&apos;ll see when each one is a better fit than {X}, its verified starting price and the countries it doesn&apos;t accept.
      </p>
      <AffiliateNotice />
      {a.reviewedAt && <p className="mt-2 text-sm text-slate-500">Last reviewed {monthLabel(a.reviewedAt)} · <Link href="/methodology" className="underline hover:text-ink">How we rank</Link></p>}

      <section className="mt-8 grid gap-6 rounded-2xl border border-slate-200 p-6 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold">Why people look for {X} alternatives</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">{bp.limitations.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
        <div>
          <h2 className="text-xl font-bold">{X} at a glance</h2>
          <p className="mt-3 text-sm text-slate-700">{a.base.tagline}</p>
          <p className="mt-2 text-sm text-slate-700"><strong>Price:</strong> {basePrice ? basePrice.text : "See the official site"}</p>
          <p className="mt-2 text-sm text-slate-700"><strong>Best for:</strong> {a.base.bestFor.join(" · ")}</p>
          <Link href={`/tools/${a.base.slug}`} className="mt-3 inline-block text-sm font-semibold text-brand-700 underline">Full {X} review →</Link>
        </div>
      </section>

      <h2 className="mt-10 text-2xl font-bold">{X} alternatives at a glance</h2>
      <GlanceCards source={`alt-${a.base.slug}`} numbered items={a.alts.map((m) => ({ tool: m.tool, href: `#${m.tool.slug}`, score: m.score.total, price: m.pricingVerified ? m.pricingModel : "See the official site" }))} />
      <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-slate-200 sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">#</th><th className="p-4">Alternative</th><th className="p-4">Score</th><th className="p-4">Starting price</th><th className="p-4"></th></tr></thead>
          <tbody>
            {a.alts.map((m, i) => (
              <tr key={m.tool.slug} className="border-t border-slate-100 align-top">
                <td className="p-4 font-bold text-slate-400">{i + 1}</td>
                <td className="p-4"><a href={`#${m.tool.slug}`} className="font-semibold hover:text-brand-700">{m.tool.name}</a><p className="mt-1 text-slate-500">{m.tool.tagline}</p></td>
                <td className="p-4 whitespace-nowrap font-semibold">{m.score.total}<span className="font-normal text-slate-400">/100</span></td>
                <td className="p-4 text-slate-600">{m.pricingVerified ? m.pricingModel : "See the official site"}</td>
                <td className="p-4 text-right"><AffiliateButton tool={m.tool} source={`alt-${a.base.slug}`} label="Visit" className="btn-secondary !py-2" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-12 space-y-6">
        {a.alts.map((m, i) => {
          const p = profileOf(m.tool);
          const reasons = side(m.tool, a.base).reasons;
          const not = p.verification.countries === "verified" ? p.notForCompaniesIn?.map((r) => REGION_LABELS[r]) ?? [] : [];
          const c = cmp(m.tool.slug);
          return (
            <article key={m.tool.slug} id={m.tool.slug} className="scroll-mt-24 rounded-2xl border border-slate-200 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">{i + 1}. {m.tool.name}</h2>
                  <p className="mt-1 text-slate-600">{m.tool.tagline}</p>
                </div>
                <AffiliateButton tool={m.tool} source={`alt-${a.base.slug}`} label={m.ctaLabel} className="btn-primary !py-2" />
              </div>
              {reasons.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold">Choose {m.tool.name} over {X} if</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{reasons.map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
              )}
              <dl className="mt-4 grid gap-1 text-sm text-slate-600 sm:grid-cols-2">
                <div><dt className="inline font-semibold text-ink">Price: </dt><dd className="inline">{m.pricingVerified ? m.pricingModel : "See the official site"}</dd></div>
                <div><dt className="inline font-semibold text-ink">Best for: </dt><dd className="inline">{m.bestFor.join(" · ")}</dd></div>
                {not.length > 0 && <div className="sm:col-span-2"><dt className="inline font-semibold text-ink">Not available for: </dt><dd className="inline">companies registered in {orList(not)}</dd></div>}
                {p.verification.countries !== "verified" && <div className="sm:col-span-2 text-amber-700">Country availability partly verified: check the provider&apos;s terms for your country.</div>}
              </dl>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div><h3 className="font-semibold">What stands out</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{m.benefits.slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul></div>
                <div><h3 className="font-semibold">Watch out for</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{p.limitations.slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-brand-700">
                <Link href={`/tools/${m.tool.slug}`} className="underline">Full {m.tool.name} review →</Link>
                {c && <Link href={`/compare/${c.slug}`} className="underline">{X} vs {m.tool.name} →</Link>}
              </div>
            </article>
          );
        })}
      </section>

      <div className="mt-12 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Not sure which one fits?</p>
        <p className="mt-1 text-sm text-slate-600">Tell us your country, budget and team size and get a personal Tool Match Score for each option.</p>
        <Link href={`/find?q=${encodeURIComponent(q)}`} className="btn-primary mt-3 inline-block !py-2">Match me with the right tool →</Link>
      </div>

      <FaqSection title="Frequently asked questions" faqs={faqs} />
      <NextStep tools={[a.base.slug, ...a.alts.map((m) => m.tool.slug)]} need={getCategory(a.base.category)?.need} current={`/alternatives/${a.base.slug}`} />

      {relatedGuides.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Related buyer&apos;s guides</h2>
          <div className="mt-4 flex flex-wrap gap-3">{relatedGuides.map((g) => <Link key={g.slug} href={`/best/${g.slug}`} className="chip border-slate-200 hover:border-brand-500">{g.h1} →</Link>)}</div>
        </section>
      )}
    </div>
  );
}
