import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { playbooks, getPlaybook } from "@/data/playbooks";
import { rankPlaybook } from "@/lib/playbooks";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { monthLabel } from "@/lib/guides";
import { AffiliateButton } from "@/components/AffiliateButton";
import { Helpful } from "@/components/Helpful";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => playbooks.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pb = getPlaybook((await params).slug);
  if (!pb) return {};
  const de = PLAYBOOKS_DE[pb.slug];
  return { title: pb.title, description: pb.description, alternates: { canonical: `/playbooks/${pb.slug}`, ...(de ? { languages: { en: `/playbooks/${pb.slug}`, de: `/de/plaene/${de.slug}`, "x-default": `/playbooks/${pb.slug}` } } : {}) }, openGraph: { title: pb.title, description: pb.description, url: `/playbooks/${pb.slug}` } };
}

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);

export default async function PlaybookPage({ params }: Props) {
  const pb = getPlaybook((await params).slug);
  if (!pb) notFound();
  const steps = rankPlaybook(pb);
  const src = `playbook-${pb.slug}`;
  const priced = steps.filter((s) => s.ranked[0]);

  return (
    <div className="container-page py-12">
      <JsonLd data={[
        breadcrumbLd([{ name: "Playbooks", path: "/playbooks" }, { name: pb.h1, path: `/playbooks/${pb.slug}` }]),
        {
          "@context": "https://schema.org", "@type": "ItemList", name: pb.h1,
          itemListElement: steps.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.step.title, ...(s.ranked[0] ? { url: `${site.url}/tools/${s.ranked[0].tool.slug}` } : {}) })),
        },
        faqLd(pb.faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/playbooks" className="hover:text-ink">Playbooks</Link></nav>
      <h1 className="mt-4 max-w-3xl text-3xl font-extrabold">{pb.h1}</h1>
      <p className="mt-3 max-w-3xl text-sm font-medium text-brand-700">For: {pb.who}</p>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{pb.intro}</p>
      <p className="mt-2 text-sm text-slate-500">
        {(pb.teamSize || pb.budgetUsd) && <>Picked for {pb.teamSize ? (pb.teamSize === 1 ? "a one-person business" : `a team of about ${pb.teamSize}`) : "a small business"}{pb.budgetUsd ? ` on a budget of up to $${pb.budgetUsd} a month per tool` : ""} · </>}
        Last reviewed {monthLabel(pb.reviewedAt)} · Picks ranked by our Tool Match Score, never by commission ·{" "}
        <Link href="/methodology" className="underline hover:text-ink">How we rank</Link>
      </p>

      <section className="mt-8 rounded-2xl bg-ink p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-wide text-lime-300">Your plan at a glance</p>
        <ol className="mt-4 space-y-3">
          {steps.map((s, i) => (
            <li key={s.step.title} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold">{i + 1}</span>
              <span>
                <a href={`#step-${i + 1}`} className="font-semibold hover:underline">{s.step.title}</a>
                {s.step.optional && <span className="ml-2 text-xs text-white/60">optional</span>}
                <span className="block text-sm text-white/70">{s.ranked[0] ? <>Our pick: <span className="font-semibold text-white">{s.ranked[0].tool.name}</span></> : "No tool needed"}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-10 space-y-8">
        {steps.map((s, i) => {
          const [pick, ...rest] = s.ranked;
          return (
            <section key={s.step.title} id={`step-${i + 1}`} className="scroll-mt-24 rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold">Step {i + 1}: {s.step.title}{s.step.optional && <span className="ml-2 align-middle text-xs font-semibold uppercase text-slate-400">optional</span>}</h2>
              <p className="mt-2 text-slate-700">{s.step.why}</p>
              {pick && (
                <div className="mt-4 rounded-2xl bg-brand-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Our pick</p>
                  <p className="mt-1 text-lg font-bold">{pick.tool.name} <span className="text-sm font-normal text-slate-500">· score {pick.score.total}/100</span></p>
                  <p className="mt-1 text-slate-700">{pick.benefits[0] ?? pick.tool.tagline}</p>
                  <p className="mt-2 text-sm text-slate-600"><span className="font-semibold text-ink">Price: </span>{pick.pricingVerified ? pick.pricingModel : "See the official site"}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <AffiliateButton tool={pick.tool} source={src} label={pick.ctaLabel} className="btn-primary !py-2" />
                    <Link href={`/tools/${pick.tool.slug}`} className="text-sm font-semibold text-brand-700 underline">Is {pick.tool.name} right for you?</Link>
                  </div>
                </div>
              )}
              {rest.length > 0 && (
                <p className="mt-4 text-sm text-slate-600">
                  <span className="font-semibold text-ink">Also good: </span>
                  {rest.map((m, j) => <span key={m.tool.slug}>{j > 0 && ", "}<Link href={`/tools/${m.tool.slug}`} className="underline hover:text-ink">{m.tool.name}</Link> ({m.score.total})</span>)}
                </p>
              )}
              {s.turnedDown.length > 0 && s.whereRegistered && (
                <p className="mt-2 text-sm text-amber-800">
                  <span className="font-semibold">Skip: </span>{list(s.turnedDown.map((t) => t.name))} {s.turnedDown.length > 1 ? "don't" : "doesn't"} accept companies registered in {s.whereRegistered}.
                </p>
              )}
            </section>
          );
        })}
      </div>

      {priced.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">What it costs to start</h2>
          <p className="mt-2 max-w-3xl text-slate-600">Starting prices for our picks, checked on each official website. We don&apos;t add them up, because tools bill in different currencies and units (per month, per user, per transaction).</p>
          <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
            {priced.map((s) => (
              <div key={s.step.title} className="grid gap-1 p-4 text-sm sm:grid-cols-[1fr_1fr_2fr]">
                <span className="text-slate-500">{s.step.title}</span>
                <span className="font-semibold">{s.ranked[0].tool.name}</span>
                <span className="text-slate-700">{s.ranked[0].pricingVerified ? s.ranked[0].pricingModel : "See the official site"}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Your situation is a bit different?</p>
        <p className="mt-1 text-sm text-slate-600">Tell us your country, budget and team size and we&apos;ll re-rank every step for you.</p>
        <Link href={`/find?q=${encodeURIComponent(pb.query)}`} className="btn-primary mt-3 inline-block !py-2">Build my own plan →</Link>
      </div>

      <div className="mt-6"><Helpful place={`playbook:${pb.slug}`} /></div>

      <FaqSection title="Frequently asked questions" faqs={pb.faqs} />

      <section className="mt-12">
        <h2 className="text-2xl font-bold">More playbooks</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {playbooks.filter((p) => p.slug !== pb.slug).map((p) => <Link key={p.slug} href={`/playbooks/${p.slug}`} className="chip border-slate-200 hover:border-brand-500">{p.h1} →</Link>)}
        </div>
      </section>
    </div>
  );
}
