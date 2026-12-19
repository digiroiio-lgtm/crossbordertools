import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { guides } from "@/data/guides";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("en", {
  title: "Buyer's Guides: Best Business Tools Compared",
  description: "Independent buyer's guides for small businesses: cold email, e-commerce email marketing, AI website builders, business accounts, contractor payments and more.",
  alternates: { canonical: "/best", languages: { en: "/best", de: "/de/beste", "x-default": "/best" } },
});

export default function GuidesPage() {
  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={breadcrumbLd([{ name: "Best tools", path: "/best" }])} />
      <h1 className="text-3xl font-extrabold">Buyer&apos;s guides</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-700">
        Each guide compares the tools that fit one job, with prices and supported countries checked on official websites.
        The order comes from our Tool Match Score; affiliate commissions never change it.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {guides.map((g) => (
          <Link key={g.slug} href={`/best/${g.slug}`} className="rounded-2xl border border-slate-200 p-5 hover:border-brand-500">
            <h2 className="font-bold">{g.h1}</h2>
            <p className="mt-2 text-sm text-slate-600">{g.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
