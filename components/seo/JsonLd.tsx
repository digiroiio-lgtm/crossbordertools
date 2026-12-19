import { site } from "@/lib/site";
import type { Faq } from "@/data/seo";
import type { Locale } from "@/lib/seo/meta";
import { pageSchema, type Crumb, type PageSchemaInput } from "@/lib/seo/schema";

type LdNode = Record<string, unknown>;

/**
 * Structured data for search engines and AI answer engines. With `locale` and `path` the page's
 * nodes are wrapped into one linked @graph (Organization, WebSite, WebPage, BreadcrumbList) by
 * pageSchema(), so every page gets the same, complete structure.
 */
export function JsonLd({ data = [], locale, path, crumbs, title, description, pageType, home, datePublished }: {
  data?: LdNode | LdNode[];
  locale?: Locale; path?: string; crumbs?: Crumb[]; title?: string; description?: string;
  pageType?: PageSchemaInput["pageType"]; home?: boolean; datePublished?: string;
}) {
  const list = Array.isArray(data) ? data : [data];
  const trail = crumbs ?? crumbsFrom(list);
  // A page's own URL is the last step of its trail unless given.
  const own = path ?? trail?.at(-1)?.path;
  const out = locale && own !== undefined ? pageSchema({ locale, path: own, title, description, crumbs: trail, pageType, home, datePublished, extra: list }) : data;
  // Escape "<" so the JSON can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(out).replace(/</g, "\\u003c") }} />;
}

/** Reads a trail back out of a breadcrumbLd() node a page already passes. */
function crumbsFrom(list: LdNode[]): Crumb[] | undefined {
  const b = list.find((n) => n["@type"] === "BreadcrumbList") as { itemListElement?: { name: string; item: string }[] } | undefined;
  return b?.itemListElement?.map((it) => ({ name: it.name, path: it.item.replace(site.url, "") }));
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
