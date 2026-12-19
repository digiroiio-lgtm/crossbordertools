import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COUNTRY_PAGES, andList, countryByDeSlug, countryData, type CountryRow } from "@/lib/country-pages";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { AffiliateButton } from "@/components/AffiliateButton";
import { ToolLogo } from "@/components/ToolLogo";
import { monatLabel } from "@/lib/de";
import { hasDe } from "@/lib/tool-de";
import { site } from "@/lib/site";
import type { Faq } from "@/data/seo";

type Props = { params: Promise<{ country: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => COUNTRY_PAGES.map((c) => ({ country: c.deSlug }));

const titleOf = (deIn: string) => `Geschäftskonten für Unternehmen ${deIn}`;
const toolHref = (slug: string) => (hasDe(slug) ? `/de/tools/${slug}` : `/tools/${slug}`);
const und = (xs: string[]) => andList(xs, "und");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = countryByDeSlug((await params).country);
  if (!c) return {};
  const d = countryData(c, "de");
  const path = `/de/geschaeftskonten/${c.deSlug}`;
  const en = `/business-accounts/${c.enSlug}`;
  const description = `${d.accepts.length} von ${d.total} Anbietern für Geschäftskonten und Zahlungen, die wir verfolgen, nehmen Firmen ${c.deIn} an. Auf den offiziellen Seiten geprüft.`;
  return seo("de", {
    title: titleOf(c.deIn), description,
    alternates: { canonical: path, languages: { en, de: path, "x-default": en } },
    openGraph: { title: titleOf(c.deIn), description, url: path, locale: "de_DE" },
  });
}

function Quelle({ r }: { r: CountryRow }) {
  if (!r.source) return null;
  return <a href={r.source} target="_blank" rel="noopener nofollow" className="underline decoration-slate-300 underline-offset-2 hover:text-ink">offizielle Quelle</a>;
}

export default async function LandSeite({ params }: Props) {
  const c = countryByDeSlug((await params).country);
  if (!c) notFound();
  const d = countryData(c, "de");
  const path = `/de/geschaeftskonten/${c.deSlug}`;
  const names = (rs: CountryRow[]) => rs.map((r) => r.tool.name);
  const big = ["wise-business", "airwallex", "revolut-business"];
  const ja = d.accepts.filter((r) => big.includes(r.tool.slug)).map((r) => r.tool.name);
  const nein = d.rejects.filter((r) => big.includes(r.tool.slug)).map((r) => r.tool.name);
  const offen = d.unverified.filter((r) => big.includes(r.tool.slug)).map((r) => r.tool.name);
  const geprueft = d.checkedAt ? monatLabel(d.checkedAt) : "";
  const antwort = `${d.accepts.length} von ${d.total} Anbietern für Geschäftskonten und Zahlungen, die wir verfolgen, nehmen Unternehmen mit Sitz ${c.deIn} an${d.accepts.length ? `: ${und(names(d.accepts))}` : ""}. ${d.rejects.length ? `${d.rejects.length} nehmen sie nicht an, darunter ${und(names(d.rejects).slice(0, 4))}.` : ""} Wir haben jede Angabe auf der offiziellen Seite des Anbieters geprüft${geprueft ? ` (zuletzt: ${geprueft})` : ""}.`;

  const faqs: Faq[] = [
    { q: `Welche Geschäftskonten nehmen Firmen ${c.deIn} an?`, a: d.accepts.length ? `Laut unserer letzten Prüfung nehmen ${und(names(d.accepts))} Unternehmen mit Sitz ${c.deIn} an. Jeder Anbieter prüft trotzdem Geschäft, Inhaber und Unterlagen, bevor er zusagt.` : `Keiner der Anbieter, die wir verfolgen, bestätigt, dass er Unternehmen ${c.deIn} annimmt.` },
    { q: `Kann eine Firma ${c.deIn} Wise Business, Airwallex oder Revolut Business nutzen?`, a: [ja.length ? `${und(ja)} ${ja.length > 1 ? "nehmen" : "nimmt"} Unternehmen ${c.deIn} an.` : "", nein.length ? `${und(nein)} ${nein.length > 1 ? "nehmen" : "nimmt"} sie nicht an.` : "", offen.length ? `${und(offen)} konnten wir auf der offiziellen Seite nicht bestätigen, deshalb führen wir ${offen.length > 1 ? "sie" : "es"} nicht als Option.` : ""].filter(Boolean).join(" ") },
    { q: "Heißt „angenommen“, dass mein Konto genehmigt wird?", a: "Nein. Auf der Länderliste des Anbieters zu stehen, ist nur die erste Voraussetzung. Anbieter prüfen außerdem, wo die Inhaber wohnen, was das Unternehmen macht und welche Unterlagen es hat. Die Entscheidung liegt immer bei ihnen." },
  ];
  if (d.formation.length) faqs.push({ q: `Kann ich ${c.deIn.startsWith("in den") ? "aus den " + c.de : "aus " + c.de} eine US-LLC gründen?`, a: `${und(names(d.formation))} nehmen laut ihren veröffentlichten Länderbeschränkungen Gründer an, die ${c.deIn} leben. Eine US-Firma eröffnet mehr Kontooptionen, aber Banken und Zahlungsanbieter prüfen jeden Antrag selbst.` });

  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[
        breadcrumbLd([{ name: "Geschäftskonten nach Land", path: "/de/geschaeftskonten" }, { name: c.de, path }]),
        faqLd(faqs),
        { "@context": "https://schema.org", "@type": "ItemList", name: `Geschäftskonten für Unternehmen ${c.deIn}`, itemListElement: d.accepts.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.tool.name, url: `${site.url}${toolHref(r.tool.slug)}` })) },
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/de/geschaeftskonten" className="hover:text-ink">Geschäftskonten nach Land</Link> / {c.de}</nav>
      <h1 className="mt-4 max-w-3xl text-3xl font-extrabold">{c.flag} Geschäftskonten, die Unternehmen {c.deIn} annehmen</h1>
      <p className="mt-2 text-sm text-slate-500">{geprueft && <>Zuletzt geprüft {geprueft} · </>}Grundlage sind die offiziellen Seiten der Anbieter · <Link href="/de/methodik" className="underline hover:text-ink">So prüfen wir</Link></p>

      <div className="mt-6 max-w-3xl rounded-2xl border border-brand-100 bg-brand-50 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Kurze Antwort</p>
        <p className="mt-2 text-lg leading-relaxed text-slate-800">{antwort}</p>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Anbieter, die Unternehmen {c.deIn} annehmen</h2>
        <p className="mt-3 max-w-3xl text-slate-700">Diese Anbieter führen {c.de} als unterstütztes Land für das Unternehmen, das sich anmeldet. Sortiert sind sie nach Tool Match Score für ein Geschäftskonto, das auch internationale Zahlungen empfängt; Provisionen zählen dabei nie. Preise zeigen wir nur, wenn wir sie auf der offiziellen Website geprüft haben.</p>
        {d.accepts.length ? (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {d.accepts.map((r) => (
              <li key={r.tool.slug} className="card flex flex-col">
                <div className="flex items-center gap-3">
                  <ToolLogo slug={r.tool.slug} name={r.tool.name} size={40} />
                  <div>
                    <h3 className="font-bold"><Link href={toolHref(r.tool.slug)} className="hover:underline">{r.tool.name}</Link></h3>
                    {r.score !== undefined && <p className="text-xs text-slate-500">Tool Match Score {r.score}/100</p>}
                  </div>
                </div>
                {r.jobs.length > 0 && <p className="mt-3 text-sm text-slate-600">{r.jobs.join(" · ")}</p>}
                {r.price && <p className="mt-2 text-sm text-slate-700"><span className="font-semibold">Preis:</span> {r.price}</p>}
                <p className="mt-2 text-xs text-slate-500">Nimmt Firmen {c.deIn} an{r.checkedAt ? ` · geprüft ${monatLabel(r.checkedAt)}` : ""} · <Quelle r={r} /></p>
                <div className="mt-auto pt-4"><AffiliateButton tool={r.tool} source={`land-${c.deSlug}`} label={`${r.tool.name} ansehen →`} className="btn-primary !py-2 text-sm" /></div>
              </li>
            ))}
          </ul>
        ) : <p className="mt-4 text-slate-700">Keiner der Anbieter, die wir verfolgen, bestätigt Unternehmen {c.deIn}.</p>}
      </section>

      {d.rejects.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Anbieter, die Unternehmen {c.deIn} nicht annehmen</h2>
          <p className="mt-3 text-slate-700">Diese Anbieter führen {c.de} nicht als unterstütztes Land für Geschäftskunden. Ein Antrag einer dort registrierten Firma würde abgelehnt, deshalb empfehlen wir sie für {c.de} nicht.</p>
          <ul className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
            {d.rejects.map((r) => (
              <li key={r.tool.slug} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                <span className="font-semibold">{r.tool.name}</span>
                <span className="text-slate-500">Nicht verfügbar{r.checkedAt ? ` · geprüft ${monatLabel(r.checkedAt)}` : ""}{r.source ? " · " : ""}<Quelle r={r} /></span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {d.unverified.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Für {c.de} noch nicht bestätigt</h2>
          <p className="mt-3 text-slate-700">Diese Anbieter konnten wir für Unternehmen {c.deIn} auf ihren offiziellen Seiten nicht bestätigen, deshalb zählen wir sie nicht als Option: {und(names(d.unverified))}. Prüfen Sie die Seite des Anbieters, bevor Sie sich bewerben.</p>
        </section>
      )}

      {d.formation.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Eine US-Firma gründen</h2>
          <p className="mt-3 text-slate-700">Manche Gründer gründen eine US-LLC, um US-Kunden, Plattformen und Zahlungswege zu erreichen. {und(names(d.formation))} nehmen laut ihren veröffentlichten Länderbeschränkungen Gründer an, die {c.deIn} leben. Die Gründung garantiert kein Bank- oder Zahlungskonto: Jeder Anbieter prüft den Antrag selbst.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {d.formation.map((r) => <li key={r.tool.slug}><Link href={toolHref(r.tool.slug)} className="font-semibold text-brand-700 hover:underline">{r.tool.name}</Link>{r.price ? ` · ${r.price}` : ""}</li>)}
          </ul>
          <Link href="/de/plaene/us-llc-von-ueberall-gruenden" className="mt-4 inline-block text-sm font-bold text-brand-600">Den US-LLC-Stack Schritt für Schritt ansehen →</Link>
        </section>
      )}

      <section className="mt-12 max-w-3xl rounded-2xl border border-slate-200 p-6">
        <h2 className="text-xl font-bold">Ein Ranking für Ihre genaue Situation</h2>
        <p className="mt-2 text-slate-700">Sagen Sie dem Tool-Finder, was Sie verkaufen und wohin. Er bewertet jedes Tool für eine Firma mit Sitz {c.deIn} und lässt die weg, die Sie ablehnen würden.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/de/finder?origin=${c.region}&needs=banking,payments`} className="btn-primary !py-2">Meine Tools finden →</Link>
          <Link href="/de/plaene/globales-geschaeftskonto-eroeffnen" className="btn-secondary !py-2">Stack: globales Geschäftskonto</Link>
        </div>
      </section>

      <div className="mt-12 max-w-3xl"><FaqSection title="Häufige Fragen" faqs={faqs} /></div>

      <p className="mt-10 max-w-3xl text-xs text-slate-500">Weitere Länder: {COUNTRY_PAGES.filter((x) => x.region !== c.region).map((x, i) => <span key={x.deSlug}>{i ? " · " : ""}<Link href={`/de/geschaeftskonten/${x.deSlug}`} className="underline hover:text-ink">{x.de}</Link></span>)}</p>
    </div>
  );
}
