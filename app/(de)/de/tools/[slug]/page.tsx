import { mcpFor } from "@/data/mcp";
import { RelatedQuestions } from "@/components/RelatedQuestions";
import { PrerequisiteCallout } from "@/components/PrerequisiteCallout";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTool, tools } from "@/data/tools";
import { toolTextDe } from "@/data/de/tool-text";
import { AffiliateButton } from "@/components/AffiliateButton";
import { CouponNote } from "@/components/CouponNote";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { alternativesOf } from "@/lib/tool-seo";
import { hasDe, toolDescriptionDe, toolFaqsDe, toolPageDe, toolTitleDe } from "@/lib/tool-de";
import { comparisonsFor } from "@/data/comparisons";
import { alternativePages } from "@/lib/alternatives";
import { CATEGORY_DE, datumDe } from "@/lib/de";
import { profileOf } from "@/lib/match/score";
import { categoryDeByEn } from "@/data/de/categories";
import { feeTableFor } from "@/data/fee-tables";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => tools.filter((t) => hasDe(t.slug)).map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getTool((await params).slug);
  if (!tool || !hasDe(tool.slug)) return {};
  const title = toolTitleDe(tool), description = toolDescriptionDe(tool);
  return seo("de", {
    title, description,
    alternates: { canonical: `/de/tools/${tool.slug}`, languages: { en: `/tools/${tool.slug}`, de: `/de/tools/${tool.slug}`, "x-default": `/tools/${tool.slug}` } },
    openGraph: { title, description, url: `/de/tools/${tool.slug}`, locale: "de_DE" },
  });
}

