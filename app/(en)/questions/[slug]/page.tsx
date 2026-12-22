import type { Metadata } from "next";
import { CountryLinks } from "@/components/seo/RelatedPages";
import { seo } from "@/lib/seo/meta";
import { NextStep } from "@/components/NextStep";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuestion, questions } from "@/data/questions";
import { questionDeByEn } from "@/data/de/questions";
import { getGuide } from "@/data/guides";
import { comparisons } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { alternativePages } from "@/lib/alternatives";
import { monthLabel } from "@/lib/guides";
import { AffiliateButton } from "@/components/AffiliateButton";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { REGION_LABELS } from "@/lib/match/vocab";
import { verifiedPrice } from "@/lib/tool-seo";

const ELIGIBILITY_QS = ["business-account-for-turkish-company", "business-account-for-uae-company", "can-a-uae-company-use-airwallex", "can-i-open-a-mercury-account-without-a-us-company", "is-wise-business-a-bank"];
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => questions.map((q) => ({ slug: q.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const q = getQuestion((await params).slug);
  if (!q) return {};
  const de = questionDeByEn(q.slug);
  const path = `/questions/${q.slug}`;
  return seo("en", { title: q.title, description: q.description, alternates: { canonical: path, ...(de ? { languages: { en: path, de: `/de/fragen/${de.slug}`, "x-default": path } } : {}) }, openGraph: { title: q.title, description: q.description, url: `/questions/${q.slug}` } });
}

const orList = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} or ${xs.at(-1)}`);

export default async function QuestionPage({ params }: Props) {
  const q = getQuestion((await params).slug);
  if (!q) notFound();
  const tools = q.tools.map((s) => getTool(s)!).filter(Boolean);
  const sources = [...new Set(tools.flatMap((t) => (profileOf(t).verification.sources ?? []).slice(0, 2)))].slice(0, 10);
  const cmps = (q.compare ?? []).map((s) => comparisons.find((c) => c.slug === s)).filter((c) => c !== undefined);
  const alts = alternativePages().filter((a) => q.alternatives?.includes(a.base.slug));
  const bests = (q.best ?? []).map(getGuide).filter((g) => g !== undefined);
  const faqs = [{ q: q.question, a: q.answer }, ...q.faqs];

  return (
    <div className="container-page py-12">
      <JsonLd locale="en" data={[breadcrumbLd([{ name: "Questions", path: "/questions" }, { name: q.question, path: `/questions/${q.slug}` }]), faqLd(faqs)]} />
      <nav className="text-sm text-slate-500"><Link href="/questions" className="hover:text-ink">Questions</Link> / {q.title}</nav>
      <h1 className="mt-4 max-w-3xl text-3xl font-extrabold">{q.question}</h1>
      <p className="mt-2 text-sm text-slate-500">Last reviewed {monthLabel(q.reviewedAt)} · Based on the providers&apos; official sites · <Link href="/methodology" className="underline hover:text-ink">How we check facts</Link></p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-brand-100 bg-brand-50 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Short answer</p>
        <p className="mt-2 text-lg leading-relaxed text-slate-800">{q.answer}</p>
      </div>

      <div className="mt-10 max-w-3xl space-y-8">
        {q.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-2xl font-bold">{s.h}</h2>
            <p className="mt-3 leading-relaxed text-slate-700">{s.p}</p>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Tools mentioned</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {tools.map((t) => {
            const p = profileOf(t);
            const price = verifiedPrice(t);
            const not = p.verification.countries === "verified" ? p.notForCompaniesIn?.map((r) => REGION_LABELS[r]) ?? [] : [];
            return (
              <article key={t.slug} className="flex flex-col rounded-2xl border border-slate-200 p-5">
                <h3 className="text-lg font-bold">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{t.tagline}</p>
                <p className="mt-3 text-sm text-slate-700"><strong>Price:</strong> {price ? price.text : "See the official site"}</p>
                {not.length > 0 && <p className="mt-1 text-sm text-slate-700"><strong>Not available for:</strong> companies registered in {orList(not)}</p>}
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                  <AffiliateButton tool={t} source={`q-${q.slug}`} label="Visit site" className="btn-secondary !py-2" />
                  <Link href={`/tools/${t.slug}`} className="text-sm font-semibold text-brand-700 underline">Full review →</Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {ELIGIBILITY_QS.includes(q.slug) && (
        <p className="mt-12 rounded-2xl border border-lime-300 bg-lime-50 p-4 text-sm"><b>Free tool:</b> <Link href="/calculators/business-account-eligibility" className="font-semibold text-brand-700 underline">check which business accounts accept your company&apos;s country →</Link></p>
      )}

      <div className="mt-12 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Want a personal recommendation?</p>
        <p className="mt-1 text-sm text-slate-600">Tell us your country, budget and team size and we&apos;ll rank the tools that fit.</p>
        <Link href={`/find?q=${encodeURIComponent(q.query)}`} className="btn-primary mt-3 inline-block !py-2">Match me with the right tool →</Link>
      </div>

      {ELIGIBILITY_QS.includes(q.slug) && <CountryLinks />}

      <FaqSection title="Related questions" faqs={q.faqs} />
      <NextStep tools={q.tools} query={q.query} current={`/questions/${q.slug}`} />

      {(bests.length > 0 || cmps.length > 0 || alts.length > 0) && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Keep reading</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {bests.map((g) => <Link key={g.slug} href={`/best/${g.slug}`} className="chip border-slate-200 hover:border-brand-500">{g.h1} →</Link>)}
            {cmps.map((c) => <Link key={c.slug} href={`/compare/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{getTool(c.a)?.name} vs {getTool(c.b)?.name} →</Link>)}
            {alts.map((a) => <Link key={a.base.slug} href={`/alternatives/${a.base.slug}`} className="chip border-slate-200 hover:border-brand-500">{a.base.name} alternatives →</Link>)}
          </div>
        </section>
      )}

      {sources.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-bold">Sources</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-500">{sources.map((s) => <li key={s}><a href={s} rel="nofollow noopener" target="_blank" className="break-all underline hover:text-ink">{s.replace(/^https?:\/\/(www\.)?/, "")}</a></li>)}</ul>
        </section>
      )}
    </div>
  );
}
