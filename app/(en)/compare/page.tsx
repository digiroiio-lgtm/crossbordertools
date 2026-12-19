import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { comparisons } from "@/data/comparisons";
import { getTool } from "@/data/tools";

export const metadata: Metadata = seo("en", {
  title: "Business Software Comparisons: Head-to-Head",
  description: "Side-by-side comparisons of business tools — Xero vs QuickBooks, Airwallex vs Wise and more — with prices and country rules checked on official sites.",
  alternates: { canonical: "/compare", languages: { en: "/compare", de: "/de/vergleich", "x-default": "/compare" } },
});

export default function CompareIndex() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Compare", path: "/compare" }]} pageType="CollectionPage" />
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Business software comparisons</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Head-to-head comparisons built only from facts we checked on each provider&apos;s official website.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {comparisons.map((c) => {
          const a = getTool(c.a)!, b = getTool(c.b)!;
          return (
            <Link key={c.slug} href={`/compare/${c.slug}`} className="card">
              <h2 className="font-semibold">{a.name} vs {b.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{a.tagline} vs {b.tagline.charAt(0).toLowerCase() + b.tagline.slice(1)}</p>
            </Link>
          );
        })}
      </div>
    </div>
    </>
  );
}