export default async function ToolDePage({ params }: Props) {
  const tool = getTool((await params).slug);
  if (!tool || !hasDe(tool.slug)) notFound();
  const d = toolPageDe(tool);
  const fees = feeTableFor(tool.slug);
  const feesDe = fees?.de;
  const faqs = [...toolFaqsDe(tool), ...(feesDe?.faqs ?? [])];
  const cat = CATEGORY_DE[tool.category] ?? tool.category;
  const catDe = categoryDeByEn(tool.category);
  const alternatives = alternativesOf(tool).filter((t) => hasDe(t.slug));
  const comps = comparisonsFor(tool.slug);
  const hasAlt = alternativePages().some((a) => a.base.slug === tool.slug);
  const p = profileOf(tool);

  return (
    <div className="container-page py-12">
      <JsonLd locale="de" data={[
        breadcrumbLd([{ name: "Tools", path: "/de/tools" }, ...(catDe ? [{ name: cat, path: `/de/kategorien/${catDe.slug}` }] : []), { name: tool.name, path: `/de/tools/${tool.slug}` }]),
        { "@context": "https://schema.org", "@type": "SoftwareApplication", name: tool.name, url: tool.officialUrl, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: d.description, inLanguage: "de" },
        faqLd(faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/de/tools" className="hover:text-ink">Tools</Link> / {catDe ? <Link href={`/de/kategorien/${catDe.slug}`} className="hover:text-ink">{cat}</Link> : cat}</nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-2xl font-bold text-brand-700">{tool.name[0]}</span>
            <div>
              <h1 className="text-3xl font-extrabold">{tool.name}: Preise, Funktionen &amp; Alternativen</h1>
              <p className="text-slate-600">{d.tagline}</p>
            </div>
          </div>
          <h2 className="mt-10 text-xl font-bold">Was ist {tool.name}?</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-700">{d.description}</p>
          <PrerequisiteCallout slug={tool.slug} locale="de" />
          <dl className="mt-6 grid gap-4 rounded-2xl border border-slate-200 p-5 text-sm sm:grid-cols-3">
            <div><dt className="text-slate-500">Ideal für</dt><dd className="mt-1 font-medium">{d.bestFor.join(" · ")}</dd></div>
            <div><dt className="text-slate-500">Einstiegspreis</dt><dd className="mt-1 font-medium">{d.price ?? "Siehe offizielle Website"}</dd></div>
            <div><dt className="text-slate-500">Zuletzt geprüft</dt><dd className="mt-1 font-medium">{d.checkedAt ? datumDe(d.checkedAt) : "Noch nicht geprüft"}</dd></div>
          </dl>
          <h2 className="mt-8 text-xl font-bold">{tool.name} Preise</h2>
          <p className="mt-3 text-slate-700">{d.price ? <>{d.price}. <span className="text-slate-500">Am {datumDe(d.checkedAt!)} auf der offiziellen Website geprüft. Preise können sich ändern, prüfen Sie sie vor dem Kauf.</span></> : <>{tool.name} {d.pricingModel}. Aktuelle Preise finden Sie auf der offiziellen Website.</>}</p>
          {fees && feesDe && <>
            <h2 className="mt-8 text-xl font-bold">{tool.name} {fees.kind === "fees" ? "Gebühren" : "Tarife und Preise"} ({feesDe.region ?? fees.region})</h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="p-3 font-semibold">Leistung</th><th className="p-3 font-semibold">Preis</th></tr></thead>
                <tbody>{feesDe.rows.map((r) => <tr key={r.item} className="border-t border-slate-200"><td className="p-3 text-slate-700">{r.item}</td><td className="p-3 font-medium">{r.fee}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-slate-500">Von der <a href={feesDe.source ?? fees.source} target="_blank" rel="noopener nofollow" className="underline hover:text-ink">offiziellen Preisseite von {tool.name}</a>, geprüft am {datumDe(feesDe.checkedAt ?? fees.checkedAt)}. Preise unterscheiden sich je nach Land und können sich ändern; prüfen Sie sie vor der Anmeldung.</p>
          </>}

          <h2 className="mt-10 text-xl font-bold">Passt {tool.name} zu Ihnen?</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-emerald-50 p-5">
              <h3 className="font-semibold text-emerald-800">Gut geeignet für</h3>
              <ul className="mt-2 space-y-1 text-sm text-emerald-900">{d.bestFor.map((b) => <li key={b}>✓ {b}</li>)}</ul>
              {d.jobs.length > 0 && <>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-emerald-700">und Sie brauchen</p>
                <div className="mt-2 flex flex-wrap gap-1.5">{d.jobs.map((j) => <span key={j} className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-emerald-900">{j}</span>)}</div>
              </>}
            </div>
            <div className="rounded-2xl bg-amber-50 p-5">
              <h3 className="font-semibold text-amber-800">Achten Sie auf</h3>
              <ul className="mt-2 space-y-1 text-sm text-amber-900">{d.skipIf.map((b) => <li key={b}>⚠ {b}</li>)}</ul>
            </div>
          </div>

          {d.benefits.length > 0 && <>
            <h2 className="mt-8 text-xl font-bold">Was {tool.name} gut kann</h2>
            <ul className="mt-3 space-y-1.5 text-slate-700">{d.benefits.map((b) => <li key={b}>✓ {b}</li>)}</ul>
          </>}

          {d.pairs.length > 0 && <>
            <h2 className="mt-8 text-xl font-bold">Was nutzt man zusammen mit {tool.name}?</h2>
            <p className="mt-2 text-slate-600">{tool.name} erledigt eine Aufgabe. Diese Tools füllen die Lücke daneben.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {d.pairs.map(({ tool: t, purpose, tagline }) => (
                <Link key={t.slug} href={hasDe(t.slug) ? `/de/tools/${t.slug}` : `/tools/${t.slug}`} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
                  <p className="font-semibold">{t.name}{purpose && <span className="font-normal text-slate-500"> · für {purpose}</span>}</p>
                  {tagline && <p className="mt-1 text-sm text-slate-600">{tagline}</p>}
                </Link>
              ))}
            </div>
          </>}

          {d.integrations.length > 0 && <>
            <h2 className="mt-8 text-xl font-bold">Funktioniert {tool.name} mit Ihren Tools?</h2>
            <p className="mt-2 text-slate-600">{tool.name} verbindet sich mit diesen Tools, geprüft auf der offiziellen Website{p.verification.checkedAt ? ` (${datumDe(p.verification.checkedAt)})` : ""}:</p>
            <div className="mt-3 flex flex-wrap gap-2">{d.integrations.map((i) => <span key={i} className="chip border-slate-200">{i}</span>)}</div>
          </>}

          {mcpFor(tool.slug) && (() => { const m = mcpFor(tool.slug)!; return <>
            <h2 className="mt-8 text-xl font-bold">{tool.name} mit Claude, ChatGPT und anderen KI-Assistenten nutzen</h2>
            <p className="mt-2 text-slate-600">{tool.name} hat einen offiziellen MCP-Server, sodass ein KI-Assistent mit Ihrem {tool.name}-Konto arbeiten kann{m.clients.length ? ` (auf der Website genannt: ${m.clients.join(", ")})` : ""}. {m.plan.de}.</p>
            <p className="mt-2 text-sm"><a href={m.url} target="_blank" rel="noopener nofollow" className="font-semibold text-brand-700 underline">Offizielle MCP-Anleitung ↗</a> · <a href="/de/mcp" className="font-semibold text-brand-700 underline">Weitere MCP-fähige Business-Tools</a></p>
          </>; })()}
          <h2 className="mt-10 text-xl font-bold">Noch unsicher?</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <Link href={d.finderQuery ? `/de/finder?q=${encodeURIComponent(d.finderQuery)}` : "/de/finder"} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Passendes Tool finden</p>
              <p className="mt-1 font-semibold">Beschreiben Sie Ihre Situation, wir wählen das Tool →</p>
            </Link>
            {(d.guideDe ?? d.planDe) && (
              <Link href={(d.guideDe ?? d.planDe)!.href} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{d.guideDe ? "Ratgeber lesen" : "Schritt-für-Schritt-Plan"}</p>
                <p className="mt-1 font-semibold">{(d.guideDe ?? d.planDe)!.h1} →</p>
              </Link>
            )}
            {(hasAlt || comps[0]) && (
              <Link href={hasAlt ? `/de/alternativen/${tool.slug}` : `/de/vergleich/${comps[0].slug}`} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Vergleichen</p>
                <p className="mt-1 font-semibold">{hasAlt ? `Alternativen zu ${tool.name}` : `${tool.name} im direkten Vergleich`} →</p>
              </Link>
            )}
          </div>
          {comps.length > 1 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold">{tool.name} im Vergleich</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {comps.map((x) => <Link key={x.slug} href={`/de/vergleich/${x.slug}`} className="chip border-slate-200 hover:border-brand-500">{tool.name} vs {getTool(x.a === tool.slug ? x.b : x.a)!.name} →</Link>)}
            </div>
          </section>
        )}
        </article>
        <aside className="h-fit rounded-2xl border border-slate-200 p-6 lg:sticky lg:top-24">
          <p className="text-sm text-slate-500">Kategorie</p>
          <p className="font-semibold">{cat}</p>
          <AffiliateButton tool={tool} source={`de-tool-${tool.slug}`} label={`${d.ctaLabel} ↗`} className="btn-primary mt-6 w-full" />
          <CouponNote tool={tool} locale="de" />
          <Link href="/de/finder" className="btn-secondary mt-3 w-full">Meinen ganzen Plan erstellen</Link>
          <p className="mt-4 text-xs text-slate-400">Wir erhalten eventuell eine Provision, wenn Sie sich über unsere Links anmelden. <Link href="/de/affiliate-hinweis" className="underline">Mehr erfahren</Link>.</p>
        </aside>
      </div>

      {alternatives.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold">Die besten Alternativen zu {tool.name}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {alternatives.map((t) => (
              <Link key={t.slug} href={`/de/tools/${t.slug}`} className="card flex h-full flex-col gap-2">
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-slate-600">{toolTextDe[t.slug].tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <RelatedQuestions tools={[tool.slug]} locale="de" />
      <FaqSection title={`${tool.name}: häufige Fragen`} faqs={faqs} />
      <p className="mt-10 text-xs text-slate-500"><Link href={`/tools/${tool.slug}`} hrefLang="en" className="underline">English version</Link></p>
    </div>
  );
}
