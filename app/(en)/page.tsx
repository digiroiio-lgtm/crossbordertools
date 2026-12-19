import Link from "next/link";
import { categories } from "@/data/categories";
import { featuredTools, toolsInCategory } from "@/data/tools";
import { ToolCard } from "@/components/ToolCard";
import { site } from "@/lib/site";
import { HomeHero } from "@/components/HomeHero";
import { StepShowcase } from "@/components/StepShowcase";
import { howItWorks } from "@/lib/how-it-works";
import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import type { Faq } from "@/data/seo";
import type { Metadata } from "next";
import { ArrowRight, Compass, Rocket, UsersRound } from "lucide-react";
import { CategoryIcon } from "@/components/Icon";
import { playbooks } from "@/data/playbooks";
import { tools } from "@/data/tools";
import { comparisons } from "@/data/comparisons";
import { guides } from "@/data/guides";
import { profileOf } from "@/lib/match/score";
import { siteLastUpdated } from "@/lib/freshness";

export const metadata: Metadata = {
  title: { absolute: `Business Tools Compared & Matched to You | ${site.name}` },
  description: "Find the best business tools for your company. Describe your goal and get scored matches for banking, hiring, accounting, logistics, CRM and more. Free.",
  alternates: { canonical: "/", languages: { en: "/", de: "/de", "x-default": "/" } },
};

const homeFaqs: Faq[] = [
  { q: "How does YourGrowthTools choose which tools to recommend?", a: "You describe your business in your own words. Each tool then gets a 100-point Tool Match Score for your core need (30), budget (15), country and market (15), features (10), company size (10), integrations (5), ease of setup (5), scalability (5) and support (5). Tools that can't serve your market or your company's country are flagged or excluded." },
  { q: "Do affiliate commissions affect the rankings?", a: "No. We may earn a commission when you sign up through some of our links, but commission is never an input to the Tool Match Score or to the order of results. The scoring code doesn't read commission data at all, and an automated test checks this on every release. If a tool pays us nothing, it can still rank first, and often does." },
  { q: "How do you check prices and features?", a: "We check prices, supported countries and integrations on each provider's official website and show the date we checked next to the price. When a price isn't published, or we haven't verified it yet, we say so instead of guessing. Country rules matter most: if a provider doesn't accept companies registered in your country, we flag it or leave it out." },
  { q: "Is YourGrowthTools free?", a: "Yes. Searching, matching, comparing tools, reading the guides and using the calculators are all free, and you don't need an account. We're paid by some software providers when a visitor signs up through our link, which is how the site stays free. That payment never changes the score a tool gets or where it appears." },
];


const journeys = [
  { icon: Compass, title: "Türkiye → UK exporter", text: "Banking, UK warehousing, B2B leads and a CRM to sell into Britain.", href: "/find?origin=TR&target=UK&type=import-export&needs=logistics,payments,leads,crm" },
  { icon: Rocket, title: "Launch a US LLC", text: "Form your company, open a US account and set up accounting.", href: "/find?origin=TR&target=US&type=ecommerce&needs=formation,banking,accounting" },
  { icon: UsersRound, title: "Hire your first remote team", text: "Employer of Record, payroll and contractor payments abroad.", href: "/find?origin=UK&target=GLOBAL&type=saas&needs=hiring,payments,accounting" },
];

export default function Home() {
  const p0 = categories.filter((c) => c.priority === "P0");
  const updated = siteLastUpdated();
  const verified = tools.filter((t) => profileOf(t).verification.pricing === "verified").length;
  return (
    <>
      <HomeHero updated={updated} />

      <div className="mx-auto mt-10 w-full max-w-6xl px-3 sm:mt-14 sm:px-5">
        <StepShowcase id="how-it-works" locale="en" heading="How it works" intro="You describe your situation, answer up to three questions, and every tool gets a 100-point Tool Match Score for your need, budget, country and team size. Commission is never part of the score. Then you compare the top matches side by side and go to the official site." items={howItWorks("en")} />
      </div>

      <section className="container-page py-16">
        <h2 className="text-2xl font-bold">Ready-made business tool stacks</h2>
        <p className="mt-3 max-w-3xl text-slate-700">A tool stack is the set of tools one business needs to get a job done, such as forming a company, opening an account and keeping the books. Pick the stack closest to your situation and we pre-fill the finder with your countries and needs, so you get a scored shortlist for each step in one go.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {journeys.map((j) => (
            <Link key={j.title} href={j.href} className="card group">
              <div className="flex items-center gap-3">
                <span className="icon-tile"><j.icon aria-hidden className="h-5 w-5" strokeWidth={1.75} /></span>
                <p className="font-bold leading-snug">{j.title}</p>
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
        <p className="mt-3 max-w-3xl text-slate-700">Our {playbooks.length} playbooks are step-by-step plans for common cross-border situations, such as running a UK Ltd from abroad or selling to the US from Türkiye. Each step explains why it matters and names one recommended tool, ranked by Tool Match Score, with its verified starting price and the date we checked it.</p>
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
        <p className="mt-3 max-w-3xl text-slate-700">We compare {tools.length} business tools across {categories.length} categories, from company formation and business banking to hiring, accounting, logistics and CRM. Each category page ranks its tools, shows verified prices and lists which countries each provider accepts, so you can rule out tools that won&apos;t work for your company before you sign up.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p0.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="card">
              <div className="flex items-center gap-3">
                <span className="icon-tile"><CategoryIcon slug={c.slug} /></span>
                <p className="font-bold leading-snug">{c.name}</p>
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
        <p className="mt-3 max-w-3xl text-slate-700">These are widely used tools in each core category, picked for how many cross-border businesses they fit, not for what they pay us. Prices for {verified} of our {tools.length} tools are checked on the official websites. We also publish {comparisons.length} head-to-head comparisons and {guides.length} buying guides if you want to see how they stack up.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools().map((t) => <ToolCard key={t.slug} tool={t} plainTitle />)}
        </div>
      </section>

      <section className="container-page pb-16">
        <JsonLd data={[
          { "@context": "https://schema.org", "@type": "Organization", name: site.name, legalName: site.legal.entity, url: site.url, logo: `${site.url}/icon-512.png`, slogan: site.tagline, email: site.legal.email },
          { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url,
            potentialAction: { "@type": "SearchAction", target: `${site.url}/find?q={search_term_string}`, "query-input": "required name=search_term_string" } },
          faqLd(homeFaqs),
          { "@context": "https://schema.org", "@type": "WebPage", name: "Business Tools Compared & Matched to You", url: site.url, inLanguage: "en", datePublished: "2026-12-16", dateModified: updated, isPartOf: { "@type": "WebSite", name: site.name, url: site.url }, publisher: { "@type": "Organization", name: site.name, url: site.url } },
        ]} />
        <FaqSection title="How we match business tools to you" faqs={homeFaqs} intro="We match tools to you with a 100-point Tool Match Score built from your own description: your core need, budget, country, features and team size. Prices and country rules are checked on each provider's official website, and affiliate commission is never an input to the score or the order of results." />
      </section>

      <section className="container-page">
        <div className="hero-dark rounded-3xl px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold">Not sure where to start?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">Start with the stack builder. Answer 4 quick questions about your company, where it&apos;s registered, where you sell and what you need, and you get a personalised list of tools for each job, scored for your situation. It&apos;s free and needs no sign-up, and commission never changes the order.</p>
          <Link href="/stack" className="btn-primary mt-8">Build My Growth Stack</Link>
        </div>
      </section>
    </>
  );
}
