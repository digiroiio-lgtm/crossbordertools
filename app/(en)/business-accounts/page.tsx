import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { COUNTRY_PAGES, cap, countryData } from "@/lib/country-pages";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

const title = "Business Accounts by Country: Who Accepts You";
export const metadata: Metadata = seo("en", {
  title,
  description: "Which business accounts and payment providers accept companies registered in your country. Checked country by country on official provider pages.",
  alternates: { canonical: "/business-accounts", languages: { en: "/business-accounts", de: "/de/geschaeftskonten", "x-default": "/business-accounts" } },
});

export default function BusinessAccountsIndex() {
  const rows = COUNTRY_PAGES.map((c) => ({ c, d: countryData(c) }));
  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={breadcrumbLd([{ name: "Business accounts by country", path: "/business-accounts" }])} />
      <h1 className="text-3xl font-extrabold">Business accounts by country</h1>
      <p className="mt-3 max-w-3xl text-slate-700">Most business account and payment providers only accept companies registered in certain countries. Pick the country where your company is registered to see which providers accept it, which don&apos;t, and which we couldn&apos;t confirm. Every answer comes from the provider&apos;s official eligibility page, with the date we checked it.</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ c, d }) => (
          <li key={c.enSlug}>
            <Link href={`/business-accounts/${c.enSlug}`} className="card block hover:border-brand-500">
              <p className="font-bold">{c.flag} {cap(c.en)}</p>
              <p className="mt-1 text-sm text-slate-600">{d.accepts.length} of {d.total} providers accept · {d.rejects.length} don&apos;t</p>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-12 max-w-3xl">
        <h2 className="text-xl font-bold">Other countries</h2>
        <p className="mt-2 text-slate-700">For companies in <Link href="/questions/business-account-for-turkish-company" className="font-semibold text-brand-700 underline">Türkiye</Link> and the <Link href="/questions/business-account-for-uae-company" className="font-semibold text-brand-700 underline">UAE</Link> we answer this in detail. For the UK, the US and Germany, use the <Link href="/calculators/business-account-eligibility" className="font-semibold text-brand-700 underline">account eligibility checker</Link>.</p>
      </section>
      <HubFaqs hub="accounts" locale="en" />
    </div>
  );
}
