import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { alternativePages } from "@/lib/alternatives";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("en", {
  title: "Software Alternatives: Compare Popular Tools",
  description: "Alternatives to Shopify, HubSpot, QuickBooks, Xero, Deel, Wise and more, ranked by Tool Match Score with verified prices and country limits.",
  alternates: { canonical: "/alternatives", languages: { en: "/alternatives", de: "/de/alternativen", "x-default": "/alternatives" } },
});

export default function AlternativesIndex() {
  const pages = alternativePages();
  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={breadcrumbLd([{ name: "Alternatives", path: "/alternatives" }])} />
      <h1 className="text-3xl font-extrabold">Software alternatives</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-700">Switching tools, or checking you picked the right one? Each page ranks the tools that do the same job, shows when each is a better fit, and lists verified prices and country limits.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((a) => (
          <Link key={a.base.slug} href={`/alternatives/${a.base.slug}`} className="rounded-2xl border border-slate-200 p-5 hover:border-brand-500">
            <h2 className="font-bold">{a.base.name} alternatives</h2>
            <p className="mt-2 text-sm text-slate-600">{a.alts.slice(0, 3).map((m) => m.tool.name).join(", ")} and {a.alts.length > 3 ? `${a.alts.length - 3} more` : "others"}</p>
          </Link>
        ))}
      </div>
      <HubFaqs hub="alternatives" locale="en" />
    </div>
  );
}
