import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COUNTRY_PAGES, andList, cap, countryByEnSlug, countryData, type CountryRow } from "@/lib/country-pages";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { AffiliateButton } from "@/components/AffiliateButton";
import { ToolLogo } from "@/components/ToolLogo";
import { monthLabel } from "@/lib/guides";
import { site } from "@/lib/site";
import type { Faq } from "@/data/seo";

type Props = { params: Promise<{ country: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => COUNTRY_PAGES.map((c) => ({ country: c.enSlug }));

const titleOf = (name: string) => `Business Accounts for Companies in ${cap(name)}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = countryByEnSlug((await params).country);
  if (!c) return {};
  const d = countryData(c);
  const path = `/business-accounts/${c.enSlug}`;
  const description = `${d.accepts.length} of ${d.total} business account and payment providers we track accept companies registered in ${c.en}. Checked on each provider's official page.`;
  return seo("en", {
    title: titleOf(c.en), description,
    alternates: { canonical: path, languages: { en: path, de: `/de/geschaeftskonten/${c.deSlug}`, "x-default": path } },
    openGraph: { title: titleOf(c.en), description, url: path },
  });
}

function SourceLink({ r }: { r: CountryRow }) {
  if (!r.source) return null;
  return <a href={r.source} target="_blank" rel="noopener nofollow" className="underline decoration-slate-300 underline-offset-2 hover:text-ink">official source</a>;
}

export default async function CountryPage({ params }: Props) {
  const c = countryByEnSlug((await params).country);
  if (!c) notFound();
  const d = countryData(c);
  const path = `/business-accounts/${c.enSlug}`;
  const names = (rs: CountryRow[]) => rs.map((r) => r.tool.name);
  const big = ["wise-business", "airwallex", "revolut-business"];
  const bigYes = d.accepts.filter((r) => big.includes(r.tool.slug)).map((r) => r.tool.name);
  const bigNo = d.rejects.filter((r) => big.includes(r.tool.slug)).map((r) => r.tool.name);
  const bigUnknown = d.unverified.filter((r) => big.includes(r.tool.slug)).map((r) => r.tool.name);
  const checked = d.checkedAt ? monthLabel(d.checkedAt) : "";
  const answer = `${d.accepts.length} of the ${d.total} business account and payment providers we track accept companies registered in ${c.en}${d.accepts.length ? `: ${andList(names(d.accepts))}` : ""}. ${d.rejects.length ? `${d.rejects.length} don't, including ${andList(names(d.rejects).slice(0, 4))}.` : ""} We checked each provider's official eligibility page${checked ? ` (last check: ${checked})` : ""}.`;

  const faqs: Faq[] = [
    { q: `Which business accounts accept companies registered in ${c.en}?`, a: d.accepts.length ? `As of our last check, ${andList(names(d.accepts))} accept companies registered in ${c.en}. Each still reviews your business, owners and documents before approving.` : `None of the providers we track confirmed that they accept companies registered in ${c.en}.` },
    { q: `Can a company in ${c.en} use Wise Business, Airwallex or Revolut Business?`, a: [bigYes.length ? `${andList(bigYes)} ${bigYes.length > 1 ? "accept" : "accepts"} companies registered in ${c.en}.` : "", bigNo.length ? `${andList(bigNo)} ${bigNo.length > 1 ? "don't" : "doesn't"}.` : "", bigUnknown.length ? `We couldn't confirm ${andList(bigUnknown)} on the official site, so we don't list it as an option.` : ""].filter(Boolean).join(" ") },
    { q: "Does being accepted mean my account will be approved?", a: "No. Being on a provider's list of supported countries is the first condition. Providers also check where the owners live, what the business does and its documents, and the final decision is always theirs." },
  ];
  if (d.formation.length) faqs.push({ q: `Can I form a US LLC from ${c.en}?`, a: `${andList(names(d.formation))} accept founders who live in ${c.en}, based on their published country restrictions. A US company can open more account options, but banks and payment providers still review each application.` });

  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={[
        breadcrumbLd([{ name: "Business accounts by country", path: "/business-accounts" }, { name: cap(c.en), path }]),
        faqLd(faqs),
        { "@context": "https://schema.org", "@type": "ItemList", name: `Business accounts that accept companies in ${c.en}`, itemListElement: d.accepts.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.tool.name, url: `${site.url}/tools/${r.tool.slug}` })) },
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/business-accounts" className="hover:text-ink">Business accounts by country</Link> / {cap(c.en)}</nav>
      <h1 className="mt-4 max-w-3xl text-3xl font-extrabold">{c.flag} Business accounts that accept companies in {c.en}</h1>
      <p className="mt-2 text-sm text-slate-500">{checked && <>Last checked {checked} · </>}Based on the providers&apos; official eligibility pages · <Link href="/methodology" className="underline hover:text-ink">How we check facts</Link></p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-brand-100 bg-brand-50 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Short answer</p>
        <p className="mt-2 text-lg leading-relaxed text-slate-800">{answer}</p>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Providers that accept companies in {c.en}</h2>
        <p className="mt-3 max-w-3xl text-slate-700">These providers list {c.en} as a supported country for the company that signs up. They are ordered by Tool Match Score for a business account that also receives international payments; commission is never part of the score. Prices are shown only where we verified them on the official site.</p>
        {d.accepts.length ? (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {d.accepts.map((r) => (
              <li key={r.tool.slug} className="card flex flex-col">
                <div className="flex items-center gap-3">
                  <ToolLogo slug={r.tool.slug} name={r.tool.name} size={40} />
                  <div>
                    <h3 className="font-bold"><Link href={`/tools/${r.tool.slug}`} className="hover:underline">{r.tool.name}</Link></h3>
                    {r.score !== undefined && <p className="text-xs text-slate-500">Tool Match Score {r.score}/100</p>}
                  </div>
                </div>
                {r.jobs.length > 0 && <p className="mt-3 text-sm text-slate-600">{r.jobs.join(" · ")}</p>}
                {r.price && <p className="mt-2 text-sm text-slate-700"><span className="font-semibold">Price:</span> {r.price}</p>}
                <p className="mt-2 text-xs text-slate-500">Accepts companies in {c.en}{r.checkedAt ? ` · checked ${monthLabel(r.checkedAt)}` : ""} · <SourceLink r={r} /></p>
                <div className="mt-auto pt-4"><AffiliateButton tool={r.tool} source={`country-${c.enSlug}`} className="btn-primary !py-2 text-sm" /></div>
              </li>
            ))}
          </ul>
        ) : <p className="mt-4 text-slate-700">None of the providers we track confirmed that they accept companies registered in {c.en}.</p>}
      </section>

      {d.rejects.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Providers that don&apos;t accept companies in {c.en}</h2>
          <p className="mt-3 text-slate-700">These providers don&apos;t list {c.en} as a supported country for business sign-ups, so an application from a company registered there would be turned down. We leave them out of recommendations for {c.en}.</p>
          <ul className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
            {d.rejects.map((r) => (
              <li key={r.tool.slug} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                <span className="font-semibold">{r.tool.name}</span>
                <span className="text-slate-500">Not available{r.checkedAt ? ` · checked ${monthLabel(r.checkedAt)}` : ""}{r.source ? " · " : ""}<SourceLink r={r} /></span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {d.unverified.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Not confirmed for {c.en} yet</h2>
          <p className="mt-3 text-slate-700">We couldn&apos;t confirm these providers for companies registered in {c.en} on their official pages, so we don&apos;t count them as an option: {andList(names(d.unverified))}. Check the provider&apos;s own eligibility page before you apply.</p>
        </section>
      )}

      {d.formation.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Forming a US company from {c.en}</h2>
          <p className="mt-3 text-slate-700">Some founders form a US LLC to reach US customers, platforms and payment options. {andList(names(d.formation))} accept founders who live in {c.en}, based on their published restricted-country lists. Forming a company doesn&apos;t guarantee a bank or payment account: each provider still reviews the application.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {d.formation.map((r) => <li key={r.tool.slug}><Link href={`/tools/${r.tool.slug}`} className="font-semibold text-brand-700 hover:underline">{r.tool.name}</Link>{r.price ? ` · ${r.price}` : ""}</li>)}
          </ul>
          <Link href="/playbooks/start-a-us-llc-from-anywhere" className="mt-4 inline-block text-sm font-bold text-brand-600">See the US LLC stack step by step →</Link>
        </section>
      )}

      <section className="mt-12 max-w-3xl rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold">Get a ranking for your exact situation</h2>
        <p className="mt-2 text-slate-700">Tell the finder what you sell and where, and it scores every tool for a company registered in {c.en}, leaving out those that would turn you down.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/find?origin=${c.region}&needs=banking,payments`} className="btn-primary !py-2">Find my tools →</Link>
          <Link href="/playbooks/open-a-global-business-account" className="btn-secondary !py-2">Global business account stack</Link>
        </div>
      </section>

      <div className="mt-12 max-w-3xl"><FaqSection title="Frequently asked questions" faqs={faqs} /></div>

      <p className="mt-10 max-w-3xl text-xs text-slate-500">Other countries: {COUNTRY_PAGES.filter((x) => x.region !== c.region).map((x, i) => <span key={x.enSlug}>{i ? " · " : ""}<Link href={`/business-accounts/${x.enSlug}`} className="underline hover:text-ink">{cap(x.en)}</Link></span>)}</p>
    </div>
  );
}
