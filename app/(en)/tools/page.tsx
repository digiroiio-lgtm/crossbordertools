import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { categories } from "@/data/categories";
import { tools, toolsInCategory } from "@/data/tools";
import { ToolCard } from "@/components/ToolCard";

export const metadata: Metadata = seo("en", {
  title: `Business Software Directory: Compare ${tools.length} Tools`,
  description: "Compare business software for company formation, banking, payments, hiring, accounting, logistics, sales and marketing — with prices checked on official sites.",
  alternates: { canonical: "/tools", languages: { en: "/tools", de: "/de/tools", "x-default": "/tools" } },
});

export default function ToolsPage() {
  const withTools = categories.filter((c) => toolsInCategory(c.slug).length);
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Tools", path: "/tools" }]} pageType="CollectionPage" />
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">Business software directory</h1>
      <p className="mt-3 max-w-2xl text-slate-600">{tools.length} tools to launch, run and grow a business at home and across borders, grouped by what they do.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {withTools.map((c) => (
          <a key={c.slug} href={`#${c.slug}`} className="rounded-full border border-slate-200 px-3 py-1 text-sm hover:border-brand-500">{c.name}</a>
        ))}
      </div>
      {withTools.map((c) => (
        <section key={c.slug} id={c.slug} className="mt-12 scroll-mt-20">
          <div className="flex items-end justify-between">
            <h2 className="text-xl font-bold">{c.name}</h2>
            <Link href={`/categories/${c.slug}`} className="text-sm font-semibold text-brand-700">Compare →</Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toolsInCategory(c.slug).map((t) => <ToolCard key={t.slug} tool={t} showCategory={false} />)}
          </div>
        </section>
      ))}
    </div>
    </>
  );
}
