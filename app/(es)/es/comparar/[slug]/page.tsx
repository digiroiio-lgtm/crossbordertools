import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getComparison } from "@/data/comparisons";
import { buildComparisonEs, type SideEs } from "@/lib/compare-es";
import { toolTextEs } from "@/data/es/tool-text";
import { bestForEs } from "@/lib/es";
import { ES_COMPARISONS, esToolHref } from "@/lib/es-pages";
import { AffiliateButton } from "@/components/AffiliateButton";
import { breadcrumbLd, FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ES_COMPARISONS.map((slug) => ({ slug }));

const view = (slug: string) => { const c = (ES_COMPARISONS as readonly string[]).includes(slug) ? getComparison(slug) : undefined; return c ? buildComparisonEs(c) : null; };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const v = view(slug);
  if (!v) return {};
  return seo("es", { title: v.title, description: v.description, alternates: { canonical: `/es/comparar/${slug}` } });
}

function ChooseCard({ s, slug }: { s: SideEs; slug: string }) {
  const bf = bestForEs(s.tool.slug);
  return (
    <div className="card">
      <h3 className="text-lg font-bold">Elige {s.tool.name} si…</h3>
      <ul className="mt-3 space-y-2 text-slate-700">
        {s.reasons.map((r) => <li key={r}>✓ {cap(r)}</li>)}
        {bf && <li className="text-slate-500">Ideal para: {bf.join(" · ")}</li>}
      </ul>
      <AffiliateButton tool={s.tool} source={`es-compare-${slug}`} label={`${toolTextEs[s.tool.slug]?.ctaLabel ?? `Ir a ${s.tool.name}`} ↗`} className="btn-primary mt-5 w-full" />
      <Link href={esToolHref(s.tool.slug)} className="mt-3 block text-center text-sm font-semibold text-brand-700">{s.tool.name}: precios y detalles →</Link>
    </div>
  );
}

export default async function CompararPage({ params }: Props) {
  const { slug } = await params;
  const v = view(slug);
  if (!v) notFound();
  const { a, b } = v;
  return (
    <div className="container-page py-12">
      <JsonLd locale="es" data={[
        breadcrumbLd([{ name: "Cuentas por país", path: "/es/cuentas-empresa" }, { name: `${a.tool.name} vs ${b.tool.name}`, path: `/es/comparar/${slug}` }]),
        faqLd(v.faqs),
      ]} />
      <nav className="text-sm text-slate-500"><Link href="/es/cuentas-empresa" className="hover:text-ink">Cuentas por país</Link> / {a.tool.name} vs {b.tool.name}</nav>
      <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{v.h1}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">{v.verdict}</p>

      <h2 className="mt-12 text-2xl font-bold">{a.tool.name} vs {b.tool.name} de un vistazo</h2>
      <p className="mt-3 text-xs font-semibold text-slate-500 sm:hidden">Desliza para comparar →</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm sm:min-w-[640px]">
          <thead className="bg-slate-50"><tr><th className="sticky left-0 z-10 w-28 bg-slate-50 p-4 text-slate-500 sm:w-1/4"></th><th className="min-w-[11rem] p-4">{a.tool.name}</th><th className="min-w-[11rem] p-4">{b.tool.name}</th></tr></thead>
          <tbody>
            {v.rows.map((r) => (
              <tr key={r.label} className="border-t border-slate-100 align-top">
                <th className="sticky left-0 z-10 bg-white p-4 font-medium text-slate-500">{r.label}</th><td className="p-4 text-slate-700">{r.a}</td><td className="p-4 text-slate-700">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 text-2xl font-bold">Qué cubre cada una</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50"><tr><th className="p-4 text-slate-500">Tarea</th><th className="p-4 text-center">{a.tool.name}</th><th className="p-4 text-center">{b.tool.name}</th></tr></thead>
          <tbody>{v.coverage.map((r) => <tr key={r.label} className="border-t border-slate-100"><td className="p-4">{r.label}</td><td className="p-4 text-center">{r.a ? "✓" : "—"}</td><td className="p-4 text-center">{r.b ? "✓" : "—"}</td></tr>)}</tbody>
        </table>
      </div>

      <h2 className="mt-12 text-2xl font-bold">{a.tool.name} o {b.tool.name}: ¿cuál elegir?</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2"><ChooseCard s={a} slug={slug} /><ChooseCard s={b} slug={slug} /></div>

      <div className="mt-8 rounded-2xl bg-brand-50 p-6">
        <p className="font-semibold">¿Qué cuentas aceptan empresas de tu país?</p>
        <p className="mt-1 text-slate-700">Lo comprobamos país por país en las webs oficiales de cada proveedor.</p>
        <div className="mt-4 flex flex-wrap gap-3"><Link href="/es/cuentas-empresa/espana" className="btn-primary !py-2">España</Link><Link href="/es/cuentas-empresa/mexico" className="btn-secondary !py-2">México</Link></div>
      </div>

      <FaqSection title={`${a.tool.name} vs ${b.tool.name}: preguntas frecuentes`} faqs={v.faqs} />

      <p className="mt-10 text-xs text-slate-500">
        Fuentes: {[...a.sources, ...b.sources].map((u, i) => <span key={u}>{i ? ", " : ""}<a href={u} target="_blank" rel="nofollow noopener" title={u} className="underline">{new URL(u).hostname.replace(/^www\./, "")} ({i + 1})</a></span>)}.
        Podemos recibir una comisión si te registras a través de nuestros enlaces; eso nunca cambia nuestras comparativas. <Link href="/es/aviso-de-afiliados" className="underline">Aviso de afiliados</Link> · <Link href={`/compare/${slug}`} hrefLang="en" className="underline">English version</Link>.
      </p>
    </div>
  );
}
