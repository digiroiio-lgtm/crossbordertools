import { siteLastUpdated } from "@/lib/freshness";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AtSign, Bot, Calculator, CalendarCheck, CalendarClock, CreditCard, Globe, Landmark, Languages, LayoutTemplate, Mail, MessageCircle, MessageSquare, NotebookPen, PenLine, Receipt, Send, Sparkles, Target, Truck, UsersRound } from "lucide-react";
import { guidesDe } from "@/data/de/guides";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import type { Faq } from "@/data/seo";
import { HomeHero } from "@/components/HomeHero";
import { StepShowcase } from "@/components/StepShowcase";
import { howItWorks } from "@/lib/how-it-works";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Business-Software im Vergleich, passend für Sie | YourGrowthTools" },
  description: "Unabhängige Vergleiche von Geschäftskonten, Zahlungsplattformen, Rechnungsprogrammen, E-Mail-Marketing und E-Signaturen, mit geprüften Preisen. Kostenlos.",
  alternates: { canonical: "/de", languages: { en: "/", de: "/de", "x-default": "/" } },
};

const faqs: Faq[] = [
  { q: "Wie wählt YourGrowthTools die empfohlenen Tools aus?", a: "Jedes Tool erhält einen Tool Match Score von 100 Punkten: Kernbedarf (30), Budget (15), Land und Markt (15), Funktionen (10), Unternehmensgröße (10), Integrationen (5), einfache Einrichtung (5), Skalierbarkeit (5) und Support (5). Tools, die Unternehmen aus Ihrem Land nachweislich nicht annehmen, empfehlen wir nicht." },
  { q: "Beeinflussen Affiliate-Provisionen das Ranking?", a: "Nein. Wir erhalten eventuell eine Provision, wenn Sie sich über unsere Links anmelden, aber Provisionen fließen nie in den Tool Match Score oder die Reihenfolge ein. Ein automatischer Test prüft das bei jeder Veröffentlichung." },
  { q: "Wie prüfen Sie Preise und Funktionen?", a: "Wir prüfen Preise, unterstützte Länder und Integrationen auf der offiziellen Website jedes Anbieters und zeigen das Prüfdatum. Wenn ein Preis nicht veröffentlicht ist, sagen wir das, statt zu raten." },
];


const ICONS: Record<string, typeof Landmark> = {
  "geschaeftskonto-ohne-wohnsitz": Landmark, "auftragnehmer-im-ausland-bezahlen": UsersRound, rechnungsprogramm: Receipt,
  "e-mail-marketing-onlineshop": Mail, "e-signatur-software": PenLine,
  "cold-email-tools": Send, "ki-website-builder": Globe, "e-mail-adressen-finden": AtSign, "whatsapp-marketing-tools": MessageCircle,
  "social-media-planer": CalendarClock, "buchhaltung-onlineshop": Calculator, spesenmanagement: CreditCard, "landingpage-builder": LayoutTemplate,
  "terminbuchung-software": CalendarCheck, "sms-marketing": MessageSquare, "b2b-leadgenerierung": Target, "versandsoftware-onlineshop": Truck,
  "website-uebersetzen": Languages, "ki-meeting-notizen": NotebookPen, "ki-e-mail-assistent": Bot,
};
/** Guides shown on the start page; the rest are on /de/beste. */
const HOME_GUIDES = 6;

export default function StartseiteDe() {
  const updated = siteLastUpdated();
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Organization", name: site.name, legalName: site.legal.entity, url: site.url, logo: `${site.url}/icon-512.png`, email: site.legal.email },
        { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: `${site.url}/de`, inLanguage: "de",
          potentialAction: { "@type": "SearchAction", target: `${site.url}/de/finder?q={search_term_string}`, "query-input": "required name=search_term_string" } },
        faqLd(faqs),
        { "@context": "https://schema.org", "@type": "WebPage", name: "Business-Software verglichen und passend ausgewählt", url: `${site.url}/de`, inLanguage: "de", datePublished: "2026-12-16", dateModified: updated, isPartOf: { "@type": "WebSite", name: site.name, url: site.url } },
      ]} />
      <HomeHero locale="de" updated={updated} />

      <div className="mx-auto mt-10 w-full max-w-6xl px-3 sm:mt-14 sm:px-5">
        <StepShowcase id="how-it-works" locale="de" heading="So funktioniert’s" intro="In vier Schritten von Ihrer Situation zum passenden Tool." items={howItWorks("de")} />
      </div>

      <section className="container-page pt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-bold">Starten Sie bei Ihrer Situation</h2>
          <Link href="/de/plaene" className="text-sm font-bold text-brand-600">Alle Pläne →</Link>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(PLAYBOOKS_DE).map((d) => (
            <Link key={d.slug} href={`/de/plaene/${d.slug}`} className="rounded-2xl border border-slate-200 p-4 hover:border-brand-500">
              <p className="font-semibold leading-snug">{d.h1}</p>
              <p className="mt-1 text-sm text-slate-500">{d.steps.length} Schritte, je eine Empfehlung</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="text-2xl font-bold">Ratgeber auf Deutsch</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guidesDe.slice(0, HOME_GUIDES).map((g) => {
            const I = ICONS[g.slug] ?? Sparkles;
            return (
              <Link key={g.slug} href={`/de/beste/${g.slug}`} className="card group">
                <div className="flex items-center gap-3"><span className="icon-tile"><I aria-hidden className="h-5 w-5" strokeWidth={2} /></span><h3 className="font-bold">{g.h1}</h3></div>
                <p className="mt-3 text-sm text-slate-600">{g.description}</p>
                <p className="mt-3 flex items-center gap-1 text-sm font-semibold text-brand-700">Zum Ratgeber <ArrowRight aria-hidden className="h-4 w-4 transition group-hover:translate-x-0.5" /></p>
              </Link>
            );
          })}
        </div>
        <Link href="/de/beste" className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-700">Alle {guidesDe.length} Ratgeber ansehen <ArrowRight aria-hidden className="h-4 w-4" /></Link>
        <div className="mt-10 rounded-2xl border border-brand-100 bg-brand-50 p-5">
          <p className="font-semibold">Persönliche Empfehlung</p>
          <p className="mt-1 text-sm text-slate-600">Beschreiben Sie Ihr Vorhaben, und unser Tool-Finder bewertet passende Tools für Ihr Land, Budget und Team.</p>
          <Link href="/de/finder" className="btn-primary mt-3 inline-block !py-2">Zum Tool-Finder →</Link>
        </div>
        <FaqSection title="Häufige Fragen" faqs={faqs} />
      </section>
    </>
  );
}
