import Link from "next/link";
import { categories } from "@/data/categories";
import { featuredTools, toolsInCategory } from "@/data/tools";
import { ToolCard } from "@/components/ToolCard";
import { site } from "@/lib/site";
import { SearchBox } from "@/components/match/SearchBox";
import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import type { Faq } from "@/data/seo";
import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Compass, Rocket, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { CategoryIcon } from "@/components/Icon";
import { playbooks } from "@/data/playbooks";

export const metadata: Metadata = {
  title: { absolute: `Business Tools Compared & Matched to You | ${site.name}` },
  description: "Find the best business tools for your company. Describe your goal and get scored matches for banking, hiring, accounting, logistics, CRM and more. Free.",
  alternates: { canonical: "/", languages: { en: "/", de: "/de", "x-default": "/" } },
};

const homeFaqs: Faq[] = [
  { q: "How does YourGrowthTools choose which tools to recommend?", a: "You describe your business in your own words. Each tool then gets a 100-point Tool Match Score for your core need (30), budget (15), country and market (15), features (10), company size (10), integrations (5), ease of setup (5), scalability (5) and support (5). Tools that can't serve your market or your company's country are flagged or excluded." },
  { q: "Do affiliate commissions affect the rankings?", a: "No. We may earn a commission when you sign up through our links, but commission is never an input to the Tool Match Score or the order of results. An automated test checks this on every release." },
  { q: "How do you check prices and features?", a: "We check prices, supported countries and integrations on each provider's official website and show the date we checked. When a price isn't published, we say so instead of guessing." },
  { q: "Is YourGrowthTools free?", a: "Yes. Searching, matching, comparing tools and using the calculators is free." },
];

const trust = [
  { icon: BadgeCheck, text: "Prices checked on official sites" },
  { icon: ShieldCheck, text: "Commission never affects rankings" },
  { icon: Sparkles, text: "Free, personalised matches" },
];

const journeys = [
  { icon: Compass, title: "Türkiye → UK exporter", text: "Banking, UK warehousing, B2B leads and a CRM to sell into Britain.", href: "/find?origin=TR&target=UK&type=import-export&needs=logistics,payments,leads,crm" },
  { icon: Rocket, title: "Launch a US LLC", text: "Form your company, open a US account and set up accounting.", href: "/find?origin=TR&target=US&type=ecommerce&needs=formation,banking,accounting" },
  { icon: UsersRound, title: "Hire your first remote team", text: "Employer of Record, payroll and contractor payments abroad.", href: "/find?origin=UK&target=GLOBAL&type=saas&needs=hiring,payments,accounting" },
];

export default function Home() {
  const p0 = categories.filter((c) => c.priority === "P0");
  return (
    <>
      <section className="hero-dark text-white">
        <div className="container-page py-16 text-center sm:py-24">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-lime-400">{site.name} · {site.tagline}</p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold sm:text-6xl">The right business tool for exactly what you&apos;re trying to do.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-200">Tell us what you&apos;re trying to get done. We&apos;ll name the one tool that does it, what to add next, and which ones would turn you down. Prices and country rules checked on official websites.</p>
          <div className="mx-auto mt-10 max-w-3xl"><SearchBox onDark /></div>
          <p className="mt-8 text-sm text-slate-300">Prefer to click? <Link href="/stack" className="font-semibold text-white underline decoration-lime-400 underline-offset-4">Build My Growth Stack</Link> in 4 steps · <Link href="/tools" className="font-semibold text-white underline decoration-lime-400 underline-offset-4">Explore All Tools</Link></p>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-200">
            {trust.map((t) => <li key={t.text} className="flex items-center gap-2"><t.icon aria-hidden className="h-4 w-4 text-lime-400" strokeWidth={2} />{t.text}</li>)}
          </ul>
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="text-2xl font-bold">Ready-made business tool stacks</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {journeys.map((j) => (
            <Link key={j.title} href={j.href} className="card group">
              <div className="flex items-center gap-3">
                <span className="icon-tile"><j.icon aria-hidden className="h-5 w-5" strokeWidth={1.75} /></span>
                <h3 className="font-bold leading-snug">{j.title}</h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">{j.text}</p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-600">See my stack <ArrowRight aria-hidden className="h-4 w-4 transition group-hover:translate-x-0.5" /></p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pb-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-bold">Start from your situation</h2>
          <Link href="/playbooks" className="text-sm font-bold text-brand-600">All playbooks →</Link>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {playbooks.map((p) => (
            <Link key={p.slug} href={`/playbooks/${p.slug}`} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
              <p className="font-semibold leading-snug">{p.h1}</p>
              <p className="mt-1 text-sm text-slate-500">{p.steps.length} steps, one pick each</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <h2 className="text-2xl font-bold">Business tools by category</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p0.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="card">
              <div className="flex items-center gap-3">
                <span className="icon-tile"><CategoryIcon slug={c.slug} /></span>
                <h3 className="font-bold leading-snug">{c.name}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">{c.description}</p>
              <p className="mt-3 text-xs text-slate-500">{toolsInCategory(c.slug).length} tools</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Featured business tools</h2>
          <Link href="/tools" className="text-sm font-semibold text-brand-700">All tools →</Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools().map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </section>

      <section className="container-page pb-16">
        <JsonLd data={[
          { "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, slogan: site.tagline },
          { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url,
            potentialAction: { "@type": "SearchAction", target: `${site.url}/find?q={search_term_string}`, "query-input": "required name=search_term_string" } },
          faqLd(homeFaqs),
        ]} />
        <FaqSection title="How we match business tools to you" faqs={homeFaqs} />
      </section>

      <section className="container-page">
        <div className="hero-dark rounded-3xl px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">Not sure where to start?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">Answer 4 quick questions and get a personalised list of tools for your business — free.</p>
          <Link href="/stack" className="btn-primary mt-8">Build My Growth Stack</Link>
        </div>
      </section>
    </>
  );
}
