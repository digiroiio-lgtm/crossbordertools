import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { ELIGIBILITY_COUNTRIES, countryLabel, eligibilityFor } from "@/lib/eligibility";
import { EligibilityChecker } from "@/components/EligibilityChecker";
import { COUNTRY_PAGES, cap } from "@/lib/country-pages";

const title = "Business Bank Account Eligibility Checker";
export const metadata: Metadata = seo("en", {
  title,
  description: "Free checker: which business accounts and payment tools accept companies registered in your country, from the UK, US and EU to India, Brazil or Nigeria.",
  alternates: { canonical: "/calculators/business-account-eligibility", languages: { en: "/calculators/business-account-eligibility", de: "/de/rechner/geschaeftskonto-pruefen", "x-default": "/calculators/business-account-eligibility" } },
});

export default function Page() {
  const data = Object.fromEntries(ELIGIBILITY_COUNTRIES.map((c) => [c, { label: countryLabel(c), rows: eligibilityFor(c) }]));
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Calculators", path: "/calculators" }, { name: "Business account eligibility checker", path: "/calculators/business-account-eligibility" }]} />
    <div className="container-page py-12">
      <nav className="text-sm text-slate-500"><Link href="/calculators" className="hover:text-ink">Calculators</Link> / Account eligibility</nav>
      <h1 className="mt-4 text-3xl font-extrabold">{title}</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Pick the country where your company is registered. We show which business accounts and payment tools accept it, based on each provider&apos;s published rules. Where we couldn&apos;t confirm a country, we say so.</p>
      <div className="mt-10"><EligibilityChecker data={data} /></div>
      <p className="mt-8 max-w-3xl text-sm text-slate-600">Country guides with sources: {COUNTRY_PAGES.map((c, i) => <span key={c.enSlug}>{i ? " · " : ""}<Link href={`/business-accounts/${c.enSlug}`} className="font-semibold text-brand-700 hover:underline">{cap(c.en)}</Link></span>)}</p>
      <p className="mt-10 max-w-2xl text-xs text-slate-500">Providers also check where founders live, your business type and other details during sign-up, so final approval is always theirs. <Link href="/methodology" className="underline">How we verify data</Link>.</p>
    </div>
    </>
  );
}
