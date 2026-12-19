import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/data/tools";
import { categories } from "@/data/categories";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("en", {
  title: "For Software Partners & Affiliate Managers",
  description: "How YourGrowthTools promotes partner software, the traffic sources we use and never use, and our compliance commitments for affiliate programmes.",
  alternates: { canonical: "/partners" },
});

export default function Partners() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "For software partners", path: "/partners" }]} />
    <LegalPage
      title="For software partners and affiliate managers"
      intro={<p>This page is for software companies and affiliate programme managers reviewing {site.name} as a partner. It explains who we are, how we promote products and the rules we follow.</p>}
    >
      <H2>Who we are</H2>
      <Operator />
      <p>
        {site.name} is an independent comparison and matching site for business software. We cover {tools.length} tools in {categories.length} categories,
        for founders and small teams who launch, sell, get paid and hire at home and across borders (UK, EU, US, Türkiye and the UAE).
        Company page: <a className="text-brand-500 underline" href="https://www.linkedin.com/company/yourgrowthtools/" rel="noopener" target="_blank">linkedin.com/company/yourgrowthtools</a>.
      </p>

      <H2>How we promote partner products</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><strong>Tool pages</strong> with prices, country eligibility, features and integrations checked on the provider&apos;s official website, with the date of the check.</li>
        <li><strong>Category pages, buyer&apos;s guides, head-to-head comparisons and alternatives pages</strong>, in English and German.</li>
        <li><strong>Our tool matcher</strong>: visitors describe their business and get a ranked shortlist scored on fit (need, budget, country, size, features, integrations).</li>
        <li><strong>Playbooks</strong> for common situations, such as forming a US LLC or a UK Ltd from abroad.</li>
        <li><strong>Organic channels</strong>: search engines, AI search and answer engines, and our LinkedIn company page.</li>
        <li><strong>Award badges</strong>: tools that win an award in one of our buyer&apos;s guides can show it on their site. <Link className="text-brand-500 underline" href="/badges">See the badges and embed code</Link>.</li>
        <li><strong>Featured partner cards</strong>: on some category pages one relevant partner is shown in a clearly labelled card. It never changes scores or the order of the list.</li>
      </ul>

      <H2>What we never do</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Bid on your brand name or trademark terms in paid search, or use them in ad copy or domains.</li>
        <li>Send unsolicited email, buy email lists or post links as spam.</li>
        <li>Use cookie stuffing, forced clicks, pop-unders, toolbars or any traffic that hides the link.</li>
        <li>Offer cash-back, rewards or other incentives to click or sign up, or publish coupon codes we weren&apos;t given.</li>
        <li>Make claims about your product that your official pages don&apos;t support. We link to the pages we used.</li>
        <li>Let commissions affect the Tool Match Score, the order of results or what we write about a product.</li>
      </ul>

      <H2>Disclosure and data protection</H2>
      <p>
        Every page with partner links carries an affiliate notice near the top, and our full <Link className="text-brand-500 underline" href="/disclosure">affiliate disclosure</Link> follows
        the US FTC Endorsement Guides and UK CMA and ASA guidance. We set no advertising or analytics cookies and handle personal data under UK GDPR and GDPR.
        See our <Link className="text-brand-500 underline" href="/privacy">privacy policy</Link>, <Link className="text-brand-500 underline" href="/cookies">cookie policy</Link> and <Link className="text-brand-500 underline" href="/terms">terms of use</Link>.
      </p>
      <p>All outbound links go through our own /go/ redirect, which records the click (tool, page, country, time; no IP address stored) and sends the visitor straight to your tracking link. Sub IDs can be added per page on request.</p>

      <H2>Brand assets and updates</H2>
      <p>We use only the names, logos and descriptions you approve or publish. If your pricing, features or brand guidelines change, or you want a correction, email <Mail /> and we update the page, usually within two working days.</p>

      <H2>Contact</H2>
      <p>Partnership and affiliate enquiries: <Mail />. You can also use our <Link className="text-brand-500 underline" href="/contact">contact form</Link>.</p>
    </LegalPage>
    </>
  );
}
