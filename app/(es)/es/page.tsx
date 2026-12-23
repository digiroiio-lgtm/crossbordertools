import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { guidesEs } from "@/data/es/guides";
import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import type { Faq } from "@/data/seo";
import { tools } from "@/data/tools";
import { profileOf } from "@/lib/match/score";
import { ES_COUNTRIES, ES_COMPARISONS, ES_TOOLS } from "@/lib/es-pages";
import { getTool } from "@/data/tools";
import { getComparison } from "@/data/comparisons";
import { toolTextEs } from "@/data/es/tool-text";

export const metadata: Metadata = seo("es", {
  title: { absolute: "Software para empresas comparado y elegido para ti | YourGrowthTools" },
  description: "Comparativas independientes de cuentas de empresa, pagos internacionales, facturación, contabilidad e impuestos, con precios verificados. Gratis.",
  alternates: { canonical: "/es" },
});

const faqs: Faq[] = [
  { q: "¿Cómo elige YourGrowthTools las herramientas que recomienda?", a: "Cada herramienta recibe un Tool Match Score de 100 puntos: necesidad principal (30), presupuesto (15), país y mercado (15), funciones (10), tamaño de empresa (10), integraciones (5), facilidad de puesta en marcha (5), escalabilidad (5) y soporte (5). No recomendamos herramientas que, de forma comprobada, no aceptan empresas de tu país." },
  { q: "¿Las comisiones de afiliado influyen en el ranking?", a: "No. Podemos recibir una comisión si te registras a través de algunos enlaces, pero las comisiones nunca entran en el Tool Match Score ni en el orden. El código de puntuación no lee datos de comisiones, y una prueba automática lo comprueba en cada publicación." },
  { q: "¿Cómo comprobáis precios y funciones?", a: "Comprobamos precios, países admitidos e integraciones en la web oficial de cada proveedor y mostramos la fecha junto al precio. Si un precio no está publicado o aún no lo hemos comprobado, lo decimos en lugar de suponerlo." },
  { q: "¿YourGrowthTools es gratis?", a: "Sí. Las guías y comparativas son gratuitas y no necesitas cuenta. Algunos proveedores nos pagan una comisión cuando alguien se registra a través de nuestro enlace; ese pago nunca cambia la valoración ni la posición de una herramienta." },
];

export default function InicioEs() {
  const verified = tools.filter((t) => profileOf(t).verification.pricing === "verified").length;
  return (
    <>
      <JsonLd locale="es" path="/es" home data={[faqLd(faqs)]} />
      <section className="container-page py-14">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-700">Comparador independiente</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">Software para empresas, comparado y elegido para ti</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-700">Cuentas de empresa, pagos internacionales, facturación, contabilidad e impuestos: comparamos {verified} herramientas con precios y reglas por país comprobados en las webs oficiales. Las comisiones nunca cambian el ranking.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/es/mejores" className="btn-primary">Ver las guías →</Link>
          <Link href="/es/cuentas-empresa" className="btn-secondary">¿Qué cuentas aceptan a mi empresa?</Link>
        </div>
      </section>

      <section className="container-page">
        <h2 className="text-2xl font-bold">Guías populares</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guidesEs.map((g) => <Link key={g.slug} href={`/es/mejores/${g.slug}`} className="card"><h3 className="font-semibold">{g.h1}</h3><p className="mt-2 text-sm text-slate-600">{g.description}</p></Link>)}
        </div>
      </section>

      <section className="container-page mt-14">
        <h2 className="text-2xl font-bold">Cuentas de empresa por país</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {ES_COUNTRIES.map((c) => <Link key={c.slug} href={`/es/cuentas-empresa/${c.slug}`} className="card"><p className="font-semibold">{c.flag} Cuentas para empresas {c.in}</p><p className="mt-1 text-sm text-slate-600">Quién acepta empresas registradas {c.in}, comprobado en las webs oficiales.</p></Link>)}
        </div>
      </section>

      <section className="container-page mt-14">
        <h2 className="text-2xl font-bold">Herramientas analizadas</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ES_TOOLS.map((s) => { const t = getTool(s)!; return <Link key={s} href={`/es/herramientas/${s}`} className="card"><p className="font-semibold">{t.name}</p><p className="mt-1 text-sm text-slate-600">{toolTextEs[s]?.tagline}</p></Link>; })}
        </div>
        <p className="mt-6 text-sm text-slate-600">Comparativas: {ES_COMPARISONS.map((s, i) => { const c = getComparison(s)!; const a = getTool(c.a)!.name, b = getTool(c.b)!.name; return <span key={s}>{i ? " · " : ""}<Link href={`/es/comparar/${s}`} className="underline">{a} vs {b}</Link></span>; })}</p>
      </section>

      <div className="container-page"><FaqSection title="Preguntas frecuentes" faqs={faqs} /></div>
    </>
  );
}
