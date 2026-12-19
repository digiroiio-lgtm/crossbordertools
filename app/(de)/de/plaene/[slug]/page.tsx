import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPlaybook } from "@/data/playbooks";
import { PLAYBOOKS_DE, playbookDeBySlug } from "@/data/de/playbooks";
import { toolTextDe } from "@/data/de/tool-text";
import { toolsDe } from "@/data/de/tools";
import { rankPlaybook } from "@/lib/playbooks";
import { AffiliateButton } from "@/components/AffiliateButton";
import { Helpful } from "@/components/Helpful";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { monatLabel, REGION_DE, toolHref } from "@/lib/de";
import { hasDe } from "@/lib/tool-de";
import type { Match } from "@/lib/match/match";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.values(PLAYBOOKS_DE).map((d) => ({ slug: d.slug }));

function load(slug: string) {
  const hit = playbookDeBySlug(slug);
  const pb = hit && getPlaybook(hit[0]);
  return hit && pb ? { d: hit[1], pb } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = load((await params).slug);
  if (!x) return {};
  const { d, pb } = x;
  return {
    title: d.title, description: d.description,
    alternates: { canonical: `/de/plaene/${d.slug}`, languages: { en: `/playbooks/${pb.slug}`, de: `/de/plaene/${d.slug}`, "x-default": `/playbooks/${pb.slug}` } },
    openGraph: { title: d.title, description: d.description, url: `/de/plaene/${d.slug}`, locale: "de_DE" },
  };
}

