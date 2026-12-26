import { localizedToolUrl } from "@/lib/seo/schema";
import { GuidePriceTable } from "@/components/GuidePriceTable";
import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guidesEs, getGuideEs } from "@/data/es/guides";
import { getGuide } from "@/data/guides";
import { listYear, rankGuide } from "@/lib/guides";
import { AffiliateButton } from "@/components/AffiliateButton";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { profileOf } from "@/lib/match/score";
import { bestForEs, mesLabel, priceEs, REGION_ES, yearTitleEs } from "@/lib/es";
import { esToolHref } from "@/lib/es-pages";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guidesEs.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getGuideEs((await params).slug);
  const en = d && getGuide(d.en);
  if (!d || !en) return {};
  return seo("es", { title: yearTitleEs(d.title, listYear(en.reviewedAt)), description: d.description, alternates: { canonical: `/es/mejores/${d.slug}` } });
}

export default async function GuiaPage({ params }: Props) {
  const d = getGuideEs((await params).slug);
  const en = d && getGuide(d.en);
  if (!d || !en) notFound();
  const ranked = rankGuide(en);
  const year = listYear(en.reviewedAt);
  return (
    <div className="container-page py-12">
      <JsonLd locale="es" data={[
        breadcrumbLd([{ name: "Guías", path: "/es/mejores" }, { name: d.h1, path: `/es/mejores/${d.slug}` }]),
        { "@context": "https://schema.org", "@type": "ItemList", name: d.h1, inLanguage: "es",
          itemListElement: ranked.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.tool.name, url: localizedToolUrl(m.tool.slug, "es") })) },
        faqLd(d.faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/es/mejores" className="hover:text-ink">Guías</Link> / {d.title}</nav>
      <h1 className="mt-4 text-3xl font-extrabold">{d.h1}{year ? ` (${year})` : ""}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{d.intro}</p>
      <p className="mt-2 text-sm text-slate-500">Última revisión: {mesLabel(en.reviewedAt)} · Precios, funciones y países comprobados en las webs oficiales</p>

      {d.eligibilityCta && (
        <p className="mt-6 rounded-2xl border border-lime-300 bg-lime-50 p-4 text-sm"><b>Comprobación gratuita:</b> <Link href="/es/cuentas-empresa" className="font-semibold text-brand-700 underline">¿Qué cuentas aceptan empresas de tu país? →</Link></p>
      )}

      {d.priceTable && <GuidePriceTable t={d.priceTable} toolHref={esToolHref} />}

      <h2 className="mt-10 text-2xl font-bold">Nuestro ranking</h2>
      <p className="mt-1 text-sm text-slate-500">Ordenado por Tool Match Score (0–100). Las comisiones de afiliado nunca cambian el orden.</p>
      <ol className="mt-6 grid gap-4">
        {ranked.map((m, i) => {
          const bf = bestForEs(m.tool.slug);
          const price = m.pricingVerified ? priceEs(m.tool) : undefined;
          const p = profileOf(m.tool);
          const blocked = p.verification.countries === "verified" ? p.notForCompaniesIn ?? [] : [];
          return (
            <li key={m.tool.slug} id={m.tool.slug} className="card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Puesto {i + 1}</p>
                  <h3 className="text-xl font-bold">{m.tool.name}</h3>
                </div>
                <p className="rounded-xl bg-navy-800 px-3 py-1.5 text-sm font-bold text-white">{m.score.total}/100</p>
              </div>
              {bf && <p className="mt-3 text-sm"><b>Ideal para:</b> {bf.join(" · ")}</p>}
              <p className="mt-1 text-sm"><b>Precio:</b> {price ?? "Aún sin verificar: consulta la web oficial"}</p>
              {blocked.length > 0 && <p className="mt-1 text-sm text-rose-700"><b>No disponible para empresas de:</b> {blocked.map((r) => REGION_ES[r]).join(", ")}</p>}
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <AffiliateButton tool={m.tool} source={`es-best-${d.slug}`} label={`Visitar ${m.tool.name} →`} className="btn-primary !py-2" />
                <Link href={esToolHref(m.tool.slug)} hrefLang={esToolHref(m.tool.slug).startsWith("/es") ? undefined : "en"} className="text-sm text-slate-600 underline">Detalles</Link>
              </div>
            </li>
          );
        })}
      </ol>

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">Cómo elegir la herramienta adecuada</h2>
        <ol className="mt-4 space-y-4">
          {d.howToChoose.map((h, i) => (
            <li key={h.title} className="card"><p className="font-semibold">{i + 1}. {h.title}</p><p className="mt-1 text-slate-700">{h.text}</p></li>
          ))}
        </ol>
      </section>

      <FaqSection title="Preguntas frecuentes" faqs={d.faqs} />
      <p className="mt-10 text-xs text-slate-500">Algunos enlaces son de afiliado: podemos recibir una comisión sin coste extra para ti. <Link href="/es/aviso-de-afiliados" className="underline">Aviso</Link> · <Link href={`/best/${en.slug}`} hrefLang="en" className="underline">English version</Link></p>
    </div>
  );
}
