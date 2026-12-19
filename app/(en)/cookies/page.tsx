import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "YourGrowthTools sets no advertising or analytics cookies. What we store in your browser, and what partner sites may set after you click a link.",
  alternates: { canonical: "/cookies", languages: { en: "/cookies", de: "/de/cookies", "x-default": "/cookies" } },
};

export default function Cookies() {
  return (
    <LegalPage title="Cookie policy" intro={<p>{site.name} does not set advertising or analytics cookies, so we don&apos;t show a cookie banner.</p>}>
      <H2>What we store in your browser</H2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-slate-200"><th className="py-2 pr-4">Name</th><th className="py-2 pr-4">Type</th><th className="py-2 pr-4">Purpose</th><th className="py-2">How long</th></tr></thead>
          <tbody className="align-top">
            <tr className="border-b border-slate-100"><td className="py-2 pr-4">Saved shortlist</td><td className="py-2 pr-4">Local storage (not a cookie)</td><td className="py-2 pr-4">Remembers tools you chose to save. It stays on your device and is never sent to us.</td><td className="py-2">Until you clear it</td></tr>
            <tr><td className="py-2 pr-4">Security check</td><td className="py-2 pr-4">Strictly necessary cookie set by our host, Vercel</td><td className="py-2 pr-4">Only set if our host needs to check that a visitor isn&apos;t an automated bot. Protects the site from abuse.</td><td className="py-2">Short-lived</td></tr>
          </tbody>
        </table>
      </div>
      <p>Strictly necessary storage doesn&apos;t need consent under the UK and EU cookie rules (PECR and the ePrivacy Directive).</p>

      <H2>Cookies on partner websites</H2>
      <p>When you click a link to a software provider, you leave our site. The provider, or the affiliate network it uses (such as Reditus, Dub, Impact or PartnerStack), may set its own cookies to record that you came from us, so it can pay us a commission. Those cookies are set on their websites, under their cookie and privacy policies, and they ask for your consent where the law requires it.</p>

      <H2>How to control storage</H2>
      <p>You can delete cookies and local storage, or block them, in your browser settings. Blocking them doesn&apos;t stop the site working, except that your saved shortlist won&apos;t be remembered.</p>

      <H2>Changes and contact</H2>
      <p>If we ever add analytics or advertising cookies, we will update this page first and ask for your consent where required. Questions: <Mail />. See also our <Link className="text-brand-500 underline" href="/privacy">privacy policy</Link>.</p>
    </LegalPage>
  );
}
