import type { Metadata } from "next";
import { CountryLinks } from "@/components/seo/RelatedPages";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuestion } from "@/data/questions";
import { getQuestionDe, questionsDe } from "@/data/de/questions";
import { deGuideForEn } from "@/data/de/guides";
import { comparisons } from "@/data/comparisons";
import { getTool } from "@/data/tools";
import { alternativePages } from "@/lib/alternatives";
import { AffiliateButton } from "@/components/AffiliateButton";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { priceDe, taglineDe, oder } from "@/lib/compare-de";
import { hasDe } from "@/lib/tool-de";
import { monatLabel, REGION_DE } from "@/lib/de";

const ELIGIBILITY_QS = ["business-account-for-turkish-company", "business-account-for-uae-company", "can-a-uae-company-use-airwallex", "can-i-open-a-mercury-account-without-a-us-company", "is-wise-business-a-bank"];
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => questionsDe.map((q) => ({ slug: q.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const q = getQuestionDe((await params).slug);
  if (!q) return {};
  const path = `/de/fragen/${q.slug}`, en = `/questions/${q.en}`;
  return seo("de", { title: q.title, description: q.description, alternates: { canonical: path, languages: { en, de: path, "x-default": en } }, openGraph: { title: q.title, description: q.description, url: path, locale: "de_DE" } });
}

export default async function FragePage({ params }: Props) {
  const q = getQuestionDe((await params).slug);
  const base = q && getQuestion(q.en);
  if (!q || !base) notFound();
  const tools = base.tools.map((s) => getTool(s)!).filter(Boolean);
  const sources = [...new Set(tools.flatMap((t) => (profileOf(t).verification.sources ?? []).slice(0, 2)))].slice(0, 10);
  const cmps = (base.compare ?? []).map((s) => comparisons.find((c) => c.slug === s)).filter((c) => c !== undefined);
  const alts = alternativePages().filter((a) => base.alternatives?.includes(a.base.slug));
  const bests = (base.best ?? []).map(deGuideForEn).filter((g) => g !== undefined);
  const faqs = [{ q: q.question, a: q.answer }, ...q.faqs];

  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[breadcrumbLd([{ name: "Fragen", path: "/de/fragen" }, { name: q.question, path: `/de/fragen/${q.slug}` }]), faqLd(faqs)]} />
      <nav className="text-sm text-slate-500"><Link href="/de/fragen" className="hover:text-ink">Fragen</Link> / {q.title}</nav>
      <h1 className="mt-4 min-w-0 max-w-3xl hyphens-auto break-words text-3xl font-extrabold" lang="de">{q.question}</h1>
      <p className="mt-2 text-sm text-slate-500">Zuletzt geprüft im {monatLabel(base.reviewedAt)} · Auf Basis der offiziellen Websites der Anbieter · <Link href="/de/methodik" className="underline hover:text-ink">So prüfen wir Fakten</Link></p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-brand-100 bg-brand-50 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Kurze Antwort</p>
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
        <h2 className="text-2xl font-bold">Erwähnte Tools</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {tools.map((t) => {
            const p = profileOf(t);
            const price = priceDe(t);
            const not = p.verification.countries === "verified" ? p.notForCompaniesIn?.map((r) => REGION_DE[r]) ?? [] : [];
            return (
              <article key={t.slug} className="flex flex-col rounded-2xl border border-slate-200 p-5">
                <h3 className="text-lg font-bold">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{taglineDe(t)}</p>
                <p className="mt-3 text-sm text-slate-700"><strong>Preis:</strong> {price ?? "Siehe offizielle Website"}</p>
                {not.length > 0 && <p className="mt-1 text-sm text-slate-700"><strong>Nicht verfügbar für:</strong> Unternehmen mit Sitz in {oder(not)}</p>}
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
                  <AffiliateButton tool={t} source={`de-q-${base.slug}`} label="Zur Website" className="btn-secondary !py-2" />
                  {hasDe(t.slug) && <Link href={`/de/tools/${t.slug}`} className="text-sm font-semibold text-brand-700 underline">Ausführlicher Test →</Link>}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {ELIGIBILITY_QS.includes(base.slug) && (
        <p className="mt-12 rounded-2xl border border-lime-300 bg-lime-50 p-4 text-sm"><b>Kostenloses Tool:</b> <Link href="/de/rechner/geschaeftskonto-pruefen" className="font-semibold text-brand-700 underline">prüfen, welche Geschäftskonten Unternehmen aus Ihrem Land annehmen →</Link></p>
      )}

      <div className="mt-12 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Sie möchten eine persönliche Empfehlung?</p>
        <p className="mt-1 text-sm text-slate-600">Nennen Sie uns Land, Budget und Teamgröße, und wir bewerten die passenden Tools.</p>
        <Link href={`/de/finder?q=${encodeURIComponent(q.question)}`} className="btn-primary mt-3 inline-block !py-2">Passendes Tool finden →</Link>
      </div>

      {ELIGIBILITY_QS.includes(base.slug) && <CountryLinks locale="de" />}

      <FaqSection title="Verwandte Fragen" faqs={q.faqs} />

      {(bests.length > 0 || cmps.length > 0 || alts.length > 0) && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Weiterlesen</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {bests.map((g) => <Link key={g.slug} href={`/de/beste/${g.slug}`} className="chip border-slate-200 hover:border-brand-500">{g.h1} →</Link>)}
            {cmps.map((c) => <Link key={c.slug} href={`/de/vergleich/${c.slug}`} className="chip border-slate-200 hover:border-brand-500">{getTool(c.a)?.name} vs. {getTool(c.b)?.name} →</Link>)}
            {alts.map((a) => <Link key={a.base.slug} href={`/de/alternativen/${a.base.slug}`} className="chip border-slate-200 hover:border-brand-500">Alternativen zu {a.base.name} →</Link>)}
          </div>
        </section>
      )}

      {sources.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-bold">Quellen</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-500">{sources.map((s) => <li key={s}><a href={s} rel="nofollow noopener" target="_blank" className="break-all underline hover:text-ink">{s.replace(/^https?:\/\/(www\.)?/, "")}</a></li>)}</ul>
        </section>
      )}
    </div>
  );
}