const liste = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} und ${xs.at(-1)}`);
/** Only a verified price is shown, and only in its reviewed German wording. */
const preis = (m: Match) => (m.pricingVerified && (toolsDe[m.tool.slug]?.price ?? toolTextDe[m.tool.slug]?.price)) || "Siehe offizielle Website";
const vorteil = (m: Match) => toolTextDe[m.tool.slug]?.benefits[0] ?? toolTextDe[m.tool.slug]?.tagline ?? "";

export default async function PlanDePage({ params }: Props) {
  const x = load((await params).slug);
  if (!x) notFound();
  const { d, pb } = x;
  const steps = rankPlaybook(pb);
  const src = `de-plan-${pb.slug}`;
  const priced = steps.map((s, i) => ({ s, i })).filter(({ s }) => s.ranked[0]);
  const titel = (i: number) => d.steps[i]?.title ?? steps[i].step.title;

  return (
    <div className="container-page py-12">
      <JsonLd data={[
        breadcrumbLd([{ name: "Pläne", path: "/de/plaene" }, { name: d.h1, path: `/de/plaene/${d.slug}` }]),
        {
          "@context": "https://schema.org", "@type": "ItemList", name: d.h1, inLanguage: "de",
          itemListElement: steps.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: titel(i), ...(s.ranked[0] ? { url: `${site.url}/tools/${s.ranked[0].tool.slug}` } : {}) })),
        },
        faqLd(d.faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/de/plaene" className="hover:text-ink">Pläne</Link></nav>
      <h1 className="mt-4 max-w-3xl text-3xl font-extrabold">{d.h1}</h1>
      <p className="mt-3 max-w-3xl text-sm font-medium text-brand-700">Für: {d.who}</p>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{d.intro}</p>
      <p className="mt-2 text-sm text-slate-500">
        {(pb.teamSize || pb.budgetUsd) && <>Ausgewählt für {pb.teamSize ? (pb.teamSize === 1 ? "ein Ein-Personen-Unternehmen" : `ein Team von etwa ${pb.teamSize} Personen`) : "ein kleines Unternehmen"}{pb.budgetUsd ? ` mit einem Budget von bis zu ${pb.budgetUsd} $ pro Monat und Tool` : ""} · </>}
        Zuletzt geprüft: {monatLabel(pb.reviewedAt)} · Sortiert nach Tool Match Score, nie nach Provision ·{" "}
        <Link href="/de/methodik" className="underline hover:text-ink">So bewerten wir</Link>
      </p>

      <section className="mt-8 rounded-2xl bg-ink p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-wide text-lime-300">Ihr Plan auf einen Blick</p>
        <ol className="mt-4 space-y-3">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold">{i + 1}</span>
              <span>
                <a href={`#schritt-${i + 1}`} className="font-semibold hover:underline">{titel(i)}</a>
                {s.step.optional && <span className="ml-2 text-xs text-white/60">optional</span>}
                <span className="block text-sm text-white/70">{s.ranked[0] ? <>Unsere Wahl: <span className="font-semibold text-white">{s.ranked[0].tool.name}</span></> : "Kein Tool nötig"}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-10 space-y-8">
        {steps.map((s, i) => {
          const [pick, ...rest] = s.ranked;
          return (
            <section key={i} id={`schritt-${i + 1}`} className="scroll-mt-24 rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold">Schritt {i + 1}: {titel(i)}{s.step.optional && <span className="ml-2 align-middle text-xs font-semibold uppercase text-slate-400">optional</span>}</h2>
              <p className="mt-2 text-slate-700">{d.steps[i]?.why}</p>
              {pick && (
                <div className="mt-4 rounded-2xl bg-brand-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Unsere Wahl</p>
                  <p className="mt-1 text-lg font-bold">{pick.tool.name} <span className="text-sm font-normal text-slate-500">· Score {pick.score.total}/100</span></p>
                  {vorteil(pick) && <p className="mt-1 text-slate-700">{vorteil(pick)}</p>}
                  <p className="mt-2 text-sm text-slate-600"><span className="font-semibold text-ink">Preis: </span>{preis(pick)}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <AffiliateButton tool={pick.tool} source={src} label={toolTextDe[pick.tool.slug]?.ctaLabel ?? `${pick.tool.name} besuchen`} className="btn-primary !py-2" />
                    <Link href={toolHref(pick.tool.slug, hasDe(pick.tool.slug) ? "de" : "en")} className="text-sm font-semibold text-brand-700 underline">Passt {pick.tool.name} zu Ihnen?</Link>
                  </div>
                </div>
              )}
              {rest.length > 0 && (
                <p className="mt-4 text-sm text-slate-600">
                  <span className="font-semibold text-ink">Auch gut: </span>
                  {rest.map((m, j) => <span key={m.tool.slug}>{j > 0 && ", "}<Link href={toolHref(m.tool.slug, hasDe(m.tool.slug) ? "de" : "en")} className="underline hover:text-ink">{m.tool.name}</Link> ({m.score.total})</span>)}
                </p>
              )}
              {s.turnedDown.length > 0 && s.step.origin && (
                <p className="mt-2 text-sm text-amber-800">
                  <span className="font-semibold">Überspringen: </span>{liste(s.turnedDown.map((t) => t.name))} {s.turnedDown.length > 1 ? "nehmen" : "nimmt"} keine Firmen mit Sitz in: {REGION_DE[s.step.origin]}.
                </p>
              )}
            </section>
          );
        })}
      </div>

      {priced.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Was der Start kostet</h2>
          <p className="mt-2 max-w-3xl text-slate-600">Einstiegspreise unserer Empfehlungen, auf den offiziellen Websites geprüft. Wir addieren sie nicht, weil die Tools in unterschiedlichen Währungen und Einheiten abrechnen (pro Monat, pro Nutzer, pro Transaktion).</p>
          <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
            {priced.map(({ s, i }) => (
              <div key={i} className="grid gap-1 p-4 text-sm sm:grid-cols-[1fr_1fr_2fr]">
                <span className="text-slate-500">{titel(i)}</span>
                <span className="font-semibold">{s.ranked[0].tool.name}</span>
                <span className="text-slate-700">{preis(s.ranked[0])}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10 rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <p className="font-semibold">Ihre Situation ist etwas anders?</p>
        <p className="mt-1 text-sm text-slate-600">Nennen Sie uns Land, Budget und Teamgröße, und wir sortieren jeden Schritt für Sie neu.</p>
        <Link href={`/de/finder?q=${encodeURIComponent(pb.query)}`} className="btn-primary mt-3 inline-block !py-2">Meinen eigenen Plan erstellen →</Link>
      </div>

      <div className="mt-6"><Helpful place={`de-playbook:${pb.slug}`} locale="de" /></div>

      <FaqSection title="Häufige Fragen" faqs={d.faqs} />

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Weitere Pläne</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {Object.entries(PLAYBOOKS_DE).filter(([en]) => en !== pb.slug).map(([, o]) => <Link key={o.slug} href={`/de/plaene/${o.slug}`} className="chip border-slate-200 hover:border-brand-500">{o.h1} →</Link>)}
        </div>
      </section>
      <p className="mt-10 text-xs text-slate-500">Einige Links sind Affiliate-Links: Wir erhalten eventuell eine Provision, ohne Mehrkosten für Sie. <Link href="/de/affiliate-hinweis" className="underline">Hinweis</Link> · <Link href={`/playbooks/${pb.slug}`} hrefLang="en" className="underline">English version</Link></p>
    </div>
  );
}
