import Link from "next/link";
import { getTool } from "@/data/tools";
import { comparisonsFor } from "@/data/comparisons";
import { alternativePages } from "@/lib/alternatives";
import { COUNTRY_PAGES, cap } from "@/lib/country-pages";

/**
 * Internal links that help readers and search engines reach deeper pages.
 * Built only from existing pages, so no link can point to a missing one.
 */
type Locale = "en" | "de";
const chip = "chip border-slate-200 hover:border-brand-500";

/** "X alternatives" pages for the given tools. */
export function AlternativeLinks({ tools, locale = "en" }: { tools: string[]; locale?: Locale }) {
  const hits = alternativePages().filter((a) => tools.includes(a.base.slug));
  if (!hits.length) return null;
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">{locale === "de" ? "Alternativen zu bekannten Tools" : "Alternatives to popular tools"}</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {hits.map(({ base: b }) => (
          <Link key={b.slug} href={`${locale === "de" ? "/de/alternativen" : "/alternatives"}/${b.slug}`} className={chip}>
            {locale === "de" ? `Alternativen zu ${b.name}` : `${b.name} alternatives`} →
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Country pages: which business accounts accept companies registered there. */
export function CountryLinks({ locale = "en" }: { locale?: Locale }) {
  const de = locale === "de";
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold">{de ? "Geschäftskonten nach Land" : "Business accounts by country"}</h2>
      <p className="mt-3 max-w-3xl text-slate-700">
        {de ? "Welche Anbieter Firmen aus Ihrem Land annehmen, geprüft auf den offiziellen Websites. " : "See which providers accept companies registered in your country, checked on their official websites. "}
        <Link href={de ? "/de/geschaeftskonten" : "/business-accounts"} className="font-semibold text-brand-700 underline">{de ? "Alle Länder" : "All countries"}</Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {COUNTRY_PAGES.map((c) => (
          <Link key={c.region} href={de ? `/de/geschaeftskonten/${c.deSlug}` : `/business-accounts/${c.enSlug}`} className={chip}>
            <span aria-hidden>{c.flag}</span> {de ? c.de : cap(c.en)}
          </Link>
        ))}
      </div>
    </section>
  );
}

/** German tool pages: alternatives and head-to-head comparisons of one tool (the English page has its own block). */
export function ToolComparisonsDe({ slug }: { slug: string }) {
  const name = getTool(slug)!.name;
  const comps = comparisonsFor(slug);
  const alt = alternativePages().some((a) => a.base.slug === slug);
  if (!comps.length && !alt) return null;
  return (
    <section className="mt-16">
      <h2 className="text-xl font-bold">{name} im Vergleich</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {alt && <Link href={`/de/alternativen/${slug}`} className="chip border-brand-200 font-semibold hover:border-brand-500">Alternativen zu {name} →</Link>}
        {comps.map((c) => <Link key={c.slug} href={`/de/vergleich/${c.slug}`} className={chip}>{name} vs. {getTool(c.a === slug ? c.b : c.a)!.name} →</Link>)}
      </div>
    </section>
  );
}
