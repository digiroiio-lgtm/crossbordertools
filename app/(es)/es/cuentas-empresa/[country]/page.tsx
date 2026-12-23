import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COUNTRY_PAGES, countryData, type CountryRow } from "@/lib/country-pages";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { AffiliateButton } from "@/components/AffiliateButton";
import { ToolLogo } from "@/components/ToolLogo";
import { mesLabel } from "@/lib/es";
import { ES_COUNTRIES, esToolHref } from "@/lib/es-pages";
import { y } from "@/lib/compare-es";
import { site } from "@/lib/site";
import type { Faq } from "@/data/seo";

type Props = { params: Promise<{ country: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ES_COUNTRIES.map((c) => ({ country: c.slug }));

const find = (slug: string) => { const c = ES_COUNTRIES.find((x) => x.slug === slug); const meta = c && COUNTRY_PAGES.find((m) => m.region === c.region); return c && meta ? { c, meta } : null; };
const titleOf = (inX: string) => `Cuentas de empresa para sociedades ${inX}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = find((await params).country);
  if (!f) return {};
  const d = countryData(f.meta, "es");
  return seo("es", { title: titleOf(f.c.in), description: `${d.accepts.length} de ${d.total} proveedores de cuentas de empresa y pagos que seguimos aceptan empresas registradas ${f.c.in}. Comprobado en las webs oficiales.`, alternates: { canonical: `/es/cuentas-empresa/${f.c.slug}` } });
}

function Fuente({ r }: { r: CountryRow }) {
  return r.source ? <a href={r.source} target="_blank" rel="noopener nofollow" className="underline decoration-slate-300 underline-offset-2 hover:text-ink">fuente oficial</a> : null;
}

export default async function PaisPage({ params }: Props) {
  const f = find((await params).country);
  if (!f) notFound();
  const { c, meta } = f;
  const d = countryData(meta, "es");
  const path = `/es/cuentas-empresa/${c.slug}`;
  const names = (rs: CountryRow[]) => rs.map((r) => r.tool.name);
  const big = ["wise-business", "airwallex", "revolut-business"];
  const si = d.accepts.filter((r) => big.includes(r.tool.slug)).map((r) => r.tool.name);
  const no = d.rejects.filter((r) => big.includes(r.tool.slug)).map((r) => r.tool.name);
  const fecha = d.checkedAt ? mesLabel(d.checkedAt) : "";
  const respuesta = `${d.accepts.length} de ${d.total} proveedores de cuentas de empresa y pagos que seguimos aceptan empresas registradas ${c.in}${d.accepts.length ? `: ${y(names(d.accepts))}` : ""}. ${d.rejects.length ? `${d.rejects.length} no las aceptan, entre ellos ${y(names(d.rejects).slice(0, 4))}.` : ""} Comprobamos cada dato en la web oficial del proveedor${fecha ? ` (última revisión: ${fecha})` : ""}.`;
  const faqs: Faq[] = [
    { q: `¿Qué cuentas de empresa aceptan sociedades registradas ${c.in}?`, a: d.accepts.length ? `Según nuestra última revisión, ${y(names(d.accepts))} aceptan empresas registradas ${c.in}. Aun así, cada proveedor revisa el negocio, los titulares y la documentación antes de aprobar la cuenta.` : `Ninguno de los proveedores que seguimos confirma que acepte empresas ${c.in}.` },
    { q: `¿Puede una empresa ${c.in} usar Wise Business, Airwallex o Revolut Business?`, a: [si.length ? `${y(si)} ${si.length > 1 ? "aceptan" : "acepta"} empresas ${c.in}.` : "", no.length ? `${y(no)} no ${no.length > 1 ? "las aceptan" : "las acepta"}.` : ""].filter(Boolean).join(" ") || "No pudimos confirmarlo en las webs oficiales." },
    { q: "¿«Aceptada» significa que aprobarán mi cuenta?", a: "No. Estar en la lista de países del proveedor es solo el primer requisito. Los proveedores también revisan dónde viven los titulares, a qué se dedica la empresa y qué documentos tiene. La decisión siempre es suya." },
  ];
  if (d.formation.length) faqs.push({ q: `¿Puedo crear una LLC en EE. UU. desde ${c.name}?`, a: `${y(names(d.formation))} aceptan fundadores que viven ${c.in}, según sus restricciones por país publicadas. Una empresa en EE. UU. abre más opciones de cuenta, pero cada banco y proveedor de pagos revisa la solicitud.` });

  return (
    <div className="container-page py-12">
      <JsonLd locale="es" data={[
        breadcrumbLd([{ name: "Cuentas por país", path: "/es/cuentas-empresa" }, { name: c.name, path }]),
        faqLd(faqs),
        { "@context": "https://schema.org", "@type": "ItemList", name: titleOf(c.in), itemListElement: d.accepts.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.tool.name, url: `${site.url}${esToolHref(r.tool.slug)}` })) },
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/es/cuentas-empresa" className="hover:text-ink">Cuentas por país</Link> / {c.name}</nav>
      <h1 className="mt-4 max-w-3xl text-3xl font-extrabold">{c.flag} Cuentas de empresa que aceptan sociedades {c.in}</h1>
      <p className="mt-2 text-sm text-slate-500">{fecha && <>Última revisión: {fecha} · </>}Basado en las webs oficiales de cada proveedor</p>
      <div className="mt-6 max-w-3xl rounded-2xl border border-brand-100 bg-brand-50 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Respuesta corta</p>
        <p className="mt-2 text-lg leading-relaxed text-slate-800">{respuesta}</p>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Proveedores que aceptan empresas {c.in}</h2>
        <p className="mt-3 max-w-3xl text-slate-700">Estos proveedores incluyen {c.name} como país admitido para la empresa que se registra. Están ordenados por Tool Match Score para una cuenta de empresa que también recibe pagos internacionales; las comisiones nunca cuentan. Solo mostramos precios verificados en la web oficial.</p>
        {d.accepts.length ? (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {d.accepts.map((r) => (
              <li key={r.tool.slug} className="card flex flex-col">
                <div className="flex items-center gap-3">
                  <ToolLogo slug={r.tool.slug} name={r.tool.name} size={40} />
                  <div>
                    <h3 className="font-bold"><Link href={esToolHref(r.tool.slug)} className="hover:underline">{r.tool.name}</Link></h3>
                    {r.score !== undefined && <p className="text-xs text-slate-500">Tool Match Score {r.score}/100</p>}
                  </div>
                </div>
                {r.jobs.length > 0 && <p className="mt-3 text-sm text-slate-600">{r.jobs.join(" · ")}</p>}
                {r.price && <p className="mt-2 text-sm text-slate-700"><span className="font-semibold">Precio:</span> {r.price}</p>}
                <p className="mt-2 text-xs text-slate-500">Acepta empresas {c.in}{r.checkedAt ? ` · comprobado en ${mesLabel(r.checkedAt)}` : ""} · <Fuente r={r} /></p>
                <div className="mt-auto pt-4"><AffiliateButton tool={r.tool} source={`es-pais-${c.slug}`} label={`Ver ${r.tool.name} →`} className="btn-primary !py-2 text-sm" /></div>
              </li>
            ))}
          </ul>
        ) : <p className="mt-4 text-slate-700">Ninguno de los proveedores que seguimos confirma empresas {c.in}.</p>}
      </section>

      {d.rejects.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Proveedores que no aceptan empresas {c.in}</h2>
          <ul className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
            {d.rejects.map((r) => <li key={r.tool.slug} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"><span className="font-semibold">{r.tool.name}</span><span className="text-slate-500">No disponible{r.checkedAt ? ` · comprobado en ${mesLabel(r.checkedAt)}` : ""}{r.source ? " · " : ""}<Fuente r={r} /></span></li>)}
          </ul>
        </section>
      )}

      {d.unverified.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Aún sin confirmar para {c.name}</h2>
          <p className="mt-3 text-slate-700">No pudimos confirmar estos proveedores para empresas {c.in} en sus webs oficiales, así que no los contamos como opción: {y(names(d.unverified))}. Revisa la web del proveedor antes de solicitar.</p>
        </section>
      )}

      {d.formation.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-bold">Crear una empresa en EE. UU.</h2>
          <p className="mt-3 text-slate-700">Algunos fundadores crean una LLC en EE. UU. para llegar a clientes, plataformas y medios de pago estadounidenses. {y(names(d.formation))} aceptan fundadores que viven {c.in}, según sus restricciones por país publicadas. Crear la empresa no garantiza una cuenta bancaria o de pagos.</p>
          <ul className="mt-4 space-y-2 text-sm">{d.formation.map((r) => <li key={r.tool.slug}><Link href={esToolHref(r.tool.slug)} className="font-semibold text-brand-700 hover:underline">{r.tool.name}</Link>{r.price ? ` · ${r.price}` : ""}</li>)}</ul>
        </section>
      )}

      <div className="mt-12 max-w-3xl"><FaqSection title="Preguntas frecuentes" faqs={faqs} /></div>
      <p className="mt-10 max-w-3xl text-xs text-slate-500">Otros países: {ES_COUNTRIES.filter((x) => x.slug !== c.slug).map((x) => <Link key={x.slug} href={`/es/cuentas-empresa/${x.slug}`} className="underline hover:text-ink">{x.name}</Link>)} · <Link href={`/business-accounts/${c.enSlug}`} hrefLang="en" className="underline">English version</Link></p>
    </div>
  );
}
