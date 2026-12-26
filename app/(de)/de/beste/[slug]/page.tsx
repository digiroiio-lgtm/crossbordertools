import { localizedToolUrl } from "@/lib/seo/schema";
import { GuidePriceTable } from "@/components/GuidePriceTable";
import { toolHref } from "@/lib/de";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guidesDe, getGuideDe } from "@/data/de/guides";
import { toolsDe } from "@/data/de/tools";
import { getGuide } from "@/data/guides";
import { listYear, rankGuide } from "@/lib/guides";
import { AffiliateButton } from "@/components/AffiliateButton";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { monatLabel, REGION_DE, yearTitleDe } from "@/lib/de";
import { site } from "@/lib/site";
import { StepShowcase } from "@/components/StepShowcase";
import { guideShowcase } from "@/lib/guide-showcase";
import { hasDe } from "@/lib/tool-de";
import { calculatorsFor } from "@/lib/calculators";
import { calculatorDeByEn } from "@/lib/calculators-de";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guidesDe.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getGuideDe((await params).slug);
  const en = d && getGuide(d.en);
  if (!d || !en) return {};
  const title = yearTitleDe(d.title, listYear(en.reviewedAt));
  return seo("de", {
    title, description: d.description,
    alternates: { canonical: `/de/beste/${d.slug}`, languages: { en: `/best/${en.slug}`, de: `/de/beste/${d.slug}`, "x-default": `/best/${en.slug}` } },
    openGraph: { title, description: d.description, url: `/de/beste/${d.slug}`, locale: "de_DE" },
  });
}

export default async function GuideDePage({ params }: Props) {
  const d = getGuideDe((await params).slug);
  const en = d && getGuide(d.en);
  if (!d || !en) notFound();
  const ranked = rankGuide(en);
  const year = listYear(en.reviewedAt);

  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[
        breadcrumbLd([{ name: "Die besten Tools", path: "/de/beste" }, { name: d.h1, path: `/de/beste/${d.slug}` }]),
        { "@context": "https://schema.org", "@type": "ItemList", name: d.h1, inLanguage: "de",
          itemListElement: ranked.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.tool.name, url: localizedToolUrl(m.tool.slug, "de") })) },
        faqLd(d.faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/de/beste" className="hover:text-ink">Die besten Tools</Link> / {d.title.split(":")[0]}</nav>
      <h1 className="mt-4 text-3xl font-extrabold">{d.h1}{year ? ` ${year}` : ""}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{d.intro}</p>
      <p className="mt-2 text-sm text-slate-500">
        Zuletzt geprüft: {monatLabel(en.reviewedAt)} · Preise, Funktionen und Länder auf den offiziellen Websites geprüft ·{" "}
        <Link href="/de/methodik" className="underline hover:text-ink">So bewerten wir</Link>
      </p>

      {d.eligibilityCta && (
        <p className="mt-6 rounded-2xl border border-lime-300 bg-lime-50 p-4 text-sm"><b>Kostenloser Check:</b> <Link href="/de/rechner/geschaeftskonto-pruefen" className="font-semibold text-brand-700 underline">Welche Konten nehmen Unternehmen aus Ihrem Land an? →</Link></p>
      )}

      {d.priceTable && <GuidePriceTable t={d.priceTable} toolHref={(s) => toolHref(s, "de")} />}

      <h2 className="mt-10 text-2xl font-bold">Unser Ranking</h2>
      <p className="mt-1 text-sm text-slate-500">Sortiert nach Tool Match Score (0–100). Affiliate-Provisionen beeinflussen die Reihenfolge nie.</p>
      <ol className="mt-6 grid gap-4">
        {ranked.map((m, i) => {
          const de = toolsDe[m.tool.slug];
          const p = profileOf(m.tool);
          const blocked = p.verification.countries === "verified" ? p.notForCompaniesIn ?? [] : [];
          return (
            <li key={m.tool.slug} id={m.tool.slug} className="card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Platz {i + 1}</p>
                  <h3 className="text-xl font-bold">{m.tool.name}</h3>
                </div>
                <p className="rounded-xl bg-navy-800 px-3 py-1.5 text-sm font-bold text-white">{m.score.total}/100</p>
              </div>
              {de && <p className="mt-3 text-sm"><b>Ideal für:</b> {de.bestFor.join(" · ")}</p>}
              <p className="mt-1 text-sm"><b>Preis:</b> {m.pricingVerified && de?.price ? de.price : "Noch nicht geprüft – siehe offizielle Website"}</p>
              {blocked.length > 0 && <p className="mt-1 text-sm text-rose-700"><b>Nicht verfügbar für Unternehmen aus:</b> {blocked.map((r) => REGION_DE[r]).join(", ")}</p>}
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <AffiliateButton tool={m.tool} source={`de-best-${d.slug}`} label={`${m.tool.name} besuchen →`} className="btn-primary !py-2" />
                <Link href={hasDe(m.tool.slug) ? `/de/tools/${m.tool.slug}` : `/tools/${m.tool.slug}`} className="text-sm text-slate-600 underline">Details</Link>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-12">
        <StepShowcase id="auswahl" locale="de" heading="So wählen Sie das richtige Tool" intro="Worauf Sie vor der Wahl achten sollten, mit unserer aktuellen Nr. 1 dieser Liste." items={guideShowcase(en, d.howToChoose, "de")} />
      </div>

      <div className="mt-12 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Persönliche Empfehlung gewünscht?</p>
        <p className="mt-1 text-sm text-slate-600">Unser Tool-Finder bewertet die Optionen für Ihr Land, Budget und Team.</p>
        <Link href={`/de/finder?q=${encodeURIComponent(en.query)}`} className="btn-primary mt-3 inline-block !py-2">Zum Tool-Finder →</Link>
      </div>

      <FaqSection title="Häufige Fragen" faqs={d.faqs} />
      {(() => {
        const calcs = calculatorsFor(en.categories).map((x) => calculatorDeByEn(x.slug)).filter((x) => !!x);
        return calcs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">Kostenloser Kostenrechner</h2>
            <div className="mt-4 flex flex-wrap gap-3">{calcs.map((x) => <Link key={x!.slug} href={`/de/rechner/${x!.slug}`} className="chip border-slate-200 hover:border-brand-500">{x!.title} →</Link>)}</div>
          </section>
        );
      })()}
      <p className="mt-10 text-xs text-slate-500">Einige Links sind Affiliate-Links: Wir erhalten eventuell eine Provision, ohne Mehrkosten für Sie. <Link href="/de/affiliate-hinweis" className="underline">Hinweis</Link> · <Link href={`/best/${en.slug}`} hrefLang="en" className="underline">English version</Link></p>
    </div>
  );
}
