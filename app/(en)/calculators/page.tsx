import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { calculators } from "@/lib/calculators";

export const metadata: Metadata = seo("en", { title: "Free Business Calculators & Eligibility Checker", description: "Free calculators for Employer of Record, UK limited company and 3PL costs, plus a checker for which business accounts accept your company's country.", alternates: { canonical: "/calculators", languages: { en: "/calculators", de: "/de/rechner", "x-default": "/calculators" } } });

export default function CalculatorsPage() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Calculators", path: "/calculators" }]} pageType="CollectionPage" />
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Free business cost calculators</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {calculators.map((c) => (
          <Link key={c.slug} href={`/calculators/${c.slug}`} className="card">
            <h2 className="font-semibold">{c.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{c.intro}</p>
          </Link>
        ))}
        <Link href="/calculators/business-account-eligibility" className="card">
          <h2 className="font-semibold">Business account eligibility checker</h2>
          <p className="mt-2 text-sm text-slate-600">See which business accounts and payment tools accept companies registered in your country.</p>
        </Link>
      </div>
      <HubFaqs hub="calculators" locale="en" />
    </div>
    </>
  );
}
