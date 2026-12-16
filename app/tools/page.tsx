import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/data/categories";
import { toolsInCategory } from "@/data/tools";
import { ToolCard } from "@/components/ToolCard";

export const metadata: Metadata = { title: "All business tools", description: "Compare tools for company formation, banking, payments, hiring, accounting, logistics, sales and marketing." };

export default function ToolsPage() {
  const withTools = categories.filter((c) => toolsInCategory(c.slug).length);
  return (
    <div className="container-page py-12">
      <h1 className="text-3xl font-extrabold">All tools</h1>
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
  );
}
