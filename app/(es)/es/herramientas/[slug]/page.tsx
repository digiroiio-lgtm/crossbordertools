import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTool } from "@/data/tools";
import { toolTextEs } from "@/data/es/tool-text";
import { feeTablesEs } from "@/data/es/fee-tables";
import { feeTableFor } from "@/data/fee-tables";
import { comparisons } from "@/data/comparisons";
import { AffiliateButton } from "@/components/AffiliateButton";
import { CouponNote } from "@/components/CouponNote";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { companyCountry, profileOf } from "@/lib/match/score";
import { prettyIntegration } from "@/lib/tool-seo";
import { fechaEs, priceEs, REGION_ES } from "@/lib/es";
import { ES_COMPARISONS, ES_TOOLS, esGuideHref } from "@/lib/es-pages";
import { guidesEs } from "@/data/es/guides";
import { getGuide } from "@/data/guides";
import type { Faq } from "@/data/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ES_TOOLS.map((slug) => ({ slug }));

const load = (slug: string) => { const t = (ES_TOOLS as readonly string[]).includes(slug) ? getTool(slug) : undefined; const x = t && toolTextEs[slug]; return t && x ? { t, x } : null; };
const titleOf = (name: string) => [`${name}: precios, funciones y alternativas`, `${name}: precios y funciones`].find((s) => s.length <= 52) ?? name;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = load((await params).slug);
  if (!r) return {};
  const price = priceEs(r.t);
  const base = `${r.t.name}: ${r.x.tagline}.`;
  const description = [price ? `${r.t.name} precios: ${price}.` : "", `${base} Precios, ventajas, límites y alternativas, comprobados en la web oficial.`, base].find((d) => d && d.length <= 160) ?? base.slice(0, 157) + "…";
  return seo("es", { title: titleOf(r.t.name), description, alternates: { canonical: `/es/herramientas/${r.t.slug}` } });
}

