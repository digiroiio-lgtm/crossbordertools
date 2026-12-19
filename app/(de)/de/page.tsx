import { siteLastUpdated } from "@/lib/freshness";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AtSign, Bot, Calculator, CalendarCheck, CalendarClock, CreditCard, Globe, Landmark, Languages, LayoutTemplate, Mail, MessageCircle, MessageSquare, NotebookPen, PenLine, Receipt, Send, Sparkles, Target, Truck, UsersRound } from "lucide-react";
import { guidesDe } from "@/data/de/guides";
import { PLAYBOOKS_DE } from "@/data/de/playbooks";
import { StackCards } from "@/components/StackCards";
import { stackCards } from "@/lib/stacks";
import { FaqSection, faqLd, JsonLd } from "@/components/seo/JsonLd";
import type { Faq } from "@/data/seo";
import { HomeHero } from "@/components/HomeHero";
import { StepShowcase } from "@/components/StepShowcase";
import { howItWorks } from "@/lib/how-it-works";
import { site } from "@/lib/site";
import { tools } from "@/data/tools";
import { comparisons } from "@/data/comparisons";
import { profileOf } from "@/lib/match/score";

export const metadata: Metadata = {
  title: { absolute: "Business-Software im Vergleich, passend für Sie | YourGrowthTools" },
  description: "Unabhängige Vergleiche von Geschäftskonten, Zahlungsplattformen, Rechnungsprogrammen, E-Mail-Marketing und E-Signaturen, mit geprüften Preisen. Kostenlos.",
  alternates: { canonical: "/de", languages: { en: "/", de: "/de", "x-default": "/" } },
};

const faqs: Faq[] = [
  { q: "Wie wählt YourGrowthTools die empfohlenen Tools aus?", a: "Jedes Tool erhält einen Tool Match Score von 100 Punkten: Kernbedarf (30), Budget (15), Land und Markt (15), Funktionen (10), Unternehmensgröße (10), Integrationen (5), einfache Einrichtung (5), Skalierbarkeit (5) und Support (5). Tools, die Unternehmen aus Ihrem Land nachweislich nicht annehmen, empfehlen wir nicht." },
  { q: "Beeinflussen Affiliate-Provisionen das Ranking?", a: "Nein. Wir erhalten eventuell eine Provision, wenn Sie sich über einige unserer Links anmelden, aber Provisionen fließen nie in den Tool Match Score oder die Reihenfolge ein. Der Bewertungscode liest überhaupt keine Provisionsdaten, und ein automatischer Test prüft das bei jeder Veröffentlichung. Ein Tool, das uns nichts zahlt, kann trotzdem auf Platz eins stehen, und das kommt oft vor." },
  { q: "Wie prüfen Sie Preise und Funktionen?", a: "Wir prüfen Preise, unterstützte Länder und Integrationen auf der offiziellen Website jedes Anbieters und zeigen das Prüfdatum direkt neben dem Preis. Wenn ein Preis nicht veröffentlicht ist oder wir ihn noch nicht geprüft haben, sagen wir das, statt zu raten. Besonders wichtig sind Länderregeln: Nimmt ein Anbieter keine Firmen aus Ihrem Land an, markieren wir das oder lassen ihn weg." },
  { q: "Ist YourGrowthTools kostenlos?", a: "Ja. Suchen, Vergleichen, die Ratgeber und der Tool-Finder sind kostenlos, und Sie brauchen kein Konto. Einige Software-Anbieter zahlen uns eine Provision, wenn sich jemand über unseren Link anmeldet; so bleibt die Website kostenlos. Diese Zahlung ändert nie die Bewertung eines Tools oder seine Position in der Liste." },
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
  const verified = tools.filter((t) => profileOf(t).verification.pricing === "verified").length;
  const plans = Object.values(PLAYBOOKS_DE).length;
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
        <StepShowcase id="how-it-works" locale="de" heading="So funktioniert’s" intro="Sie beschreiben Ihre Situation, beantworten bis zu drei kurze Fragen, und jedes Tool erhält einen Tool Match Score von bis zu 100 Punkten für Ihren Bedarf, Ihr Budget, Ihr Land und Ihre Teamgröße. Provisionen zählen dabei nie. Danach vergleichen Sie die besten Treffer und gehen direkt zur offiziellen Website." items={howItWorks("de")} />
      </div>

      <section className="container-page pt-16" aria-labelledby="stacks">
        <h2 id="stacks" className="text-2xl font-bold">Tool-Stacks nach Ziel</h2>
        <p className="mt-3 max-w-3xl text-slate-700">Ein Tool-Stack ist die Auswahl an Tools, die ein Unternehmen für ein Ziel braucht, etwa eine US-LLC gründen oder im Ausland einstellen. Jeder unserer {plans} Stacks nennt die Schritte in Reihenfolge und wählt pro Schritt ein Tool nach Tool Match Score, mit geprüften Preisen und Länderregeln. Provisionen ändern die Reihenfolge nie.</p>
        <StackCards locale="de" cards={stackCards("de")} allHref="/de/plaene" extra={[
          { id: "tr-uk-exporter", label: "Türkei → UK Exporteur", href: "/de/finder?origin=TR&target=UK&type=import-export&needs=logistics,payments,leads,crm" },
          { id: "sell-to-us-from-turkiye", label: "Aus der Türkei in die USA verkaufen", href: `/de/plaene/${PLAYBOOKS_DE["sell-to-the-us-from-turkiye"].slug}` },
          { id: "get-paid-internationally", label: "International bezahlt werden", href: `/de/plaene/${PLAYBOOKS_DE["get-paid-by-international-clients"].slug}` },
        ]} />
      </section>

      <section className="container-page py-16">
        <h2 className="text-2xl font-bold">Ratgeber auf Deutsch</h2>
        <p className="mt-3 max-w-3xl text-slate-700">Unsere {guidesDe.length} deutschen Ratgeber vergleichen die besten Tools für eine bestimmte Aufgabe, von Geschäftskonten ohne Wohnsitz bis zu Rechnungsprogrammen und E-Mail-Marketing. Insgesamt vergleichen wir {tools.length} Tools; bei {verified} davon sind die Preise auf der offiziellen Website geprüft. Dazu kommen {comparisons.length} direkte Vergleiche zwischen zwei Anbietern.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guidesDe.slice(0, HOME_GUIDES).map((g) => {
            const I = ICONS[g.slug] ?? Sparkles;
            return (
              <Link key={g.slug} href={`/de/beste/${g.slug}`} className="card group">
                <div className="flex items-center gap-3"><span className="icon-tile"><I aria-hidden className="h-5 w-5" strokeWidth={2} /></span><p className="font-bold">{g.h1}</p></div>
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
        <FaqSection title="Häufige Fragen" faqs={faqs} intro="Wir wählen Tools mit einem Tool Match Score von 100 Punkten aus, der auf Ihrer eigenen Beschreibung beruht: Kernbedarf, Budget, Land, Funktionen und Teamgröße. Preise und Länderregeln prüfen wir auf der offiziellen Website jedes Anbieters, und Affiliate-Provisionen fließen nie in die Bewertung oder die Reihenfolge ein." />
      </section>
    </>
  );
}
