import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { Award, Calculator, Columns2, FolderOpen, HelpCircle, Repeat, Scale } from "lucide-react";
import { guides } from "@/data/guides";
import { comparisons } from "@/data/comparisons";
import { questions } from "@/data/questions";
import { categories } from "@/data/categories";
import { getTool } from "@/data/tools";
import { alternativePages } from "@/lib/alternatives";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("en", {
  title: "Resources: Guides, Comparisons and Answers",
  description: "All our buyer's guides, head-to-head comparisons, alternatives, answers and calculators in one place, ranked by Tool Match Score.",
  alternates: { canonical: "/resources", languages: { en: "/resources", de: "/de/ressourcen", "x-default": "/resources" } },
});

export default function Resources() {
  const alts = alternativePages();
  const sections = [
    { icon: Award, href: "/best", title: "Best tools", count: guides.length, text: "Buyer's guides for popular searches, ranked by Tool Match Score with award picks.", items: guides.slice(0, 5).map((g) => ({ href: `/best/${g.slug}`, label: g.h1 })) },
    { icon: Columns2, href: "/compare", title: "Comparisons", count: comparisons.length, text: "Two tools side by side: price, countries, features and who each one suits.", items: comparisons.slice(0, 5).map((c) => ({ href: `/compare/${c.slug}`, label: `${getTool(c.a)?.name} vs ${getTool(c.b)?.name}` })) },
    { icon: Repeat, href: "/alternatives", title: "Alternatives", count: alts.length, text: "Switching tools? See what else does the same job, and when each is a better fit.", items: alts.slice(0, 5).map((a) => ({ href: `/alternatives/${a.base.slug}`, label: `${a.base.name} alternatives` })) },
    { icon: HelpCircle, href: "/questions", title: "Questions", count: questions.length, text: "Short, sourced answers to common questions about forming, banking, hiring and selling.", items: questions.slice(0, 5).map((q) => ({ href: `/questions/${q.slug}`, label: q.question })) },
    { icon: FolderOpen, href: "/tools", title: "Categories", count: categories.length, text: "Browse every tool by what it does.", items: categories.slice(0, 5).map((c) => ({ href: `/categories/${c.slug}`, label: c.name })) },
    { icon: Calculator, href: "/calculators", title: "Calculators", text: "Work out costs before you commit.", items: [] },
    { icon: Scale, href: "/methodology", title: "How we rank", text: "The Tool Match Score criteria, how we check facts and how we make money.", items: [] },
  ];
  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={breadcrumbLd([{ name: "Resources", path: "/resources" }])} />
      <h1 className="text-3xl font-extrabold">Resources</h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-700">Everything we publish to help you choose business tools, in one place. Facts come from each provider&apos;s official site, and rankings never depend on commission.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {sections.map((s) => (
          <section key={s.href} className="card !p-6">
            <span className="icon-tile"><s.icon aria-hidden className="h-5 w-5" strokeWidth={1.75} /></span>
            <h2 className="mt-4 text-xl font-bold"><Link href={s.href} className="hover:text-brand-700">{s.title}{s.count ? <span className="ml-2 text-sm font-normal text-slate-400">{s.count}</span> : null}</Link></h2>
            <p className="mt-2 text-sm text-slate-600">{s.text}</p>
            {s.items.length > 0 && <ul className="mt-3 space-y-1 text-sm">{s.items.map((i) => <li key={i.href}><Link href={i.href} className="text-brand-700 hover:underline">{i.label}</Link></li>)}</ul>}
            <Link href={s.href} className="mt-3 inline-block text-sm font-semibold text-ink underline">See all →</Link>
          </section>
        ))}
      </div>
      <HubFaqs hub="resources" locale="en" />
    </div>
  );
}
