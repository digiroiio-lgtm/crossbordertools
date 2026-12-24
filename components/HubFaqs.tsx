import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import { HUB_FAQS } from "@/data/hub-faqs";

/** Hub-page explainer: optional intro plus FAQs, with FAQPage structured data. */
export function HubFaqs({ hub, locale }: { hub: keyof typeof HUB_FAQS; locale: "en" | "de" | "es" }) {
  const h = HUB_FAQS[hub][locale];
  if (!h) return null;
  return (
    <div className="max-w-3xl">
      <JsonLd data={faqLd(h.faqs)} />
      {h.intro && <p className="mt-10 text-slate-700">{h.intro}</p>}
      <FaqSection title={h.title} faqs={h.faqs} />
    </div>
  );
}
