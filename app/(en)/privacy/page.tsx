import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("en", {
  title: "Privacy Policy",
  description: "What personal data YourGrowthTools collects, why, how long we keep it and your rights under UK and EU data protection law.",
  alternates: { canonical: "/privacy", languages: { en: "/privacy", de: "/de/datenschutz", "x-default": "/privacy" } },
});

export default function Privacy() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Privacy policy", path: "/privacy" }]} />
    <LegalPage title="Privacy policy" intro={<p>We collect as little personal data as we can. You can use every comparison, the matcher and the calculators without an account and without giving us your name or email.</p>}>
      <H2>1. Who is responsible for your data</H2>
      <Operator />
      <p>We are the controller of the personal data described in this policy.</p>

      <H2>2. What we collect and why</H2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-slate-200"><th className="py-2 pr-4">Data</th><th className="py-2 pr-4">Why</th><th className="py-2">Legal basis</th></tr></thead>
          <tbody className="align-top">
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Your email address and the tool plan you built, if you use &quot;Email me my plan&quot;</td><td className="py-2 pr-4">To send you the plan you asked for. We don&apos;t send marketing emails unless you separately agree to them.</td><td className="py-2">Your request (steps before a contract) and, for any marketing, your consent</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">What you type into the tool matcher</td><td className="py-2 pr-4">To show matching tools, and to learn which tools people look for that we don&apos;t cover yet. Email addresses and phone numbers are removed automatically before anything is saved.</td><td className="py-2">Legitimate interests (running and improving the service)</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Clicks on outbound partner links: which tool, which of our pages, the referring page, your country (worked out from your IP address by our host) and the time</td><td className="py-2 pr-4">To measure which pages are useful and to reconcile affiliate commissions. We don&apos;t store your IP address with this record.</td><td className="py-2">Legitimate interests</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Technical data our hosting provider records: IP address, browser type, pages requested, time</td><td className="py-2 pr-4">To deliver the site, keep it secure and block abuse and bots.</td><td className="py-2">Legitimate interests (security)</td></tr>
            <tr><td className="py-2 pr-4">Emails and contact-form messages you send us</td><td className="py-2 pr-4">To reply to you.</td><td className="py-2">Legitimate interests</td></tr>
          </tbody>
        </table>
      </div>
      <p>We don&apos;t use advertising trackers, we don&apos;t sell personal data and we don&apos;t make automated decisions that have legal or similarly significant effects on you. The Tool Match Score ranks software; it doesn&apos;t assess you.</p>

      <H2>3. Your shortlist stays on your device</H2>
      <p>If you save tools to a shortlist, the list is kept in your browser&apos;s local storage. It never reaches our servers, and you can clear it in your browser settings at any time. See our <Link className="text-brand-500 underline" href="/cookies">cookie policy</Link>.</p>

      <H2>4. Who we share data with</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><strong>Vercel Inc.</strong> hosts the site and stores our server logs. It acts as our processor.</li>
        <li><strong>Upstash Inc.</strong> stores anonymous daily counts (clicks per tool, page and country; searches per need; searches we couldn&apos;t match, with emails and phone numbers removed). No IP addresses or cookies. It acts as our processor.</li>
        <li><strong>Email service providers</strong> we may use to send the plan you request. They act as our processors.</li>
        <li><strong>Formspree Inc.</strong> (USA) receives the messages you send through our contact form and your plan requests, and forwards them to our inbox. It acts as our processor.</li>
        <li><strong>Google (Google Tag Manager and analytics).</strong> The Google tag runs with Google Consent Mode. If you accept analytics cookies, it collects usage data such as pages viewed, device and approximate location, under Google&apos;s privacy policy. If you don&apos;t, it sends only cookieless, anonymous signals without cookies or advertising use. You can withdraw consent at any time on our <Link className="text-brand-500 underline" href="/cookies">cookie policy</Link> page.</li>
        <li><strong>Software providers and affiliate networks.</strong> When you click a partner link you leave our site. The provider, or the affiliate network it uses (for example Impact, Reditus or Dub), may record that you came from us, usually with its own cookies. We don&apos;t pass them your email or what you typed into the matcher. Their own privacy policies apply.</li>
        <li><strong>Authorities</strong>, if the law requires it.</li>
      </ul>

      <H2>5. International transfers</H2>
      <p>Our host and Formspree may process data in the United States and other countries. Where data leaves the UK or the EEA, we rely on safeguards the law recognises, such as the UK International Data Transfer Addendum, the EU Standard Contractual Clauses or the EU-US Data Privacy Framework and its UK extension.</p>

      <H2>6. How long we keep data</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Server, search and click logs: no longer than 12 months, and usually much less because our host deletes logs automatically.</li>
        <li>Anonymous daily counts: deleted automatically after 90 days.</li>
        <li>Email addresses from &quot;Email me my plan&quot;: until you ask us to delete them, and no longer than 24 months after your last contact.</li>
        <li>Emails you send us: as long as needed to deal with your message, and no longer than 24 months.</li>
      </ul>

      <H2>7. Your rights</H2>
      <p>Under UK and EU data protection law (UK GDPR and GDPR) you can ask us to give you a copy of your data, correct it, delete it, restrict or object to how we use it, and receive it in a portable format. Where we rely on consent, you can withdraw it at any time. If you are in Türkiye, the Personal Data Protection Law (KVKK) gives you similar rights.</p>
      <p>Email <Mail /> to use any of these rights. We reply within one month. You can also complain to the UK Information Commissioner&apos;s Office (ico.org.uk) or your local data protection authority.</p>

      <H2>8. Children</H2>
      <p>The site is for businesses and isn&apos;t aimed at anyone under 18. We don&apos;t knowingly collect data from children.</p>

      <H2>9. Changes to this policy</H2>
      <p>We will update this page if how we use data changes, and change the date at the top. For significant changes affecting people who gave us their email, we will tell them by email.</p>

      <H2>10. Contact</H2>
      <p>Privacy questions: <Mail />. Site: {site.url}.</p>
    </LegalPage>
    </>
  );
}
