import { site } from "@/lib/site";
import type { Faq } from "@/data/seo";

/** Structured data for search engines and AI answer engines. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  // Escape "<" so the JSON can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const faqLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
});

export function FaqSection({ title, faqs, intro }: { title: string; faqs: Faq[]; intro?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold">{title}</h2>
      {intro && <p className="mt-3 max-w-3xl text-slate-700">{intro}</p>}
      <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200">
        {faqs.map((f) => (
          <div key={f.q} className="p-5">
            <h3 className="font-semibold">{f.q}</h3>
            <p className="mt-2 text-slate-700">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
