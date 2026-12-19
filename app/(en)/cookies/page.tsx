import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";
import { ConsentSettingsButton } from "@/components/Consent";

export const metadata: Metadata = seo("en", {
  title: "Cookie Policy",
  description: "YourGrowthTools sets analytics cookies only if you accept them, and never advertising cookies. What we store in your browser and how to change your choice.",
  alternates: { canonical: "/cookies", languages: { en: "/cookies", de: "/de/cookies", "x-default": "/cookies" } },
});

export default function Cookies() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Cookie policy", path: "/cookies" }]} />
    <LegalPage title="Cookie policy" intro={<p>{site.name} sets no advertising cookies. We use Google Analytics through Google Tag Manager with Google Consent Mode: analytics cookies are set only if you accept them in our cookie box. Without consent, Google receives only cookieless, anonymous signals (for example that a page was viewed), with no cookies and no advertising use.</p>}>
      <H2>What we store in your browser</H2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-slate-200"><th className="py-2 pr-4">Name</th><th className="py-2 pr-4">Type</th><th className="py-2 pr-4">Purpose</th><th className="py-2">How long</th></tr></thead>
          <tbody className="align-top">
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Saved shortlist</td><td className="py-2 pr-4">Local storage (not a cookie)</td><td className="py-2 pr-4">Remembers tools you chose to save. It stays on your device and is never sent to us.</td><td className="py-2">Until you clear it</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Cookie choice</td><td className="py-2 pr-4">Local storage (not a cookie)</td><td className="py-2 pr-4">Remembers whether you accepted or rejected analytics cookies, so we don&apos;t ask again on every page.</td><td className="py-2">Until you clear it</td></tr>
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Analytics (Google Tag Manager)</td><td className="py-2 pr-4">Analytics cookies (_ga, _ga_*), only with your consent</td><td className="py-2 pr-4">The Google tag loads on every page in Consent Mode. Cookies are set only after you click Accept; before that, only cookieless, anonymous signals are sent. Helps us see which pages are useful, in aggregate. Provided by Google; see Google&apos;s privacy policy.</td><td className="py-2">As set by Google, up to 2 years</td></tr>
            <tr><td className="py-2 pr-4">Security check</td><td className="py-2 pr-4">Strictly necessary cookie set by our host, Vercel</td><td className="py-2 pr-4">Only set if our host needs to check that a visitor isn&apos;t an automated bot. Protects the site from abuse.</td><td className="py-2">Short-lived</td></tr>
          </tbody>
        </table>
      </div>
      <p>Strictly necessary storage doesn&apos;t need consent under the UK and EU cookie rules (PECR and the ePrivacy Directive).</p>

      <p>Analytics cookies need your consent, so they stay off until you accept. Advertising storage and ad personalisation are always off. You can change your choice at any time: <ConsentSettingsButton className="font-semibold text-brand-500 underline" />.</p>

      <H2>Cookies on partner websites</H2>
      <p>When you click a link to a software provider, you leave our site. The provider, or the affiliate network it uses (such as Reditus, Dub, Impact or PartnerStack), may set its own cookies to record that you came from us, so it can pay us a commission. Those cookies are set on their websites, under their cookie and privacy policies, and they ask for your consent where the law requires it.</p>

      <H2>How to control storage</H2>
      <p>You can delete cookies and local storage, or block them, in your browser settings. Blocking them doesn&apos;t stop the site working, except that your saved shortlist won&apos;t be remembered.</p>

      <H2>Changes and contact</H2>
      <p>If we add other analytics or advertising cookies, we will update this page first and ask for your consent where required. Questions: <Mail />. See also our <Link className="text-brand-500 underline" href="/privacy">privacy policy</Link>.</p>
    </LegalPage>
    </>
  );
}
