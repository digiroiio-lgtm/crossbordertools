import { localizedToolUrl } from "@/lib/seo/schema";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { alternativePages, alternativesFor, MIN_ALTERNATIVES } from "@/lib/alternatives";
import { altDescriptionDe, altFaqsDe, limitationsDe, needLabelDe } from "@/lib/alternatives-de";
import { bestForDe, oder, priceDe, sideDe, taglineDe } from "@/lib/compare-de";
import { listYear } from "@/lib/guides";
import { comparisons } from "@/data/comparisons";
import { guides } from "@/data/guides";
import { guidesDe } from "@/data/de/guides";
import { toolTextDe } from "@/data/de/tool-text";
import { AffiliateButton } from "@/components/AffiliateButton";
import { GlanceCards } from "@/components/GlanceCards";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { monatLabel, REGION_DE, yearTitleDe } from "@/lib/de";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => alternativePages().map((a) => ({ slug: a.base.slug }));

const load = (slug: string) => { const a = alternativesFor(slug); return a && a.alts.length >= MIN_ALTERNATIVES ? a : undefined; };
const NOT_CHECKED = "Siehe offizielle Website";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = load((await params).slug);
  if (!a) return {};
  const title = yearTitleDe(`Die besten ${a.base.name}-Alternativen`, a.reviewedAt ? listYear(a.reviewedAt) : undefined);
  const description = altDescriptionDe(a);
  const s = a.base.slug;
  return seo("de", {
    title, description,
    alternates: { canonical: `/de/alternativen/${s}`, languages: { en: `/alternatives/${s}`, de: `/de/alternativen/${s}`, "x-default": `/alternatives/${s}` } },
    openGraph: { title, description, url: `/de/alternativen/${s}`, locale: "de_DE" },
  });
}

