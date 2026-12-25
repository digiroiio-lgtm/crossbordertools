import type { Metadata } from "next";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { WEIGHTS } from "@/lib/match/score";
import { BANKING_WEIGHTS } from "@/lib/match/banking-score";
import { breadcrumbLd, JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = seo("en", {
  title: "How We Rank Business Tools: Our Methodology",
  description: "How the 100-point Tool Match Score works, how we verify prices and country rules on official sites, and why affiliate commissions never affect rankings.",
  alternates: { canonical: "/methodology", languages: { en: "/methodology", de: "/de/methodik", "x-default": "/methodology" } },
});

const CRITERIA: { key: keyof typeof WEIGHTS; name: string; text: string }[] = [
  { key: "core", name: "Core need", text: "Does the tool do the job you described? Tools that cover only part of it score lower, and tools built for a different business type lose a quarter of these points." },
  { key: "budget", name: "Budget fit", text: "Does the verified starting price fit your budget? If a price isn't verified, we never assume it fits." },
  { key: "market", name: "Country & market", text: "Does it work where you sell, and does it accept companies registered in your country? A tool that refuses your company's country is capped, whatever else it scores." },
  { key: "features", name: "Required features", text: "Does it have the specific features you said you must have?" },
  { key: "size", name: "Company size fit", text: "Is it built for a team of your size, from solo founders to larger companies?" },
  { key: "integrations", name: "Integrations", text: "Does it connect to the tools you already use?" },
  { key: "ease", name: "Ease of setup", text: "Editorial rating from 1 to 5." },
  { key: "scalability", name: "Scalability", text: "Editorial rating from 1 to 5: will it still fit as you grow?" },
  { key: "reliability", name: "Reliability & support", text: "Editorial rating from 1 to 5." },
];

const BANK_CRITERIA: { key: keyof typeof BANKING_WEIGHTS; name: string; text: string }[] = [
  { key: "companyCountry", name: "Company country", text: "Does it accept companies registered where yours is?" },
  { key: "residence", name: "Owners' country of residence", text: "Does it open accounts for owners living where you live? Banks check residence, not nationality." },
  { key: "address", name: "Business address", text: "Does it accept the address you can give: a US office, your address abroad, or only a registered-agent address?" },
  { key: "model", name: "Business model", text: "Is your model (for example SaaS, e-commerce or affiliate marketing) outside its restricted-business list?" },
  { key: "costs", name: "Transaction costs", text: "Monthly fee and the cost of receiving USD, from its official pricing page." },
  { key: "affiliate", name: "Affiliate payouts", text: "For affiliate businesses: can the main affiliate networks (PartnerStack, Impact, Reditus, Dub) pay into it?" },
  { key: "fx", name: "Currencies & FX", text: "Can it hold and convert several currencies?" },
  { key: "integrations", name: "Integrations", text: "Does it connect to the tools you already use?" },
];

export default function MethodologyPage() {
  return (
    <div className="container-page max-w-3xl py-12">
      <JsonLd locale="en" data={breadcrumbLd([{ name: "Methodology", path: "/methodology" }])} />
      <h1 className="text-3xl font-extrabold">How we rank business tools</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-700">
        Every ranking on YourGrowthTools comes from one 100-point Tool Match Score. It measures fit only. Affiliate commissions are not an input,
        so a tool that pays us more never moves up a list.
      </p>

      <h2 className="mt-10 text-2xl font-bold">The Tool Match Score</h2>
      <p className="mt-3 text-slate-700">When you describe your business on our <Link href="/find" className="font-semibold text-brand-700 underline">matcher</Link>, each tool is scored on nine criteria:</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">Criterion</th><th className="p-4">Points</th><th className="p-4">What it measures</th></tr></thead>
          <tbody>
            {CRITERIA.map((c) => (
              <tr key={c.key} className="border-t border-slate-100 align-top">
                <td className="p-4 font-semibold">{c.name}</td><td className="p-4">{WEIGHTS[c.key]}</td><td className="p-4 text-slate-600">{c.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-8 text-xl font-bold">Business accounts and payments</h3>
      <p className="mt-3 text-slate-700">
        For opening an account or taking payments, eligibility depends on where your company is registered, where its owners live and where your business actually operates.
        So these are scored on eligibility first. <strong>A provider that verifiably fails any of the first four criteria is removed from the list, however high it would score</strong>, and we show it separately with the reason. Anything we couldn&apos;t confirm is marked &quot;check&quot;, never counted as a fit.
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">Criterion</th><th className="p-4">Points</th><th className="p-4">What it measures</th></tr></thead>
          <tbody>
            {BANK_CRITERIA.map((c) => (
              <tr key={c.key} className="border-t border-slate-100 align-top">
                <td className="p-4 font-semibold">{c.name}</td><td className="p-4">{BANKING_WEIGHTS[c.key]}</td><td className="p-4 text-slate-600">{c.text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-slate-700">
        On our buyer&apos;s guides and category pages, the score is calculated for a typical business with that need, with no country or budget given.
        Your own score on the matcher can differ. Ties are broken by how much of the tool&apos;s data we could verify.
      </p>

      <h2 className="mt-10 text-2xl font-bold">How we check the facts</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li>Prices, features, integrations and the countries a provider accepts are checked on the provider&apos;s own website: pricing pages, terms and help centre. We list the pages we used on each tool&apos;s profile.</li>
        <li>Each fact is marked <strong>verified</strong>, <strong>partly verified</strong> or <strong>not yet verified</strong>. We only quote a price, free trial or discount when it is verified, and we flag tools whose country availability is only partly verified.</li>
        <li>Every list shows the month it was last reviewed. We only change the year in a title when we have actually re-checked the list.</li>
        <li>Ease, scalability and support are editorial ratings, and we label them that way.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-bold">Award badges</h2>
      <p className="mt-3 text-slate-700">Badges on our buyer&apos;s guides are calculated from the same data, never hand-picked:</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
        <li><strong>Best overall</strong>: the highest Tool Match Score in the list.</li>
        <li><strong>Best for startups</strong>: the top score among tools built for solo founders and small teams.</li>
        <li><strong>Best value</strong>: the lowest verified starting price, or a free plan.</li>
        <li><strong>Best for global businesses</strong>: the top score among tools that work across many countries.</li>
      </ul>
      <p className="mt-3 text-slate-700">Each tool can win only one badge per list.</p>

      <h2 className="mt-10 text-2xl font-bold">How we make money</h2>
      <p className="mt-3 text-slate-700">
        Some links are affiliate links: if you sign up, the provider may pay us a commission at no extra cost to you. It never changes a score, a badge or the order of a list.
        Read our <Link href="/disclosure" className="font-semibold text-brand-700 underline">affiliate disclosure</Link>.
      </p>
      <p className="mt-6 text-slate-700">Spotted something out of date? <Link href="/contact" className="font-semibold text-brand-700 underline">Tell us</Link> and we&apos;ll re-check it.</p>
    </div>
  );
}