export default async function HerramientaPage({ params }: Props) {
  const r = load((await params).slug);
  if (!r) notFound();
  const { t, x } = r;
  const p = profileOf(t);
  const price = priceEs(t);
  const fees = feeTableFor(t.slug);
  const feesEs = feeTablesEs[t.slug];
  const checked = p.verification.checkedAt;
  const countriesOk = p.verification.countries === "verified";
  const es = companyCountry(t, "ES"), mx = companyCountry(t, "MX");
  const verdict = (c: ReturnType<typeof companyCountry>) => (c.status === "accepts" ? "sí" : c.status === "blocked" && c.verified ? "no" : "sin confirmar");
  const guides = guidesEs.filter((g) => getGuide(g.en)?.tools.includes(t.slug));
  const comps = comparisons.filter((c) => (ES_COMPARISONS as readonly string[]).includes(c.slug) && (c.a === t.slug || c.b === t.slug));
  const alts = (ES_TOOLS as readonly string[]).filter((s) => s !== t.slug && getTool(s)?.category === t.category).slice(0, 4).map((s) => getTool(s)!);

  const faqs: Faq[] = [];
  if (price) faqs.push({ q: `¿Cuánto cuesta ${t.name}?`, a: `${price}. Comprobado en la web oficial${checked ? ` el ${fechaEs(checked)}` : ""}; los precios pueden cambiar.` });
  if (countriesOk) faqs.push({ q: `¿${t.name} acepta empresas registradas en España o México?`, a: `España: ${verdict(es)}. México: ${verdict(mx)}. Según las reglas por país publicadas en la web oficial de ${t.name}; el proveedor revisa igualmente cada solicitud.` });
  faqs.push(...(feesEs?.faqs ?? []));

  return (
    <div className="container-page py-12">
      <JsonLd locale="es" data={[
        breadcrumbLd([{ name: "Guías", path: "/es/mejores" }, { name: t.name, path: `/es/herramientas/${t.slug}` }]),
        { "@context": "https://schema.org", "@type": "SoftwareApplication", name: t.name, url: t.officialUrl, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: x.tagline, inLanguage: "es" },
        ...(faqs.length ? [faqLd(faqs)] : []),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/es/mejores" className="hover:text-ink">Guías</Link> / {t.name}</nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <article>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-2xl font-bold text-brand-700">{t.name[0]}</span>
            <div>
              <h1 className="text-3xl font-extrabold">{t.name}: precios, funciones y alternativas</h1>
              <p className="text-slate-600">{x.tagline}</p>
            </div>
          </div>
          <dl className="mt-8 grid gap-4 rounded-2xl border border-slate-200 p-5 text-sm sm:grid-cols-3">
            <div><dt className="text-slate-500">Ideal para</dt><dd className="mt-1 font-medium">{x.bestFor.join(" · ")}</dd></div>
            <div><dt className="text-slate-500">Precio de entrada</dt><dd className="mt-1 font-medium">{price ?? "Consulta la web oficial"}</dd></div>
            <div><dt className="text-slate-500">Última comprobación</dt><dd className="mt-1 font-medium">{checked ? fechaEs(checked) : "Aún sin verificar"}</dd></div>
          </dl>

          <h2 className="mt-8 text-xl font-bold">Precios de {t.name}</h2>
          <p className="mt-3 text-slate-700">{price ? <>{price}. <span className="text-slate-500">Comprobado en la web oficial{checked ? ` el ${fechaEs(checked)}` : ""}. Los precios pueden cambiar: confírmalos antes de contratar.</span></> : "Consulta los precios actuales en la web oficial."}</p>
          {fees && feesEs && <>
            <h2 className="mt-8 text-xl font-bold">{fees.kind === "fees" ? `Comisiones de ${t.name}` : `Planes y precios de ${t.name}`} ({fees.region === "UK" ? "Reino Unido" : fees.region === "US" ? "EE. UU." : fees.region})</h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600"><tr><th className="p-3 font-semibold">Concepto</th><th className="p-3 font-semibold">Precio</th></tr></thead>
                <tbody>{feesEs.rows.map((row) => <tr key={row.item} className="border-t border-slate-200"><td className="p-3 text-slate-700">{row.item}</td><td className="p-3 font-medium">{row.fee}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-slate-500">De la <a href={fees.source} target="_blank" rel="noopener nofollow" className="underline hover:text-ink">página oficial de precios de {t.name}</a>, comprobado el {fechaEs(fees.checkedAt)}. Los precios varían según el país y pueden cambiar.</p>
          </>}

          <h2 className="mt-8 text-xl font-bold">Lo que hace bien {t.name}</h2>
          <ul className="mt-3 space-y-2 text-slate-700">{x.benefits.map((b) => <li key={b}>✓ {b}</li>)}</ul>
          <h2 className="mt-8 text-xl font-bold">Límites a tener en cuenta</h2>
          <ul className="mt-3 space-y-2 text-slate-700">{x.limitations.map((l) => <li key={l}>– {l}</li>)}</ul>

          {countriesOk && <>
            <h2 className="mt-8 text-xl font-bold">¿Acepta empresas de España y México?</h2>
            <p className="mt-3 text-slate-700">España: <b>{verdict(es)}</b> · México: <b>{verdict(mx)}</b>{(p.notForCompaniesIn ?? []).length ? <> · No acepta empresas de: {(p.notForCompaniesIn ?? []).map((g) => REGION_ES[g]).join(", ")}</> : null}. <Link href="/es/cuentas-empresa" className="font-semibold text-brand-700 underline">Ver cuentas por país</Link></p>
          </>}

          {p.integrations.length > 0 && <>
            <h2 className="mt-8 text-xl font-bold">¿Funciona con tus herramientas?</h2>
            <div className="mt-3 flex flex-wrap gap-2">{p.integrations.map((i) => <span key={i} className="chip border-slate-200">{prettyIntegration(i)}</span>)}</div>
          </>}

          {faqs.length > 0 && <FaqSection title={`${t.name}: preguntas frecuentes`} faqs={faqs} />}
          <p className="mt-10 text-xs text-slate-500">Algunos enlaces son de afiliado: podemos recibir una comisión sin coste extra para ti; nunca cambia nuestras valoraciones. <Link href="/es/aviso-de-afiliados" className="underline">Aviso</Link> · <Link href={`/tools/${t.slug}`} hrefLang="en" className="underline">English version</Link></p>
        </article>
        <aside className="space-y-6">
          <div className="card">
            <AffiliateButton tool={t} source="es-tool" label={`${x.ctaLabel} ↗`} className="btn-primary w-full" />
          <CouponNote tool={t} locale="es" />
            <p className="mt-3 text-xs text-slate-500">Te lleva a la web oficial de {t.name}.</p>
          </div>
          {comps.length > 0 && <div className="card"><p className="font-semibold">Comparar {t.name}</p><ul className="mt-3 space-y-2 text-sm">{comps.map((c) => <li key={c.slug}><Link href={`/es/comparar/${c.slug}`} className="text-brand-700 underline">{getTool(c.a)!.name} vs {getTool(c.b)!.name}</Link></li>)}</ul></div>}
          {guides.length > 0 && <div className="card"><p className="font-semibold">Aparece en estas guías</p><ul className="mt-3 space-y-2 text-sm">{guides.map((g) => <li key={g.slug}><Link href={esGuideHref(g.en)} className="text-brand-700 underline">{g.h1}</Link></li>)}</ul></div>}
          {alts.length > 0 && <div className="card"><p className="font-semibold">Alternativas</p><ul className="mt-3 space-y-2 text-sm">{alts.map((a) => <li key={a.slug}><Link href={`/es/herramientas/${a.slug}`} className="text-brand-700 underline">{a.name}</Link></li>)}</ul></div>}
        </aside>
      </div>
    </div>
  );
}
