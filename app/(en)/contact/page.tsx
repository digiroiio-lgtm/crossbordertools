import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = seo("en", {
  title: "Contact",
  description: "Contact YourGrowthTools about corrections, software listings, partnerships or your personal data.",
  alternates: { canonical: "/contact", languages: { en: "/contact", de: "/de/kontakt", "x-default": "/contact" } },
});

export default function Contact() {
  const { entity, address } = site.legal;
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Contact", path: "/contact" }]} pageType="ContactPage" />
    <LegalPage title="Contact us" intro={<p>Send us a message below or email <Mail />. We&apos;ll reply within two working days.</p>}>
      <ContactForm />
      <H2>What to contact us about</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><strong>Corrections:</strong> a price, country rule or feature that has changed. Please include the page link.</li>
        <li><strong>Software providers:</strong> listing requests, updated pricing or partnership and affiliate programmes. Listings and rankings can&apos;t be bought. See <Link className="text-brand-500 underline" href="/partners">information for partners</Link>.</li>
        <li><strong>Your data:</strong> access or deletion requests under our <Link className="text-brand-500 underline" href="/privacy">privacy policy</Link>.</li>
      </ul>

      <H2>Company details</H2>
      <p>{entity ? <>{site.name} is operated by {entity}{address ? <>, {address}</> : null}.<br /></> : null}Email: <Mail /><br />Website: {site.url}</p>
    </LegalPage>
    </>
  );
}
