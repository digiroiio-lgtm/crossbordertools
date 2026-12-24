import { HubFaqs } from "@/components/HubFaqs";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { COUNTRY_PAGES, countryData } from "@/lib/country-pages";
import { JsonLd } from "@/components/seo/JsonLd";
import { ES_COUNTRIES } from "@/lib/es-pages";
import { REGION_ES } from "@/lib/es";

export const metadata: Metadata = seo("es", {
  title: "Cuentas de empresa por país: quién te acepta",
  description: "Qué cuentas de empresa y proveedores de pago aceptan empresas registradas en tu país. Comprobado país por país en las webs oficiales de cada proveedor.",
  alternates: { canonical: "/es/cuentas-empresa" },
});

export default function CuentasIndex() {
  const es = ES_COUNTRIES.map((c) => ({ c, d: countryData(COUNTRY_PAGES.find((m) => m.region === c.region)!, "es") }));
  const others = COUNTRY_PAGES.filter((m) => !ES_COUNTRIES.some((c) => c.region === m.region));
  return (
    <div className="container-page py-12">
      <JsonLd locale="es" crumbs={[{ name: "Cuentas por país", path: "/es/cuentas-empresa" }]} pageType="CollectionPage" />
      <h1 className="text-3xl font-extrabold">Cuentas de empresa por país</h1>
      <p className="mt-3 max-w-3xl text-slate-700">La mayoría de proveedores de cuentas de empresa y pagos solo aceptan empresas registradas en ciertos países. Elige el país donde está registrada tu empresa para ver qué proveedores la aceptan, cuáles no y cuáles no pudimos confirmar. Cada respuesta sale de la página oficial de requisitos del proveedor, con la fecha de comprobación.</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {es.map(({ c, d }) => (
          <li key={c.slug}><Link href={`/es/cuentas-empresa/${c.slug}`} className="card block hover:border-brand-500"><p className="font-bold">{c.flag} {c.name}</p><p className="mt-1 text-sm text-slate-600">{d.accepts.length} de {d.total} proveedores aceptan · {d.rejects.length} no</p></Link></li>
        ))}
      </ul>
      <section className="mt-12 max-w-3xl">
        <h2 className="text-xl font-bold">Otros países (en inglés)</h2>
        <p className="mt-2 text-slate-700">{others.map((m, i) => <span key={m.enSlug}>{i ? " · " : ""}<Link href={`/business-accounts/${m.enSlug}`} hrefLang="en" className="underline">{REGION_ES[m.region]}</Link></span>)}</p>
      </section>
      <section className="mt-12 max-w-3xl">
        <h2 className="text-xl font-bold">Comparativas</h2>
        <p className="mt-2 text-slate-700"><Link href="/es/comparar/airwallex-vs-wise" className="underline">Airwallex vs Wise</Link> · <Link href="/es/comparar/airwallex-vs-payoneer" className="underline">Airwallex vs Payoneer</Link> · <Link href="/es/comparar/wise-vs-payoneer" className="underline">Wise vs Payoneer</Link> · <Link href="/es/mejores/cuenta-bancaria-empresa-no-residentes" className="underline">Cuentas para no residentes</Link></p>
      </section>
      <HubFaqs hub="accounts" locale="es" />
    </div>
  );
}
