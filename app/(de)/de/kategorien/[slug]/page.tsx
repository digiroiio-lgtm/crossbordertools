import { localizedToolUrl } from "@/lib/seo/schema";
import { RelatedQuestions } from "@/components/RelatedQuestions";
import { AlternativeLinks, CountryLinks } from "@/components/seo/RelatedPages";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryIcon } from "@/components/Icon";
import { getCategory } from "@/data/categories";
import { categoriesDe } from "@/data/de/categories";
import { toolsInCategory, getTool } from "@/data/tools";
import { MIN_TOOLS_TO_INDEX } from "@/data/seo";
import { comparisons } from "@/data/comparisons";
import { guides } from "@/data/guides";
import { guidesDe } from "@/data/de/guides";
import { AffiliateButton } from "@/components/AffiliateButton";
import { GlanceCards } from "@/components/GlanceCards";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { bestForDe, priceDe, taglineDe } from "@/lib/compare-de";
import { monatLabel } from "@/lib/de";
import { site } from "@/lib/site";
import { calculatorsFor } from "@/lib/calculators";
import { calculatorDeByEn } from "@/lib/calculators-de";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => categoriesDe.filter((c) => toolsInCategory(c.en).length).map((c) => ({ slug: c.slug }));

const load = (slug: string) => categoriesDe.find((c) => c.slug === slug);
const NOT_CHECKED = "Siehe offizielle Website";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = load((await params).slug);
  if (!c) return {};
  return seo("de", {
    title: c.title, description: c.description,
    alternates: { canonical: `/de/kategorien/${c.slug}`, languages: { en: `/categories/${c.en}`, de: `/de/kategorien/${c.slug}`, "x-default": `/categories/${c.en}` } },
    openGraph: { title: c.title, description: c.description, url: `/de/kategorien/${c.slug}`, locale: "de_DE" },
    robots: toolsInCategory(c.en).length < MIN_TOOLS_TO_INDEX ? { index: false, follow: true } : undefined,
  });
}

export default async function KategoriePage({ params }: Props) {
  const c = load((await params).slug);
  const category = c && getCategory(c.en);
  if (!c || !category) notFound();
  const list = toolsInCategory(c.en);
  const checked = list.map((t) => profileOf(t).verification.checkedAt).filter(Boolean).sort().at(-1);
  const inCat = comparisons.filter((x) => list.some((t) => t.slug === x.a || t.slug === x.b));
  const gs = guidesDe.filter((g) => guides.find((x) => x.slug === g.en)?.categories.includes(c.en));

  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[
        breadcrumbLd([{ name: "Tools", path: "/de/tools" }, { name: c.name, path: `/de/kategorien/${c.slug}` }]),
        { "@context": "https://schema.org", "@type": "ItemList", name: c.h1, itemListElement: list.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: localizedToolUrl(t.slug, "de") })) },
        ...(c.faqs.length ? [faqLd(c.faqs)] : []),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/de/tools" className="hover:text-ink">Tools</Link> / {c.name}</nav>
      <div className="mt-4 flex items-center gap-4"><span className="icon-tile !h-12 !w-12"><CategoryIcon slug={c.en} className="h-6 w-6" /></span><h1 lang="de" className="min-w-0 hyphens-auto break-words text-3xl font-extrabold">{c.h1}</h1></div>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{c.intro}</p>
      {checked && <p className="mt-2 text-sm text-slate-500">Preise und Funktionen auf den offiziellen Websites geprüft · {monatLabel(checked)}</p>}
      {["business-banking", "international-payments"].includes(c.en) && (
        <p className="mt-3 text-sm"><Link href="/de/rechner/geschaeftskonto-pruefen" className="font-semibold text-brand-700 underline">Kostenloser Check: Welche Konten nehmen Firmen aus Ihrem Land an? →</Link></p>
      )}

      <h2 className="mt-10 text-2xl font-bold">{c.name}: alle Tools auf einen Blick</h2>
      <GlanceCards locale="de" source={`de-cat-${c.en}`} items={list.map((t) => ({ tool: t, tagline: taglineDe(t), href: `/de/tools/${t.slug}`, bestFor: bestForDe(t).join(" · "), price: priceDe(t) ?? NOT_CHECKED }))} />
      <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-slate-200 sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">Tool</th><th className="p-4">Ideal für</th><th className="p-4">Einstiegspreis</th><th className="p-4"></th></tr></thead>
          <tbody>
            {list.map((t) => (
              <tr key={t.slug} className="border-t border-slate-100 align-top">
                <td className="p-4"><Link href={`/de/tools/${t.slug}`} className="font-semibold hover:text-brand-700">{t.name}</Link><p className="mt-1 text-slate-500">{taglineDe(t)}</p></td>
                <td className="p-4 text-slate-600">{bestForDe(t).join(" · ")}</td>
                <td className="p-4 text-slate-600">{priceDe(t) ?? NOT_CHECKED}</td>
                <td className="p-4 text-right"><AffiliateButton tool={t} source={`de-cat-${c.en}`} label="Zur Website" className="btn-secondary !py-2" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {inCat.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Direkte Vergleiche</h2>
          <div className="mt-4 flex flex-wrap gap-3">{inCat.map((x) => <Link key={x.slug} href={`/de/vergleich/${x.slug}`} className="chip border-slate-200 hover:border-brand-500">{getTool(x.a)!.name} vs {getTool(x.b)!.name} →</Link>)}</div>
        </section>
      )}
      {gs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Ratgeber</h2>
          <div className="mt-4 flex flex-wrap gap-3">{gs.map((g) => <Link key={g.slug} href={`/de/beste/${g.slug}`} className="chip border-slate-200 hover:border-brand-500">{g.h1} →</Link>)}</div>
        </section>
      )}
      {calculatorsFor([c.en]).some((x) => calculatorDeByEn(x.slug)) && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Kostenloser Kostenrechner</h2>
          <div className="mt-4 flex flex-wrap gap-3">{calculatorsFor([c.en]).map((x) => calculatorDeByEn(x.slug)).filter((x) => !!x).map((x) => <Link key={x!.slug} href={`/de/rechner/${x!.slug}`} className="chip border-slate-200 hover:border-brand-500">{x!.title} →</Link>)}</div>
        </section>
      )}

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">Wie wir diese Tools vergleichen</h2>
        <p className="mt-3 text-slate-700">
          Preise, unterstützte Länder und Integrationen prüfen wir auf der offiziellen Website jedes Anbieters und nennen das Prüfdatum.
          Wenn Sie <Link href={category.need ? `/de/finder?needs=${category.need}` : "/de/finder"} className="font-semibold text-brand-700 underline">Ihr Unternehmen beschreiben</Link>, erhält jedes Tool einen Tool Match Score von 100 Punkten – passend zu Bedarf, Budget, Markt und Unternehmensgröße. Affiliate-Provisionen ändern weder den Score noch die Reihenfolge.
          {" "}<Link href="/de/methodik" className="font-semibold text-brand-700 underline">So bewerten wir</Link>
        </p>
      </section>

      <AlternativeLinks tools={list.map((t) => t.slug)} locale="de" />
      {["business-banking", "international-payments"].includes(c.en) && <CountryLinks locale="de" />}
      <RelatedQuestions tools={list.map((t) => t.slug)} locale="de" limit={8} />
      <FaqSection title="Häufige Fragen" faqs={c.faqs} />
      <p className="mt-10 text-xs text-slate-500"><Link href={`/categories/${c.en}`} hrefLang="en" className="underline">English version</Link></p>
    </div>
  );
}
