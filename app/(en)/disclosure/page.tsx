import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("en", {
  title: "Affiliate Disclosure",
  description: "How YourGrowthTools earns money from affiliate links, and why commissions never affect our Tool Match Score or the order of recommendations.",
  alternates: { canonical: "/disclosure", languages: { en: "/disclosure", de: "/de/affiliate-hinweis", "x-default": "/disclosure" } },
});

export default function Disclosure() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Affiliate disclosure", path: "/disclosure" }]} />
    <LegalPage title="Affiliate disclosure" intro={<p>{site.name} is free to use. We earn money when some readers sign up for a tool through our links. Here is exactly how that works.</p>}>
      <H2>How we earn money</H2>
      <p>Some links on this site are affiliate or referral links. If you click one and then sign up or buy, the provider may pay us a commission or a fixed fee. You pay the same price as you would going to the provider directly. We take part in affiliate programmes run by providers themselves and through affiliate networks such as Reditus, Dub, Impact and PartnerStack.</p>
      <p>Pages with partner links carry a short notice near the top that links to this page.</p>
      <p>Links to providers go through a page on our own domain (addresses starting with /go/). That lets us count clicks per page; it doesn&apos;t change where you end up or what you pay.</p>

      <H2>Commissions never change our rankings</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li>The Tool Match Score is calculated only from fit: your need, budget, market, company size, features, integrations, ease of use, scalability and support. Commission isn&apos;t an input, and an automated test checks that changing a commission never changes a ranking.</li>
        <li>We list tools that have no affiliate programme, and we recommend them when they fit best.</li>
        <li>No provider can pay to be listed, to rank higher or to change what we write about it.</li>
      </ul>

      <H2>Featured partner cards</H2>
      <p>On some category pages we show one card labelled &quot;Featured partner&quot; above the comparison. We choose the tool ourselves from partners whose product fits that page, and commercial terms are part of that choice. Providers don&apos;t pay for the card itself. The card sits outside the ranked list and never changes the Tool Match Score, the order of results or what we write about any tool.</p>

      <H2>How we check information</H2>
      <p>Prices, country eligibility, features and integrations are checked on each provider&apos;s official website. Every tool page shows the date of the check and links to the pages we used. When an official page doesn&apos;t settle something, we say it isn&apos;t verified rather than guess. Read more in <Link className="text-brand-500 underline" href="/about">how we work</Link>.</p>

      <H2>Questions</H2>
      <p>If you think something on the site is wrong or unclear, email <Mail />. This disclosure follows the US FTC Endorsement Guides and UK CMA and ASA guidance on clearly identifying affiliate relationships.</p>
    </LegalPage>
    </>
  );
}
