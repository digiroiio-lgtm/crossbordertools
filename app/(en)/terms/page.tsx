import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { site } from "@/lib/site";
import { H2, LegalPage, Mail, Operator } from "@/components/legal/LegalPage";

export const metadata: Metadata = seo("en", {
  title: "Terms of Use",
  description: "The terms that apply when you use YourGrowthTools: our comparisons, matcher, calculators and links to third-party business software.",
  alternates: { canonical: "/terms", languages: { en: "/terms", de: "/de/nutzungsbedingungen", "x-default": "/terms" } },
});

export default function Terms() {
  return (
    <>
    <JsonLd locale="en" crumbs={[{ name: "Terms of use", path: "/terms" }]} />
    <LegalPage title="Terms of use" intro={<p>These terms apply when you use {site.name}. By using the site you agree to them. If you don&apos;t agree, please don&apos;t use the site.</p>}>
      <H2>1. Who we are</H2>
      <Operator />

      <H2>2. What the site does</H2>
      <p>{site.name} is a free directory and comparison service for business software. We describe tools, compare them, suggest matches through our Tool Match Score and offer simple calculators. We do not sell any of the tools listed. When you sign up for a tool, your contract is with that provider, on its own terms and privacy policy.</p>

      <H2>3. Information only, not advice</H2>
      <p>Everything on the site is general information to help you research. It is not legal, tax, financial, accounting or employment advice. Get professional advice for your own situation before you form a company, open an account, hire staff or move money across borders.</p>
      <p>Calculator results are estimates based on the numbers you enter and simplified assumptions. Don&apos;t rely on them as quotes or tax figures.</p>

      <H2>4. Accuracy of tool information</H2>
      <p>We check prices, country eligibility, features and integrations on each provider&apos;s official website and show the date we checked. Providers change their offers often, so details may be out of date by the time you read them. Always confirm current terms on the provider&apos;s site before you buy. If you spot an error, tell us at <Mail /> and we will correct it.</p>

      <H2>5. Affiliate links</H2>
      <p>Some links are affiliate links: we may earn a commission if you sign up through them, at no extra cost to you. Commissions never affect which tools we list, our Tool Match Score or the order of results. See our <Link className="text-brand-500 underline" href="/disclosure">affiliate disclosure</Link>.</p>

      <H2>6. Acceptable use</H2>
      <p>You agree not to:</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>use the site for anything unlawful or fraudulent;</li>
        <li>scrape, copy or republish our content or data in bulk, or use automated tools that put an unreasonable load on the site;</li>
        <li>try to interfere with the site&apos;s security or operation;</li>
        <li>generate fake clicks, sign-ups or leads through our links.</li>
      </ul>

      <H2>7. Intellectual property</H2>
      <p>The site&apos;s text, design, comparison data and scoring method belong to us or our licensors. You may read, print and share links to pages for your own business research. Product names, logos and trademarks belong to their owners; we use them only to identify the products and don&apos;t claim any endorsement.</p>

      <H2>8. Third-party websites</H2>
      <p>Links take you to websites we don&apos;t control. We aren&apos;t responsible for their content, availability, products, prices or privacy practices.</p>

      <H2>9. Liability</H2>
      <p>The site is provided free and &quot;as is&quot;. To the extent the law allows, we are not liable for any loss arising from your use of the site or your reliance on its content, including loss of profit, business or data, or losses caused by a third-party product you chose. Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot be limited by law.</p>

      <H2>10. Changes</H2>
      <p>We may update the site and these terms at any time. The date at the top shows the latest version. Continuing to use the site after a change means you accept the updated terms.</p>

      <H2>11. Governing law</H2>
      <p>These terms are governed by the law of {site.legal.law}, and the courts of {site.legal.law} have exclusive jurisdiction, except that if you are a consumer you may also bring proceedings where you live.</p>

      <H2>12. Contact</H2>
      <p>Questions about these terms: <Mail />.</p>
    </LegalPage>
    </>
  );
}
