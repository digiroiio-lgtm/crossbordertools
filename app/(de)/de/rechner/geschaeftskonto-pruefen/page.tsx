import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { seo } from "@/lib/seo/meta";
import Link from "next/link";
import { ELIGIBILITY_COUNTRIES, eligibilityFor } from "@/lib/eligibility";
import { COUNTRY_PAGES } from "@/lib/country-pages";
import { EligibilityChecker } from "@/components/EligibilityChecker";
import { REGION_DE } from "@/lib/de";
import type { Region } from "@/data/types";

const title = "Geschäftskonto-Check: Welche Anbieter nehmen Sie an?";
const PHRASE: Record<Region, string> = { TR: "aus der Türkei", UK: "aus dem Vereinigten Königreich", US: "aus den USA", DE: "aus Deutschland", EU: "aus der EU", AE: "aus den VAE", GLOBAL: "weltweit", ES: "aus Spanien", FR: "aus Frankreich", NL: "aus den Niederlande", PL: "aus Polen", BR: "aus Brasilien", IN: "aus Indien", SG: "aus Singapur", PK: "aus Pakistan", NG: "aus Nigeria", MX: "aus Mexiko" };

export const metadata: Metadata = seo("de", {
  title,
  description: "Kostenloser Check: Welche Geschäftskonten und Zahlungsanbieter nehmen Firmen aus Ihrem Land an? Von Deutschland, UK und den USA bis Indien oder Nigeria.",
  alternates: { canonical: "/de/rechner/geschaeftskonto-pruefen", languages: { en: "/calculators/business-account-eligibility", de: "/de/rechner/geschaeftskonto-pruefen", "x-default": "/calculators/business-account-eligibility" } },
});

export default function Page() {
  const order: Region[] = ["DE", ...ELIGIBILITY_COUNTRIES.filter((c) => c !== "DE")];
  const data = Object.fromEntries(order.map((c) => [c, { label: REGION_DE[c], phrase: PHRASE[c], rows: eligibilityFor(c, "de") }]));
  return (
    <>
    <JsonLd locale="de" crumbs={[{ name: "Rechner", path: "/de/rechner" }, { name: "Geschäftskonto-Check", path: "/de/rechner/geschaeftskonto-pruefen" }]} />
    <div className="container-page py-12">
      <nav className="text-sm text-slate-500"><Link href="/de" className="hover:text-ink">Startseite</Link> / Geschäftskonto-Check</nav>
      <h1 className="mt-4 text-3xl font-extrabold">Geschäftskonto-Check</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Wählen Sie das Land, in dem Ihr Unternehmen registriert ist. Wir zeigen, welche Geschäftskonten und Zahlungsanbieter es annehmen, auf Basis der veröffentlichten Regeln der Anbieter. Wo wir ein Land nicht bestätigen konnten, sagen wir das.</p>
      <div className="mt-10"><EligibilityChecker data={data} locale="de" initial="DE" source="de-calc-eligibility" /></div>
      <p className="mt-8 max-w-3xl text-sm text-slate-600">Länderseiten mit Quellen: {COUNTRY_PAGES.map((c, i) => <span key={c.deSlug}>{i ? " · " : ""}<Link href={`/de/geschaeftskonten/${c.deSlug}`} className="font-semibold text-brand-700 hover:underline">{c.de}</Link></span>)}</p>
      <p className="mt-10 max-w-2xl text-xs text-slate-500">Anbieter prüfen bei der Anmeldung auch den Wohnsitz der Gründer, die Branche und weitere Angaben; die endgültige Entscheidung liegt immer beim Anbieter. <Link href="/de/beste/geschaeftskonto-ohne-wohnsitz" className="underline">Geschäftskonten im Vergleich</Link>.</p>
    </div>
    </>
  );
}
