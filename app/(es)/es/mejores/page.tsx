import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { guidesEs } from "@/data/es/guides";

export const metadata: Metadata = seo("es", {
  title: "Las mejores herramientas para empresas: guías",
  description: "Guías independientes de cuentas de empresa, pagos internacionales, facturación, contabilidad, impuestos y email marketing, con precios verificados.",
  alternates: { canonical: "/es/mejores" },
});

export default function MejoresIndex() {
  return (
    <>
      <JsonLd locale="es" crumbs={[{ name: "Guías", path: "/es/mejores" }]} pageType="CollectionPage" />
      <div className="container-page py-12">
        <h1 className="text-3xl font-extrabold">Las mejores herramientas para empresas</h1>
        <p className="mt-3 max-w-2xl text-slate-600">Cada guía compara herramientas con el mismo Tool Match Score, con precios y reglas por país tomados de las webs oficiales. Las comisiones nunca influyen en el ranking.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {guidesEs.map((g) => (
            <Link key={g.slug} href={`/es/mejores/${g.slug}`} className="card">
              <h2 className="font-semibold">{g.h1}</h2>
              <p className="mt-2 text-sm text-slate-600">{g.description}</p>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-sm text-slate-500">¿Buscas otra categoría? Tenemos más guías <Link href="/best" hrefLang="en" className="underline">en inglés</Link>.</p>
      </div>
    </>
  );
}
