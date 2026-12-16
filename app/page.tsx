import Link from "next/link";
import { categories } from "@/data/categories";
import { featuredTools, toolsInCategory } from "@/data/tools";
import { ToolCard } from "@/components/ToolCard";
import { site } from "@/lib/site";
import { SearchBox } from "@/components/match/SearchBox";

const journeys = [
  { title: "Türkiye → UK exporter", text: "Banking, UK warehousing, B2B leads and a CRM to sell into Britain.", href: "/find?origin=TR&target=UK&type=import-export&needs=logistics,payments,leads,crm" },
  { title: "Launch a US LLC", text: "Form your company, open a US account and set up accounting.", href: "/find?origin=TR&target=US&type=ecommerce&needs=formation,banking,accounting" },
  { title: "Hire your first remote team", text: "Employer of Record, payroll and payments in 150+ countries.", href: "/find?origin=UK&target=GLOBAL&type=saas&needs=hiring,payments,accounting" },
];

export default function Home() {
  const p0 = categories.filter((c) => c.priority === "P0");
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-page py-16 text-center sm:py-24">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-700">{site.name} · {site.tagline}</p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">Find the right tools for your business.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">Describe your challenge. Get personalised recommendations in seconds.</p>
          <div className="mx-auto mt-10 max-w-3xl"><SearchBox /></div>
          <p className="mt-8 text-sm text-slate-500">Prefer to click? <Link href="/stack" className="font-semibold text-brand-700 underline">Build My Growth Stack</Link> in 4 steps · <Link href="/tools" className="font-semibold text-brand-700 underline">Explore All Tools</Link></p>
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="text-2xl font-bold">Start with a ready-made growth journey</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {journeys.map((j) => (
            <Link key={j.title} href={j.href} className="card">
              <h3 className="font-semibold">{j.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{j.text}</p>
              <p className="mt-4 text-sm font-semibold text-brand-700">See my stack →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-8">
        <h2 className="text-2xl font-bold">Browse by what you need</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p0.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="card">
              <h3 className="font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{c.description}</p>
              <p className="mt-3 text-xs text-slate-500">{toolsInCategory(c.slug).length} tools</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Featured tools</h2>
          <Link href="/tools" className="text-sm font-semibold text-brand-700">All tools →</Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools().map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </section>

      <section className="container-page">
        <div className="rounded-3xl bg-ink px-8 py-12 text-center text-white">
          <h2 className="text-3xl font-bold">Not sure where to start?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">Answer 4 quick questions and get a personalised list of tools for your business — free.</p>
          <Link href="/stack" className="btn-primary mt-8">Build My Growth Stack</Link>
        </div>
      </section>
    </>
  );
}
