import type { ReactNode } from "react";
import { site } from "@/lib/site";

/** Shared layout for legal and company pages: H1, last-updated line, readable prose. */
export function LegalPage({ title, intro, children, locale = "en" }: { title: string; intro?: ReactNode; children: ReactNode; locale?: "en" | "de" | "es" }) {
  const updated = new Date(site.legal.updated).toLocaleDateString(locale === "de" ? "de-DE" : locale === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">{locale === "de" ? "Zuletzt aktualisiert" : locale === "es" ? "Última actualización" : "Last updated"}: {updated}</p>
      {intro && <div className="mt-6 text-lg leading-relaxed text-slate-700">{intro}</div>}
      <div className="legal mt-6 space-y-4 leading-relaxed text-slate-700">{children}</div>
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="pt-6 text-xl font-bold text-ink">{children}</h2>;
}

/** "YourGrowthTools is operated by X, Y" — the operator line every legal page repeats. */
export function Operator({ locale = "en" }: { locale?: "en" | "de" | "es" }) {
  const { entity, address, email } = site.legal;
  if (locale === "es") {
    if (!entity) return <p>{site.name} ({site.domain}) es un comparador independiente de software para empresas («nosotros»). Puedes escribirnos a <a className="text-brand-500 underline" href={`mailto:${email}`}>{email}</a>.</p>;
    return <p>{site.name} ({site.domain}) está operado por <strong>{entity}</strong>{address ? <>, {address}</> : null} («nosotros»). Puedes escribirnos a <a className="text-brand-500 underline" href={`mailto:${email}`}>{email}</a>.</p>;
  }
  if (locale === "de") {
    if (!entity) return <p>{site.name} ({site.domain}) ist ein unabhängiges Vergleichsportal für Business-Software („wir“, „uns“). Sie erreichen uns unter <a className="text-brand-500 underline" href={`mailto:${email}`}>{email}</a>.</p>;
    return <p>{site.name} ({site.domain}) wird betrieben von <strong>{entity}</strong>{address ? <>, {address}</> : null} („wir“, „uns“). Sie erreichen uns unter <a className="text-brand-500 underline" href={`mailto:${email}`}>{email}</a>.</p>;
  }
  if (!entity) return <p>{site.name} ({site.domain}) is an independent business software comparison site (&quot;we&quot;, &quot;us&quot;). You can reach us at <a className="text-brand-500 underline" href={`mailto:${email}`}>{email}</a>.</p>;
  return (
    <p>
      {site.name} ({site.domain}) is operated by <strong>{entity}</strong>{address ? <>, {address}</> : null} (&quot;we&quot;, &quot;us&quot;). You can reach us at{" "}
      <a className="text-brand-500 underline" href={`mailto:${email}`}>{email}</a>.
    </p>
  );
}

export const Mail = () => <a className="text-brand-500 underline" href={`mailto:${site.legal.email}`}>{site.legal.email}</a>;