export default async function AlternativenPage({ params }: Props) {
  const a = load((await params).slug);
  if (!a) notFound();
  const X = a.base.name;
  const year = a.reviewedAt ? listYear(a.reviewedAt) : undefined;
  const need = needLabelDe(a);
  const basePrice = priceDe(a.base);
  const faqs = altFaqsDe(a);
  const cmp = (s: string) => comparisons.find((c) => (c.a === s && c.b === a.base.slug) || (c.b === s && c.a === a.base.slug));
  const relatedGuides = guidesDe.filter((g) => guides.find((x) => x.slug === g.en)?.tools.includes(a.base.slug));
  const ALL_PRICE = (slug: string) => { const t = a.alts.find((m) => m.tool.slug === slug)!.tool; return priceDe(t) ?? NOT_CHECKED; };

  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[
        breadcrumbLd([{ name: "Vergleiche", path: "/de/vergleich" }, { name: `${X}-Alternativen`, path: `/de/alternativen/${a.base.slug}` }]),
        { "@context": "https://schema.org", "@type": "ItemList", name: `Alternativen zu ${X}`, itemListElement: a.alts.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.tool.name, url: localizedToolUrl(m.tool.slug, "de") })) },
        faqLd(faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/de/vergleich" className="hover:text-ink">Vergleiche</Link> / {X}</nav>
      <h1 className="mt-4 text-3xl font-extrabold">Die besten Alternativen zu {X}{year ? ` ${year}` : ""}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
        Sie suchen eine Alternative zu {X}? Diese {a.alts.length} Tools decken ebenfalls {need} ab, sortiert nach unserem Tool Match Score.
        {" "}{a.alts[0].tool.name} liegt vorn. Unten sehen Sie, wann welches Tool besser passt als {X}, den geprüften Einstiegspreis und die Länder, die nicht angenommen werden.
      </p>
      {a.reviewedAt && <p className="mt-2 text-sm text-slate-500">Zuletzt geprüft im {monatLabel(a.reviewedAt)} · <Link href="/de/methodik" className="underline hover:text-ink">So bewerten wir</Link></p>}

      <section className="mt-8 grid gap-6 rounded-2xl border border-slate-200 p-6 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold">Warum Nutzer Alternativen zu {X} suchen</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">{limitationsDe(a.base.slug).map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
        <div>
          <h2 className="text-xl font-bold">{X} auf einen Blick</h2>
          <p className="mt-3 text-sm text-slate-700">{taglineDe(a.base)}</p>
          <p className="mt-2 text-sm text-slate-700"><strong>Preis:</strong> {basePrice ?? NOT_CHECKED}</p>
          <p className="mt-2 text-sm text-slate-700"><strong>Ideal für:</strong> {bestForDe(a.base).join(" · ")}</p>
          <Link href={`/de/tools/${a.base.slug}`} className="mt-3 inline-block text-sm font-semibold text-brand-700 underline">{X} im Detail →</Link>
        </div>
      </section>

      <h2 className="mt-10 text-2xl font-bold">Alternativen zu {X} auf einen Blick</h2>
      <GlanceCards locale="de" source={`de-alt-${a.base.slug}`} numbered items={a.alts.map((m) => ({ tool: m.tool, tagline: taglineDe(m.tool), href: `#${m.tool.slug}`, score: m.score.total, price: ALL_PRICE(m.tool.slug) }))} />
      <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-slate-200 sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">#</th><th className="p-4">Alternative</th><th className="p-4">Score</th><th className="p-4">Einstiegspreis</th><th className="p-4"></th></tr></thead>
          <tbody>
            {a.alts.map((m, i) => (
              <tr key={m.tool.slug} className="border-t border-slate-100 align-top">
                <td className="p-4 font-bold text-slate-400">{i + 1}</td>
                <td className="p-4"><a href={`#${m.tool.slug}`} className="font-semibold hover:text-brand-700">{m.tool.name}</a><p className="mt-1 text-slate-500">{taglineDe(m.tool)}</p></td>
                <td className="p-4 whitespace-nowrap font-semibold">{m.score.total}<span className="font-normal text-slate-400">/100</span></td>
                <td className="p-4 text-slate-600">{ALL_PRICE(m.tool.slug)}</td>
                <td className="p-4 text-right"><AffiliateButton tool={m.tool} source={`de-alt-${a.base.slug}`} label="Zur Website" className="btn-secondary !py-2" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-12 space-y-6">
        {a.alts.map((m, i) => {
          const p = profileOf(m.tool);
          const t = toolTextDe[m.tool.slug];
          const reasons = sideDe(m.tool, a.base).reasons;
          const not = p.verification.countries === "verified" ? (p.notForCompaniesIn ?? []).filter((r) => !(r === "DE" && p.notForCompaniesIn!.includes("EU"))).map((r) => REGION_DE[r]) : [];
          const c = cmp(m.tool.slug);
          return (
            <article key={m.tool.slug} id={m.tool.slug} className="scroll-mt-24 rounded-2xl border border-slate-200 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">{i + 1}. {m.tool.name}</h2>
                  <p className="mt-1 text-slate-600">{taglineDe(m.tool)}</p>
                </div>
                <AffiliateButton tool={m.tool} source={`de-alt-${a.base.slug}`} label={`${t?.ctaLabel ?? `Zu ${m.tool.name}`} ↗`} className="btn-primary !py-2" />
              </div>
              {reasons.length > 0 && (
                <div className="mt-4">
                  <h3 className="font-semibold">Wählen Sie {m.tool.name} statt {X}, wenn</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{reasons.map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
              )}
              <dl className="mt-4 grid gap-1 text-sm text-slate-600 sm:grid-cols-2">
                <div><dt className="inline font-semibold text-ink">Preis: </dt><dd className="inline">{ALL_PRICE(m.tool.slug)}</dd></div>
                <div><dt className="inline font-semibold text-ink">Ideal für: </dt><dd className="inline">{bestForDe(m.tool).join(" · ")}</dd></div>
                {not.length > 0 && <div className="sm:col-span-2"><dt className="inline font-semibold text-ink">Nicht verfügbar für: </dt><dd className="inline">Firmen mit Sitz in {oder(not)}</dd></div>}
                {p.verification.countries !== "verified" && <div className="sm:col-span-2 text-amber-700">Länderverfügbarkeit nur teilweise geprüft: Prüfen Sie die Bedingungen des Anbieters für Ihr Land.</div>}
              </dl>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div><h3 className="font-semibold">Was hervorsticht</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{(t?.benefits ?? []).slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul></div>
                <div><h3 className="font-semibold">Achten Sie auf</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{(t?.limitations ?? []).slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-brand-700">
                <Link href={`/de/tools/${m.tool.slug}`} className="underline">{m.tool.name} im Detail →</Link>
                {c && <Link href={`/de/vergleich/${c.slug}`} className="underline">{X} vs {m.tool.name} →</Link>}
              </div>
            </article>
          );
        })}
      </section>

      <div className="mt-12 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Nicht sicher, was passt?</p>
        <p className="mt-1 text-sm text-slate-600">Nennen Sie Land, Budget und Teamgröße und erhalten Sie für jede Option einen persönlichen Tool Match Score.</p>
        <Link href={`/de/finder?q=${encodeURIComponent(`${need} wie ${X}`)}`} className="btn-primary mt-3 inline-block !py-2">Passendes Tool finden →</Link>
      </div>

      <FaqSection title="Häufige Fragen" faqs={faqs} />

      {relatedGuides.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Passende Ratgeber</h2>
          <div className="mt-4 flex flex-wrap gap-3">{relatedGuides.map((g) => <Link key={g.slug} href={`/de/beste/${g.slug}`} className="chip border-slate-200 hover:border-brand-500">{g.h1} →</Link>)}</div>
        </section>
      )}
      <p className="mt-10 text-xs text-slate-500"><Link href={`/alternatives/${a.base.slug}`} hrefLang="en" className="underline">English version</Link></p>
    </div>
  );
}
