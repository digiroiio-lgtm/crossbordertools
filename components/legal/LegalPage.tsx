import type { ReactNode } from "react";
import { site } from "@/lib/site";

/** Shared layout for legal and company pages: H1, last-updated line, readable prose. */
export function LegalPage({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  const updated = new Date(site.legal.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
      {intro && <div className="mt-6 text-lg leading-relaxed text-slate-700">{intro}</div>}
      <div className="legal mt-6 space-y-4 leading-relaxed text-slate-700">{children}</div>
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="pt-6 text-xl font-bold text-ink">{children}</h2>;
}

/** "YourGrowthTools is operated by X, Y" — the operator line every legal page repeats. */
export function Operator() {
  const { entity, address, email } = site.legal;
  if (!entity) return <p>{site.name} ({site.domain}) is an independent business software comparison site (&quot;we&quot;, &quot;us&quot;). You can reach us at <a className="text-brand-500 underline" href={`mailto:${email}`}>{email}</a>.</p>;
  return (
    <p>
      {site.name} ({site.domain}) is operated by <strong>{entity}</strong>{address ? <>, {address}</> : null} (&quot;we&quot;, &quot;us&quot;). You can reach us at{" "}
      <a className="text-brand-500 underline" href={`mailto:${email}`}>{email}</a>.
    </p>
  );
}

export const Mail = () => <a className="text-brand-500 underline" href={`mailto:${site.legal.email}`}>{site.legal.email}</a>;
