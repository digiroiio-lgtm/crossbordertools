import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { tools } from "@/data/tools";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("en", {
  title: "About Us & How We Work",
  description: "Who runs YourGrowthTools, how we check every price and country rule on official sites, and how the Tool Match Score ranks business software.",
  alternates: { canonical: "/about", languages: { en: "/about", de: "/de/ueber-uns", "x-default": "/about" } },
});

export default function About() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "About us", path: "/about" }]} pageType="AboutPage" />
    <LegalPage title="About YourGrowthTools" intro={<p>{site.name} helps small and growing businesses find the right software to launch, sell, get paid, hire and ship, at home and across borders. {site.tagline}</p>}>
      <H2>Who we are</H2>
      <Operator />
      <p>We built {site.name} for founders and teams who sell internationally, including companies registered in Türkiye, the UK, the EU, the US and the UAE. Many tools quietly exclude some of these countries, so we check eligibility before we recommend anything.</p>

      <H2>How we check information</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li>We cover {tools.length} tools across company formation, banking, payments, hiring, accounting, logistics, sales, marketing and AI.</li>
        <li>For each tool we check pricing, which countries&apos; companies can sign up, features and integrations on the provider&apos;s own website or help centre, never on review or affiliate blogs.</li>
        <li>Each tool page shows the date of the check and links to the official pages we used. Anything an official page doesn&apos;t confirm is labelled as not verified.</li>
        <li>We re-check when providers change their pricing, and fix errors readers report.</li>
      </ul>

      <H2>How the Tool Match Score works</H2>
      <p>The score is out of 100: core need 30, budget 15, country and market 15, required features 10, company size 10, and 5 each for integrations, ease of use, scalability and support. An unverified price never gets full budget marks, and a tool that doesn&apos;t accept companies from your country is capped and flagged. Commission is not part of the score. See our <Link className="text-brand-500 underline" href="/disclosure">affiliate disclosure</Link>.</p>

      <H2>Contact</H2>
      <p>Corrections, partnership enquiries or questions: <Mail />. More on the <Link className="text-brand-500 underline" href="/contact">contact page</Link>. Software companies and affiliate managers: see <Link className="text-brand-500 underline" href="/partners">information for partners</Link>. Follow us on <a className="text-brand-500 underline" href={site.social.linkedin} target="_blank" rel="noopener me">LinkedIn</a>.</p>
    </LegalPage>
    </>
  );
}
