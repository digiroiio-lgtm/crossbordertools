/**
 * German versions of the category pages (data/seo.ts categorySeo / fallback), linked by `en`.
 * Same tools and verified facts; tests/de.test.ts checks every amount and percentage.
 */
import type { Faq } from "@/data/seo";

export interface CategoryDe {
  /** German URL slug. */
  slug: string;
  /** Slug of the English category (data/categories.ts). */
  en: string;
  /** German category name (lib/de.ts CATEGORY_DE). */
  name: string;
  /** <title> without site name, ≤ 47 characters. */
  title: string;
  h1: string;
  /** Meta description, ≤ 160 characters. */
  description: string;
  intro: string;
  faqs: Faq[];
}

export const categoriesDe: CategoryDe[] = [
  {
    slug: "firmengruendung",
    en: "company-formation",
    name: "Firmengründung",
    title: "US-LLC gründen ohne US-Wohnsitz: Top-Anbieter",
    h1: "Die besten LLC-Gründungsservices für Gründer ohne US-Wohnsitz",
    description: "US-LLC aus dem Ausland gründen: doola, Firstbase und Stripe Atlas im Vergleich – Leistungen, geprüfte Startpreise und was zu Gründern ohne US-Wohnsitz passt.",
    intro: "Auch ohne Wohnsitz in den USA können Sie online eine US-LLC gründen, ohne zu reisen. Ein Gründungsservice reicht die Unterlagen beim Bundesstaat ein, fungiert als Ihr Registered Agent und beantragt Ihre EIN. Der Starter-Tarif von doola kostet 297 $ pro Jahr plus staatliche Gebühren; Firstbase startet bei einmalig 99 $ und Stripe Atlas bei einmalig 500 $, jeweils mit Registered-Agent-Gebühren ab dem zweiten Jahr (alles geprüft im Dezember 2026).",
    faqs: [
      { q: "Kann jemand ohne US-Wohnsitz eine US-LLC gründen?", a: "Ja. Sie brauchen weder die US-Staatsbürgerschaft noch einen Wohnsitz in den USA. Ein Gründungsservice reicht die Unterlagen beim Bundesstaat ein, fungiert als Ihr Registered Agent und beantragt Ihre EIN – alles online." },
      { q: "Was kostet die Gründung einer US-LLC ohne US-Wohnsitz?", a: "Der Starter-Tarif von doola kostet 297 $ pro Jahr plus staatliche Anmeldegebühren (geprüft auf doola.com, Dezember 2026). Jährliche Berichte an den Bundesstaat und Steuererklärungen kosten extra; doola deckt sie im Tarif Tax & Compliance für 1.999 $ pro Jahr ab." },
      { q: "Welchen LLC-Gründungsservice sollte ich wählen?", a: "Wählen Sie doola, wenn Sie die Gründung plus optionale Buchhaltungs- und Steuertarife möchten. Firstbase (einmalig 99 $) ist der günstigste Weg, nur das Unternehmen aufzusetzen; Stripe Atlas (einmalig 500 $) passt zu Gründern, die vom ersten Tag an Zahlungen mit Stripe annehmen wollen. Unser kostenloser Matcher bewertet jeden Anbieter für Ihre Situation." },
      { q: "Brauche ich eine virtuelle Adresse oder einen Registered Agent für mein Unternehmen?", a: "Eine US-LLC braucht in ihrem Bundesstaat einen Registered Agent; Northwest Registered Agent kostet 125 $ pro Jahr. Für eine Postadresse mit gescannter Post startet iPostal1 bei 9,99 $ pro Monat. Eine UK Ltd braucht einen offiziellen Firmensitz im Vereinigten Königreich: Hoxton Mix bietet ein virtuelles Büro in London für unter 21 £ pro Monat zzgl. MwSt. bei jährlicher Abrechnung (offizielle Websites, Dezember 2026)." },
    ],
  },
  {
    slug: "geschaeftskonten",
    en: "business-banking",
    name: "Geschäftskonten",
    title: "Die besten Multiwährungs-Geschäftskonten",
    h1: "Die besten Multiwährungs-Geschäftskonten",
    description: "Airwallex, Wise Business, Revolut Business, Mercury und Soldo im Vergleich: Währungen, Gebühren und welche Länder ein Konto eröffnen können. Offiziell geprüft.",
    intro: "Mit einem Multiwährungs-Geschäftskonto können Sie mehrere Währungen halten, empfangen und umtauschen, mit lokalen Kontodaten. Airwallex (kostenloser Explore-Tarif, mehr als 20 Empfangswährungen) und Wise Business (keine Monatsgebühr, mehr als 40 Währungen) sind die wichtigsten Optionen. Keiner der beiden nimmt Unternehmen an, die in der Türkei oder den VAE registriert sind. Revolut Business startet im Vereinigten Königreich bei 10 £ pro Monat, unterstützt aber ebenfalls keine Unternehmen aus der Türkei oder den VAE. Mercury ist reines US-Banking: Es braucht ein in den USA registriertes Unternehmen. Für Prepaid-Firmenkarten im Vereinigten Königreich und im EWR startet Soldo bei 27 £ pro Monat zzgl. MwSt. (alles geprüft im Dezember 2026).",
    faqs: [
      { q: "Was ist ein Multiwährungs-Geschäftskonto?", a: "Ein Konto, das mehrere Währungen gleichzeitig hält und Ihnen lokale Kontodaten gibt, etwa einen britischen Sort Code oder eine US-Routing-Nummer, sodass Kunden im Ausland Sie wie ein lokales Unternehmen bezahlen können." },
      { q: "Kann ein türkisches Unternehmen ein Konto bei Airwallex oder Wise Business eröffnen?", a: "Nein. Stand Dezember 2026 führt keiner der beiden die Türkei als zulässiges Land für Unternehmensanmeldungen. Payoneer nimmt in der Türkei registrierte Unternehmen an. Der andere Weg: eine UK Ltd gründen und sich mit diesem Unternehmen bewerben." },
      { q: "Kann ein Unternehmen aus den VAE ein Airwallex-Konto eröffnen?", a: "Nein. Stand Dezember 2026 stehen die VAE nicht auf der Länderliste von Airwallex für Unternehmensanmeldungen. Payoneer nimmt in den VAE registrierte Unternehmen an, und ein Unternehmen mit Sitz in einem unterstützten Land, etwa eine UK Ltd, kann sich bei Airwallex bewerben." },
      { q: "Ist Wise Business kostenlos?", a: "Es gibt keine Monatsgebühr, aber eine einmalige Einrichtungsgebühr für Kontodaten (31 $ in den USA, 50 £ im Vereinigten Königreich). Währungsumrechnungen kosten ab 0,23 % (wise.com, Dezember 2026)." },
    ],
  },
  {
    slug: "internationale-zahlungen",
    en: "international-payments",
    name: "Internationale Zahlungen",
    title: "Internationale Zahlungsplattformen für Firmen",
    h1: "Internationale Zahlungsplattformen für Unternehmen",
    description: "Geld von Marktplätzen und Kunden im Ausland empfangen, Lieferanten weltweit bezahlen: Gebühren, unterstützte Länder und Marktplatz-Auszahlungen im Vergleich.",
    intro: "Um grenzüberschreitend bezahlt zu werden, nutzen Marktplatzverkäufer und Dienstleister Zahlungsplattformen, die Auszahlungen empfangen und Währungen umrechnen. Payoneer empfängt Zahlungen von Amazon, Walmart, eBay und Upwork, nimmt Unternehmen aus der Türkei, dem Vereinigten Königreich, der EU, den USA und den VAE an und berechnet kein Monatsabo (geprüft im Dezember 2026).",
    faqs: [
      { q: "Hat Payoneer eine Jahresgebühr?", a: "Ja, 29,95 $ pro Jahr, wenn Ihr Konto in 12 Monaten weniger als 6.000 $ empfängt (payoneer.com, Dezember 2026). Die Transaktionsgebühren hängen von Währung und Zahlungsart ab." },
    ],
  },
  {
    slug: "mitarbeiter-im-ausland-eor",
    en: "global-hiring",
    name: "Einstellen im Ausland & EOR",
    title: "Die besten Employer-of-Record-Anbieter (EOR)",
    h1: "Die besten Employer-of-Record-Services (EOR)",
    description: "Deel, Remote, Papaya Global und Oyster: im Ausland einstellen ohne lokale Gesellschaft, plus Upwork für Freelancer. Geprüfte Preise und ein EOR-Kostenrechner.",
    intro: "Ein Employer of Record (EOR) stellt Mitarbeiter in einem anderen Land rechtlich für Sie an und übernimmt Verträge, Lohnabrechnung und Steuern, sodass Sie einstellen können, ohne dort eine Gesellschaft zu gründen. Veröffentlichte Startpreise pro Mitarbeiter und Monat: Papaya Global ab 499 $ (mehr als 180 Länder), Deel ab 599 $ (mehr als 130 Länder), Remote ab 599 $ und Oyster ab 599 $, die letzten beiden mit Jahresvertrag (geprüft im Dezember 2026). Für einzelne Projekte ist Upwork kostenlos und berechnet Auftraggebern eine Gebühr von 5 % pro Zahlung.",
    faqs: [
      { q: "Was ist ein Employer of Record?", a: "Ein Unternehmen, das im Land Ihrer Arbeitskraft deren rechtlicher Arbeitgeber wird. Es übernimmt die lokale Lohnabrechnung, Steuern, Sozialleistungen und rechtskonforme Verträge, während Sie die tägliche Arbeit der Person steuern." },
      { q: "Was kostet ein Employer of Record?", a: "Die veröffentlichten Startpreise liegen bei 499 $ pro Mitarbeiter und Monat bei Papaya Global, 599 $ bei Deel und 599 $ bei Remote und Oyster (Jahresvertrag), zusätzlich zu Gehalt und Arbeitgeberkosten (offizielle Websites, Dezember 2026). Unser EOR-Kostenrechner schätzt die vollen Jahreskosten." },
      { q: "Soll ich einen EOR nutzen oder einen Auftragnehmer beauftragen?", a: "Nutzen Sie einen Auftragnehmervertrag für unabhängige, projektbasierte Arbeit. Nutzen Sie einen EOR, wenn die Person wie ein Angestellter arbeitet, damit Sie das lokale Arbeitsrecht einhalten. Gebühren für Auftragnehmer starten bei 5 $ pro Monat bei Papaya Global (Auftragnehmer-Verwaltung), 29 $ bei Remote, 29 $ bei Oyster nach 30 kostenlosen Tagen und 49 $ bei Deel." },
      { q: "Kann ein Unternehmen außerhalb der USA Gusto für die Lohnabrechnung nutzen?", a: "Nein. Gusto rechnet Löhne für Unternehmen ab, die in den USA registriert sind und ein US-Bankkonto haben. Um Mitarbeiter in anderen Ländern zu beschäftigen, nutzen Sie einen Employer of Record wie Remote oder Deel." },
    ],
  },
  {
    slug: "buchhaltung-steuern",
    en: "accounting-tax",
    name: "Buchhaltung & Steuern",
    title: "Die beste Buchhaltungssoftware für KMU",
    h1: "Die beste Buchhaltungssoftware für kleine Unternehmen",
    description: "Xero, QuickBooks, Zoho Books, Sage und Kick im Vergleich: geprüfte Startpreise, kostenlose Tarife, MwSt.- und Sales-Tax-Funktionen für UK- und US-Unternehmen.",
    intro: "Für die meisten kleinen Unternehmen fällt die Wahl auf Xero oder QuickBooks Online. Xero startet in den USA bei 27 $ pro Monat und im Vereinigten Königreich bei 18 £ pro Monat zzgl. MwSt. QuickBooks Simple Start kostet in den USA 38 $ pro Monat, mit 30 Tagen kostenloser Testphase (beides geprüft im Dezember 2026). Zoho Books hat einen kostenlosen Tarif und bezahlte Tarife ab 15 $ pro Monat, Sage startet im Vereinigten Königreich bei 20 £ pro Monat zzgl. MwSt. Ergänzen Sie Dext für Belege, Synder zum Synchronisieren von E-Commerce-Umsätzen oder Joiin, um mehrere Unternehmen zu konsolidieren.",
    faqs: [
      { q: "Xero oder QuickBooks: Was ist besser für ein kleines Unternehmen?", a: "Xero ist bei britischen Steuerberatern beliebt und reicht MTD-konforme Umsatzsteuererklärungen ein. QuickBooks ist der Standard für viele US-Unternehmen. Beide verbinden sich mit Shopify und PayPal. Meist ist die beste Wahl die, die Ihr Steuerberater bereits nutzt." },
      { q: "Gibt es kostenlose Buchhaltungssoftware?", a: "Ja. Zoho Books hat einen kostenlosen Tarif für 1 Nutzer plus Ihren Steuerberater, und Kick hat einen kostenlosen Tarif für bis zu 250 Transaktionen pro Jahr (offizielle Websites, Dezember 2026). Xero hat keinen kostenlosen Tarif." },
      { q: "Welche Buchhaltungssoftware eignet sich für eine Unternehmensgruppe in verschiedenen Ländern?", a: "Führen Sie jedes Unternehmen in Xero, QuickBooks oder Sage und fassen Sie sie dann mit einem Konsolidierungstool wie Joiin zu Konzernberichten mit Währungsumrechnung zusammen." },
    ],
  },
  {
    slug: "logistik-fulfillment",
    en: "logistics-fulfilment",
    name: "Logistik & Fulfillment",
    title: "3PL & Fulfillment für Onlineshops: Top-Anbieter",
    h1: "Die besten 3PL- und Fulfillment-Dienstleister für E-Commerce",
    description: "ShipBob, LondraDepo, Sendcloud und Shippo im Vergleich: Lagerung, Pick & Pack und Versand im Vereinigten Königreich, in der EU und den USA. Geprüfte Preise.",
    intro: "Ein 3PL (Third-Party-Logistics-Dienstleister) lagert Ihren Bestand und versendet Ihre Bestellungen. ShipBob betreibt mehr als 60 Fulfillment-Center in den USA, Kanada, dem Vereinigten Königreich, der EU und Australien. LondraDepo bietet Lagerung im Vereinigten Königreich ab 4,50 £ zzgl. MwSt. pro Palette und Woche. Wenn Sie nur Versandetiketten brauchen, hat Sendcloud einen kostenlosen Tarif und mehr als 170 Versanddienstleister (geprüft im Dezember 2026).",
    faqs: [
      { q: "Was ist ein 3PL?", a: "Ein externer Logistikdienstleister, der Ihre Ware annimmt, lagert und jede Bestellung kommissioniert, verpackt und versendet. Viele übernehmen auch Retouren und B2B-Palettenlieferungen." },
      { q: "Was kostet ein 3PL?", a: "Die meisten 3PLs nennen einen Preis, der Lagerung, Pick & Pack und Versand kombiniert. Als Anhaltspunkt: LondraDepo veröffentlicht Palettenlagerung ab 4,50 £ zzgl. MwSt. pro Palette und Woche. Unser 3PL-Kostenrechner schätzt Ihre monatliche Rechnung." },
      { q: "Brauche ich ein Lager im Vereinigten Königreich, um dort zu verkaufen?", a: "Nicht immer. Ware im Vereinigten Königreich vorrätig zu halten bedeutet aber schnellere Lieferung, einfachere Retouren und günstigere Palettenlieferungen an britische Geschäftskunden." },
    ],
  },
  {
    slug: "export-handelsdaten",
    en: "trade-intelligence",
    name: "Export- & Handelsdaten",
    title: "Exportdaten & Käufersuche: die besten Tools",
    h1: "Die besten Tools für Import-Export-Daten und Käufersuche",
    description: "Importeure und B2B-Käufer im Ausland finden: Sendungsdaten von Volza, Marktanalysen von Similarweb und Entscheider-Kontakte mit Apollo.io, Hunter oder Snov.io.",
    intro: "Exporteure finden Käufer auf zwei Wegen. Sendungsdaten zeigen, welche Unternehmen Ihr Produkt tatsächlich importieren, und Kontakttools finden die Entscheider, denen Sie schreiben können. Volza deckt mehr als 200 Länder ab, mit einem kostenlosen Tarif und bezahlten Tarifen ab 1.500 $ pro Jahr. Apollo.io, Hunter (50 Credits pro Monat) und Snov.io haben kostenlose Tarife zum Finden von E-Mail-Adressen; Snitcher zeigt, welche Unternehmen Ihre Website besuchen (geprüft im Dezember 2026).",
    faqs: [
      { q: "Wie finde ich Importeure für mein Produkt?", a: "Durchsuchen Sie Import-Export-Sendungsdaten nach Produkt oder HS-Code, um zu sehen, welche Unternehmen es importieren und von wem. Finden Sie dann deren Entscheider und nehmen Sie Kontakt auf. Volza deckt beide Schritte ab, Apollo.io ergänzt E-Mail-Sequenzen." },
      { q: "Sind Exportdaten kostenlos?", a: "Der kostenlose Tarif von Volza zeigt vollständige Daten bis Dezember 2025 und enthält 10 Kontakte (Dezember 2026). Aktuelle Daten, Downloads und mehr Kontakte erfordern einen bezahlten Tarif." },
      { q: "Wie finde ich die E-Mail-Adresse eines Unternehmens?", a: "E-Mail-Finder wie Hunter und Snov.io suchen und verifizieren Adressen anhand der Domain eines Unternehmens. Der kostenlose Tarif von Hunter enthält 50 Credits pro Monat; bezahlte Tarife starten bei 34 $ pro Monat bei jährlicher Abrechnung." },
      { q: "Kann ich sehen, welche Unternehmen meine Website besuchen?", a: "Ja. Tools zur Besuchererkennung wie Snitcher ordnen Website-Traffic Unternehmen zu, sodass Sie bei interessierten Unternehmen nachfassen können. Snitcher startet bei 49 $ pro Monat bei jährlicher Abrechnung, mit 14 Tagen kostenloser Testphase." },
    ],
  },
  {
    slug: "lead-daten",
    en: "lead-data",
    name: "Lead-Daten & Anreicherung",
    title: "B2B-Lead-Daten & Anreicherung: Top-Tools",
    h1: "Die besten Tools für B2B-Lead-Daten und Anreicherung",
    description: "Apollo.io, Hunter, Snov.io, Snitcher und Grape Leads im Vergleich: Entscheider finden, B2B-E-Mails prüfen und Firmen auf Ihrer Website erkennen.",
    intro: "Lead-Daten-Tools finden die Entscheider in einem Unternehmen und prüfen deren E-Mail-Adressen, bevor Sie Kontakt aufnehmen. Apollo.io, Hunter und Snov.io haben kostenlose Tarife; bezahlte Tarife beginnen bei 34 $ pro Monat bei Hunter, 36,75 $ bei Snov.io und 49 $ pro Nutzer bei Apollo.io (jeweils bei jährlicher Abrechnung). Snitcher zeigt, welche Unternehmen Ihre Website besuchen, ab 49 $ pro Monat bei jährlicher Abrechnung, und Grape Leads findet lokale Unternehmen ohne Website (geprüft im Dezember 2026).",
    faqs: [
      { q: "Welche B2B-Lead-Daten-Tools haben einen kostenlosen Tarif?", a: "Apollo.io, Hunter und Snov.io. Der kostenlose Tarif von Hunter enthält 50 Credits pro Monat, der kostenlose Testtarif von Snov.io 50 Credits und 100 Empfänger (offizielle Websites, Dezember 2026)." },
      { q: "Was ist der Unterschied zwischen E-Mail-Finder und Lead-Datenbank?", a: "Ein E-Mail-Finder wie Hunter sucht und prüft geschäftliche E-Mail-Adressen bei Unternehmen, die Sie bereits kennen. In einer Lead-Datenbank wie Apollo.io suchen Sie Personen nach Position, Branche und Unternehmensgröße und kontaktieren sie anschließend." },
      { q: "Kann ich sehen, welche Unternehmen meine Website besuchen?", a: "Ja. Snitcher ordnet Website-Besuche Unternehmen zu, sodass Sie bei Interessenten nachfassen können. Snitcher startet bei 49 $ pro Monat bei jährlicher Abrechnung, mit 14 Tagen kostenloser Testphase ohne Karte." },
    ],
  },
  {
    slug: "crm-vertrieb",
    en: "crm-sales",
    name: "CRM & Vertrieb",
    title: "Bestes CRM für KMU: einfache Sales-Pipelines",
    h1: "Die beste CRM-Software für kleine Unternehmen",
    description: "HubSpot, Pipedrive, Close, Copper und monday.com für kleine B2B-Vertriebsteams: kostenlose Tarife, Pipelines, Follow-up-Automatisierung und geprüfte Preise.",
    intro: "Ein CRM hält jeden Lead, jeden Deal und jedes Follow-up an einem Ort fest. Pipedrive ist für kleine Vertriebsteams gebaut: Es kostet ab 14 $ pro Nutzer und Monat (jährliche Abrechnung) und hat eine 14-tägige kostenlose Testphase (geprüft im Dezember 2026). Close startet bei 9 $ pro Monat für einen Nutzer und bietet integrierte Telefonie; monday CRM startet bei 12 $ pro Platz bei mindestens 3 Plätzen. HubSpot hat ein kostenloses CRM für bis zu 2 Nutzer, und Copper (ab 23 $ pro Platz und Monat) passt zu Teams, die in Google Workspace arbeiten.",
    faqs: [
      { q: "Gibt es ein kostenloses CRM?", a: "Ja. Das kostenlose CRM von HubSpot deckt bis zu 2 Nutzer mit Kontakten, Deals und E-Mail-Tracking ab (hubspot.com, Dezember 2026). Das kostenpflichtige Sales Hub Starter kostet 20 $ pro Platz und Monat bei monatlicher Abrechnung." },
      { q: "Was ist das beste CRM für ein kleines Unternehmen?", a: "Eines, das Ihr Team tatsächlich nutzt. Für kleine B2B-Teams ist eine visuelle Pipeline mit automatischen Follow-up-Erinnerungen wie bei Pipedrive der übliche Einstieg. Wählen Sie Close, wenn Sie überwiegend per Telefon verkaufen." },
      { q: "Welches CRM eignet sich am besten für Exporteure?", a: "Eines, das Händler-Deals und Angebote durch die einzelnen Phasen verfolgt und Ihre E-Mails synchronisiert. Ein CRM findet keine neuen Käufer von selbst; kombinieren Sie es daher mit Apollo.io oder Volza." },
    ],
  },
  {
    slug: "cold-email-zustellbarkeit",
    en: "cold-email-deliverability",
    name: "Cold E-Mail & Zustellbarkeit",
    title: "Cold-E-Mail-Zustellbarkeit: die besten Tools",
    h1: "Die besten Tools für die Zustellbarkeit von Cold E-Mails",
    description: "Instantly, Smartlead, lemlist, Woodpecker und Warmup Inbox im Vergleich: Cold E-Mails skalieren, Postfächer aufwärmen und Listen prüfen. Geprüfte Preise.",
    intro: "Cold E-Mails wirken nur, wenn sie im Posteingang landen. Sie brauchen ein Versandtool, Postfach-Warm-up und eine saubere Liste. Smartlead startet bei 39 $ pro Monat, Woodpecker bei 39 $ pro Monat bei monatlicher Abrechnung, Instantly bei 47 $ pro Monat und lemlist bei 55 $ pro Monat bei jährlicher Abrechnung; Instantly und Smartlead enthalten unbegrenzt viele E-Mail-Konten und Warm-up. Warmup Inbox hat einen kostenlosen Tarif, Abos von EmailListVerify beginnen bei 24 € pro Monat und ScaledMail richtet Google-Workspace-Postfächer ab 3,50 $ pro Postfach und Monat ein (geprüft im Dezember 2026).",
    faqs: [
      { q: "Was ist E-Mail-Zustellbarkeit?", a: "Der Anteil Ihrer E-Mails, der im Posteingang statt im Spam landet. Sie hängt von der Einrichtung von Domain und Postfach (SPF, DKIM und DMARC), Ihrem Versandvolumen, der Qualität Ihrer Liste und den Reaktionen der Empfänger ab." },
      { q: "Brauche ich E-Mail-Warm-up für Cold E-Mails?", a: "Neue Postfächer sollten ihre Versandreputation schrittweise aufbauen. Instantly, Smartlead und lemlist enthalten Warm-up; Warmup Inbox bietet es separat an, vom kostenlosen Tarif (15 E-Mails pro Woche) bis 15 $ pro Postfach und Monat im Basic-Tarif." },
      { q: "Welches Cold-E-Mail-Tool ist am günstigsten?", a: "Der Base-Tarif von Smartlead kostet 39 $ pro Monat für 6.000 Sendungen, Woodpecker startet bei 39 $ pro Monat für 5.000 E-Mails bei monatlicher Abrechnung. Der Growth-Tarif von Instantly kostet 47 $ pro Monat mit unbegrenzt vielen E-Mail-Konten und Warm-up (offizielle Websites, Dezember 2026)." },
    ],
  },
  {
    slug: "linkedin-automatisierung",
    en: "linkedin-automation",
    name: "LinkedIn-Automatisierung & Social Selling",
    title: "LinkedIn-Automatisierung: die besten Tools",
    h1: "Die besten Tools für LinkedIn-Automatisierung und Social Selling",
    description: "Expandi, Salesflow, Buzz.ai, Taplio und AuthoredUp im Vergleich: LinkedIn-Outreach automatisieren und Beiträge schreiben, die B2B-Leads bringen.",
    intro: "LinkedIn-Tools erfüllen eine von zwei Aufgaben. Outreach-Tools versenden Kontaktanfragen und Nachrichtensequenzen für Sie: Expandi startet bei 79 $ pro Monat und LinkedIn-Konto bei jährlicher Abrechnung, Buzz.ai bei 59 $ pro Lizenz und Monat bei jährlicher Abrechnung und Salesflow bei 99 $ pro Lizenz und Monat. Content-Tools helfen beim Schreiben von Beiträgen, die Leads bringen: AuthoredUp startet bei 16,63 $ pro Monat bei jährlicher Abrechnung, und Taplio bietet 7 Tage kostenlose Testphase (geprüft im Dezember 2026).",
    faqs: [
      { q: "Ist LinkedIn-Automatisierung sicher für mein Konto?", a: "LinkedIn begrenzt, wie viele Einladungen und Nachrichten Sie senden können, und schränkt Automatisierung in seiner Nutzervereinbarung ein; ein Restrisiko bleibt also immer. Halten Sie das Tagesvolumen niedrig, personalisieren Sie Ihre Nachrichten und hören Sie auf, wenn LinkedIn eine Warnung anzeigt." },
      { q: "Welche Tools für LinkedIn-Automatisierung haben eine kostenlose Testphase?", a: "Expandi und Salesflow bieten 7 Tage kostenlose Testphase, Salesflow ohne Karte. Buzz.ai können Sie kostenlos starten (offizielle Websites, Dezember 2026)." },
      { q: "Brauche ich ein Outreach-Tool oder ein Content-Tool?", a: "Nutzen Sie ein Outreach-Tool wie Expandi oder Salesflow, um Gespräche mit Personen Ihrer Wahl zu beginnen. Nutzen Sie ein Content-Tool wie AuthoredUp oder Taplio, wenn Käufer über Ihre Beiträge zu Ihnen kommen sollen. Viele Gründer nutzen je eines." },
    ],
  },
  {
    slug: "e-commerce",
    en: "ecommerce",
    name: "E-Commerce",
    title: "Die besten E-Commerce-Tools für Onlinehändler",
    h1: "Die besten E-Commerce-Plattformen und Tools für Onlinehändler",
    description: "Shopify, Printify, Spocket, Gorgias, Pricefy und Goflow im Vergleich: Shop-Baukasten, Print-on-Demand, Dropshipping, Helpdesk und Preisüberwachung.",
    intro: "Die meisten Onlinehändler starten mit einer Shop-Plattform. Shopify kostet ab 29 $ pro Monat (Basic, jährliche Abrechnung). Ergänzen Sie eine Produktquelle (Print-on-Demand wie Printify oder Dropshipping-Lieferanten wie Spocket), einen Helpdesk wie Gorgias und Pricefy, um die Preise der Konkurrenz zu beobachten (kostenlos für 50 SKUs). Preise geprüft im Dezember 2026.",
    faqs: [
      { q: "Was kostet Shopify?", a: "Shopify Basic kostet 29 $ pro Monat bei jährlicher oder 39 $ bei monatlicher Abrechnung, nach einer 3-tägigen kostenlosen Testphase und 3 Monaten für 1 $ pro Monat (shopify.com, Dezember 2026). Kartengebühren starten in den USA bei 2,9 % + 30 ¢." },
      { q: "Wie verfolge ich die Preise der Konkurrenz für meinen Onlineshop?", a: "Ein Preisüberwachungstool wie Pricefy prüft Websites der Konkurrenz und Marktplätze wie Amazon und kann Ihre Produkte automatisch neu bepreisen. Der kostenlose Tarif deckt 50 SKUs ab; bezahlte Tarife starten bei 37 $ pro Monat bei jährlicher Abrechnung." },
    ],
  },
  {
    slug: "amazon-marktplatz-tools",
    en: "marketplace-seller-tools",
    name: "Amazon- & Marktplatz-Tools",
    title: "Die besten Tools für Amazon-Seller",
    h1: "Die besten Tools für Amazon- und Marktplatz-Seller",
    description: "Helium 10, SellerApp und sellerboard im Vergleich: Produkt- und Keyword-Recherche, Listings, PPC-Automatisierung und echte Gewinnanalyse für Amazon-Seller.",
    intro: "Wer aus dem Ausland auf Amazon verkauft, braucht drei Dinge: Produkte und Keywords finden, Werbung schalten und den echten Gewinn nach Gebühren kennen. Helium 10 deckt Recherche, Listings und Werbung ab 129 $ pro Monat ab, SellerApp hat einen kostenlosen Tarif und PPC-Automatisierung ab 149 $ pro Monat, und sellerboard misst den echten Gewinn ab 15 $ pro Monat mit 1 Monat kostenloser Testphase. Preise geprüft im Dezember 2026.",
    faqs: [
      { q: "Gibt es ein kostenloses Tool für Amazon-Seller?", a: "Ja. SellerApp hat einen Freemium-Tarif ohne Kreditkarte, und sellerboard bietet 1 Monat kostenlose Testphase (offizielle Websites, Dezember 2026)." },
      { q: "Brauche ich Helium 10, um auf Amazon zu starten?", a: "Nein. Es ist die umfassendste Suite, lohnt sich mit 129 $ pro Monat aber erst bei regelmäßigen Verkäufen. Viele neue Seller starten mit einem kostenlosen Tarif und einem Gewinn-Tracker." },
    ],
  },
  {
    slug: "marketing-automatisierung",
    en: "marketing-automation",
    name: "Marketing-Automatisierung",
    title: "Die beste E-Mail-Marketing-Software für KMU",
    h1: "Die beste Software für E-Mail-Marketing und Automatisierung",
    description: "Brevo, MailerLite, Omnisend, beehiiv und ActiveCampaign für E-Mail-, SMS- und WhatsApp-Marketing im Vergleich: kostenlose Tarife und geprüfte Preise.",
    intro: "Die meisten kleinen Unternehmen sollten mit E-Mail beginnen. Brevo (300 E-Mails pro Tag), MailerLite (250 Abonnenten) und Omnisend (250 Kontakte) haben alle kostenlose Tarife; bezahlte Tarife starten bei 9 $ pro Monat bei Brevo, 10,80 $ bei MailerLite (jährliche Abrechnung) und 16 $ bei Omnisend. Omnisend und Privy sind für Onlineshops gebaut, beehiiv für Newsletter, Wati oder Heyy für WhatsApp (geprüft im Dezember 2026).",
    faqs: [
      { q: "Gibt es kostenlose E-Mail-Marketing-Software?", a: "Ja. Der kostenlose Tarif von Brevo versendet 300 E-Mails pro Tag, der von MailerLite deckt 250 Abonnenten und 2.500 E-Mails pro Monat ab, und der von beehiiv bis zu 2.500 Newsletter-Abonnenten (offizielle Websites, Dezember 2026)." },
      { q: "Welches E-Mail-Marketing-Tool ist am besten für Shopify-Shops?", a: "Omnisend und Privy sind für E-Commerce gebaut: Pop-ups, Warenkorbabbruch-Flows und SMS. Omnisend hat einen kostenlosen Tarif (250 Kontakte, 500 E-Mails pro Monat) und bezahlte Tarife ab 16 $ pro Monat." },
      { q: "Kann ich WhatsApp-Marketingkampagnen versenden?", a: "Brevo enthält WhatsApp-Kampagnen nur im Professional-Tarif (499 $ pro Monat). Spezialisierte Tools wie Wati und Heyy sind rund um die WhatsApp Business API gebaut; Heyy ergänzt einen KI-Agenten, der Nachrichten beantwortet." },
    ],
  },
  {
    slug: "seo-social-media",
    en: "seo-social",
    name: "SEO & Social Media",
    title: "Die besten SEO- & Social-Media-Tools für KMU",
    h1: "Die besten Tools für SEO und Social-Media-Management",
    description: "Semrush, Search Atlas, Hootsuite und Buffer im Vergleich: Keyword-Recherche, Sichtbarkeit in der KI-Suche und Planung von Beiträgen, mit geprüften Preisen.",
    intro: "Um bei Google und in KI-Antworten gefunden zu werden, beginnen Sie mit einem SEO-Tool: Semrush hat einen kostenlosen Tarif (10 Berichte pro Tag) und bezahlte Tarife ab 117,33 $ pro Monat bei jährlicher Abrechnung; Search Atlas startet bei 99 $ pro Monat und ergänzt OTTO, einen KI-Agenten, der On-Page-SEO-Korrekturen auf Ihrer Website umsetzt. Zum Veröffentlichen in sozialen Medien ist Buffer für 3 Kanäle kostenlos und kostet danach 5 $ pro Kanal und Monat; Hootsuite startet für Teams bei 69 $ pro Nutzer und Monat (geprüft im Dezember 2026).",
    faqs: [
      { q: "Gibt es ein kostenloses SEO-Tool für kleine Unternehmen?", a: "Semrush hat einen kostenlosen Tarif mit 10 Berichten pro Tag – genug, um einige Keywords und Wettbewerber zu prüfen. Vollständige Keyword-Recherche und Website-Audits erfordern einen bezahlten Tarif ab 117,33 $ pro Monat bei jährlicher Abrechnung (semrush.com, Dezember 2026)." },
      { q: "Was ist das günstigste Tool zur Planung von Social-Media-Beiträgen?", a: "Der kostenlose Tarif von Buffer deckt 3 Kanäle ab. Bezahlte Tarife kosten 5 $ pro Kanal und Monat bei jährlicher Abrechnung oder 6 $ bei monatlicher (buffer.com, Dezember 2026)." },
      { q: "Buffer oder Hootsuite?", a: "Buffer ist einfacher und günstiger für wenige Kanäle. Hootsuite startet bei 69 $ pro Nutzer und Monat bei jährlicher Abrechnung, mit 14 Tagen kostenloser Testphase; ab dem Standard-Tarif kommen ein gemeinsamer Posteingang und Social Listening hinzu." },
      { q: "Wie erscheine ich in KI-Suchen wie ChatGPT?", a: "Klare Seiten, die echte Fragen beantworten, mit strukturierten Daten und Erwähnungen auf vertrauenswürdigen Websites helfen. Semrush und Search Atlas verfolgen beide, wie Ihre Marke in KI-generierten Antworten erscheint." },
    ],
  },
  {
    slug: "ki-sichtbarkeit",
    en: "ai-search-visibility",
    name: "KI-Sichtbarkeit (GEO & AEO)",
    title: "KI-Sichtbarkeit (GEO & AEO): die besten Tools",
    h1: "Die besten Tools für Sichtbarkeit in der KI-Suche (GEO und AEO)",
    description: "Alli AI, BabyLoveGrowth und SEOSpace im Vergleich: von ChatGPT, Perplexity und Googles KI-Antworten gefunden und zitiert werden, KI-Sichtbarkeit messen.",
    intro: "GEO (Generative Engine Optimisation) und AEO (Answer Engine Optimisation) helfen KI-Assistenten, Ihre Website zu finden, zu verstehen und zu zitieren. Alli AI setzt technische SEO-, AEO- und GEO-Korrekturen automatisch um und liefert KI-Crawlern vorgerenderte Seiten aus, mit 10 Tagen kostenloser Testphase. BabyLoveGrowth schreibt und veröffentlicht Artikel und misst die Sichtbarkeit in Google, ChatGPT und Perplexity, ab 59 $ pro Monat. SEOSpace misst die KI-Sichtbarkeit von Squarespace-Websites ab 19 $ pro Website und Monat (geprüft im Dezember 2026).",
    faqs: [
      { q: "Was ist der Unterschied zwischen SEO, GEO und AEO?", a: "SEO hilft Ihnen, in klassischen Suchergebnissen zu ranken. GEO und AEO helfen KI-Tools wie ChatGPT, Perplexity und Googles KI-Antworten, Ihre Inhalte aufzugreifen und zu zitieren. Die Grundlagen überschneiden sich: klare Antworten, gut strukturierte Seiten und Seiten, die Crawler lesen können." },
      { q: "Kann ich messen, ob ChatGPT meine Marke erwähnt?", a: "Ja. BabyLoveGrowth misst die Sichtbarkeit in Google, ChatGPT und Perplexity, SEOSpace die KI-Sichtbarkeit von Squarespace-Websites." },
      { q: "Was kosten Tools für KI-Sichtbarkeit?", a: "SEOSpace startet bei 19 $ pro Website und Monat, BabyLoveGrowth bei 59 $ pro Monat für 30 Artikel. Alli AI bietet 10 Tage kostenlose Testphase; die Tarifpreise waren bei unserer Prüfung nicht auf der Preisseite angegeben (offizielle Websites, Dezember 2026)." },
    ],
  },
  {
    slug: "ki-tools",
    en: "ai-tools",
    name: "KI-Tools für Unternehmen",
    title: "Die besten KI-Tools für KMU: Agenten & Stimme",
    h1: "Die besten KI-Tools und KI-Agenten für kleine Unternehmen",
    description: "KI-Assistenten und -Agenten (Sintra, Lindy, Fyxer, Julius) plus ElevenLabs, Gamma und AdCreative.ai für Stimme, Folien und Anzeigen. Geprüfte Preise.",
    intro: "Kleine Unternehmen erzielen die schnellsten Erfolge mit KI, die eine bestimmte Aufgabe übernimmt: ElevenLabs für Voiceovers und Synchronisation, Gamma für Präsentationen, AdCreative.ai oder Superscale für Anzeigenmotive, Fyxer zum Entwerfen von E-Mail-Antworten (kostenloser Tarif; Pro ab 37 $ pro Monat bei jährlicher Abrechnung) und Julius für Datenanalyse (ab 16 $ pro Monat bei jährlicher Abrechnung). KI-Agenten-Plattformen wie Lindy (49,99 $ pro aktivem Nutzer und Monat) und Sintra führen ganze Workflows aus (Preise geprüft im Dezember 2026).",
    faqs: [
      { q: "Was ist ein KI-Agent für Unternehmen?", a: "Software, die mehrstufige Aufgaben für Sie erledigt, etwa E-Mails beantworten, Termine buchen oder Ihr CRM aktualisieren, statt nur Fragen zu beantworten. Lindy, Viktor und Sintra sind Beispiele." },
      { q: "Gibt es kostenlose KI-Tools für kleine Unternehmen?", a: "Ja. Fyxer und Julius haben kostenlose Tarife mit monatlichen Credits, und Superscale gibt 3 kostenlose Anzeigen-Credits pro Tag (offizielle Websites, Dezember 2026). Bezahlte Tarife bieten mehr Credits und Team-Funktionen." },
    ],
  },
  {
    slug: "creator-digitale-produkte",
    en: "creator-digital-products",
    name: "Creator & digitale Produkte",
    title: "Tools für Creator & digitale Produkte",
    h1: "Die besten Tools für Creator und digitale Produkte",
    description: "Audiorista, WebinarGeek, AhaSlides und Eurekaa im Vergleich: Marken-Apps, Webinare, interaktive Sessions und Kursrecherche für Creator und digitale Produkte.",
    intro: "Wer Kurse, Mitgliedschaften oder Inhalte verkauft, braucht einen Ort zur Auslieferung, ein Format für Live-Sessions und eine verlässliche Content-Routine. Audiorista erstellt eigene iOS-, Android- und Web-Apps (Demo 29 $ pro Monat; Lite 240 $ pro Monat mit 30 Tagen kostenloser Testphase), WebinarGeek bietet Live- und automatisierte Webinare (Premium 59 € pro Monat bei jährlicher Abrechnung) und AhaSlides ergänzt Umfragen und Quiz (kostenlos für bis zu 50 Teilnehmende). Eurekaa prüft die Nachfrage vor dem Kursaufbau (ab 14 $ pro Monat bei jährlicher Abrechnung) und AuthoredUp hilft beim Schreiben auf LinkedIn (ab 16,63 $ pro Monat bei jährlicher Abrechnung). Preise geprüft im Dezember 2026.",
    faqs: [
      { q: "Wie starte ich eine eigene App für meine Kurse oder meinen Podcast?", a: "Mit Audiorista veröffentlichen Sie ohne Programmierung eine eigene iOS-, Android- und Web-App und behalten die Kontrolle über Abos und Nutzerdaten. Echte Marken-Apps beginnen im Lite-Tarif bei 240 $ pro Monat, mit 30 Tagen kostenloser Testphase (offizielle Website, Dezember 2026)." },
      { q: "Gibt es ein kostenloses Tool für interaktive Sessions?", a: "Ja. AhaSlides hat einen kostenlosen Tarif für Live-Sessions mit bis zu 50 Teilnehmenden, mit Umfragen, Quiz und Q&A. Bezahlte Tarife starten bei 7,95 $ pro Monat bei jährlicher Abrechnung." },
    ],
  },
  {
    slug: "website-no-code",
    en: "website-no-code",
    name: "Website & No-Code",
    title: "Die besten Website-Baukästen für KMU",
    h1: "Die besten Website-Baukästen für kleine Unternehmen",
    description: "Webflow, Wix, Squarespace, Framer, Durable und Lovable im Vergleich: Website-Baukästen mit KI, kostenlose Tarife und geprüfte Startpreise für KMU.",
    intro: "Wix und Framer haben kostenlose Tarife; bezahlte Tarife starten bei etwa 17 $ pro Monat bei Wix (Light, jährliche Abrechnung), 19 $ bei Squarespace (Basic, jährliche Abrechnung) und 22 $ bei Durable (Launch, jährliche Abrechnung). Durable und Lovable erstellen mit KI eine erste Version aus einer Textbeschreibung. Um in mehrere Länder zu verkaufen, ergänzen Sie Clonable, um Ihre Website zu übersetzen, oder Geo Targetly, um jedem Land eigene Inhalte zu zeigen (geprüft im Dezember 2026).",
    faqs: [
      { q: "Was ist der günstigste Website-Baukasten für ein kleines Unternehmen?", a: "Wix, Framer und Durable haben alle kostenlose Tarife mit Einschränkungen. Bezahlte Tarife starten bei rund 10 $ pro Monat bei Framer, etwa 17 $ bei Wix und 19 $ bei Squarespace (offizielle Websites, Dezember 2026)." },
      { q: "Kann KI meine Unternehmenswebsite erstellen?", a: "Ja. Durable erstellt aus einer kurzen Beschreibung eine Website mit CRM und Buchungsfunktion, und Lovable baut komplette Web-Apps aus einem Prompt. Texte, Bilder und Seiten können Sie danach selbst bearbeiten." },
      { q: "Wie übersetze ich meine Website für Kunden in anderen Ländern?", a: "Nutzen Sie eine Übersetzungsschicht wie Clonable, die Ihre Website mit KI in mehr als 140 Sprachen klont und übersetzt, synchron hält und SEO-freundliche Sprachversionen bereitstellt." },
    ],
  },
  {
    slug: "domains-hosting",
    en: "domains-hosting",
    name: "Domains & Hosting",
    title: "Webhosting & Domains für kleine Unternehmen",
    h1: "Die besten Domains und Webhosting-Anbieter für kleine Unternehmen",
    description: "Hostinger, Namecheap, Cloudways und Kinsta im Vergleich: Domains, Shared- und WordPress-Hosting sowie Managed Cloud Server mit geprüften Preisen.",
    intro: "Die meisten neuen Unternehmen brauchen zuerst eine Domain, geschäftliche E-Mail und eine einfache Website. Hostinger startet bei 2,99 $ pro Monat bei 48 Monaten Laufzeit (Verlängerung 10,99 $) und Namecheap Shared Hosting bei 2,11 $ pro Monat bei jährlicher Abrechnung. Wachsende Shops und Agenturen wechseln zu Managed Hosting: Cloudways-Server starten bei 14 $ pro Monat mit stündlicher Abrechnung, und Kinsta bietet Premium-Managed-WordPress ab 70 $ pro Monat für zwei Websites. Preise geprüft im Dezember 2026.",
    faqs: [
      { q: "Was ist der günstigste Weg, eine Firmenwebsite zu hosten?", a: "Shared Hosting. Namecheap Stellar startet bei 2,11 $ pro Monat bei jährlicher Abrechnung und Hostinger Premium bei 2,99 $ pro Monat bei 48 Monaten Laufzeit. Prüfen Sie die Verlängerungspreise: Hostinger verlängert zu 10,99 $ pro Monat (offizielle Websites, Dezember 2026)." },
      { q: "Wann sollte ich zu Managed Hosting wechseln?", a: "Wenn Ihre Website Umsatz bringt oder stetigen Traffic hat. Mit Cloudways skalieren Sie Server stündlich ab 14 $ pro Monat, und Kinsta übernimmt WordPress für Sie mit Support 24/7." },
    ],
  },
  {
    slug: "website-uebersetzung",
    en: "website-translation",
    name: "Website-Übersetzung & Lokalisierung",
    title: "Website-Lokalisierung: Software im Vergleich",
    h1: "Software zur Website-Lokalisierung für internationales Wachstum",
    description: "Weglot, WPML, Clonable, Localize und Geo Targetly im Vergleich: Website übersetzen, mehrsprachiges SEO umsetzen und jedem Land die richtige Version zeigen.",
    intro: "Um in einem neuen Land zu verkaufen, braucht Ihre Website die Landessprache, und Suchmaschinen müssen jede Version finden. Weglot funktioniert auf über 70 Plattformen, mit kostenlosem Tarif und bezahlten Tarifen ab 15 € pro Monat; WPML ist die WordPress-Lösung ab 39 € pro Jahr; Clonable hat einen kostenlosen Tarif und bezahlte Tarife ab 49 € pro Monat. Localize passt zu größeren SaaS-Unternehmen, ab 25.000 $ pro Jahr. Geo Targetly zeigt jedem Besucher die passende Länderversion, ab 9 $ pro Monat bei jährlicher Abrechnung (geprüft im Dezember 2026).",
    faqs: [
      { q: "Wie übersetze ich meine Website am günstigsten?", a: "Weglot und Clonable haben beide kostenlose Tarife: Weglot deckt 2.000 Wörter in 1 Sprache ab, Clonable 20 übersetzte Seiten. Unter WordPress startet WPML bei 39 € pro Jahr (offizielle Websites, Dezember 2026)." },
      { q: "Welches Übersetzungstool ist am besten für WordPress und WooCommerce?", a: "WPML läuft direkt in WordPress und übersetzt WooCommerce-Produkte, Checkout und E-Mails; der Tarif Multilingual CMS kostet 99 € pro Jahr für 3 Websites. Weglot verbindet sich ebenfalls mit WordPress und WooCommerce und ist schneller eingerichtet, rechnet aber nach Wortkontingent ab." },
      { q: "Helfen übersetzte Seiten beim internationalen SEO?", a: "Ja, wenn Suchmaschinen jede Sprachversion finden. Weglot und Clonable legen eigene Sprach-URLs an, Clonable ergänzt hreflang-Tags und WPML bietet SEO-Einstellungen für jede Sprache." },
    ],
  },
  {
    slug: "kundenservice",
    en: "customer-support",
    name: "Kundenservice",
    title: "Die beste KI-Kundenservice-Software für KMU",
    h1: "Die beste KI-Software für Kundenservice und Live-Chat",
    description: "Tidio, Chatbase, eDesk, Algomo und Weav im Vergleich: KI-Support-Agenten, Live-Chat und Helpdesks für Onlinehändler, mit geprüften Preisen.",
    intro: "KI-Support-Agenten beantworten heute die meisten Routinefragen, bevor ein Mensch sie sieht. Tidio kombiniert Live-Chat und einen KI-Agenten für kleine Shops. Chatbase erstellt einen KI-Agenten, der mit Ihren Inhalten trainiert wird (ab 32 $ pro Monat bei jährlicher Abrechnung). eDesk ist ein Helpdesk für Marktplatzverkäufer auf Amazon, eBay und Shopify (ab 45 $ pro Platz). Algomo hat einen kostenlosen Tarif und antwortet auf WhatsApp, Instagram und im Web-Chat (geprüft im Dezember 2026).",
    faqs: [
      { q: "Welche Kundenservice-Software ist am besten für E-Commerce?", a: "Wenn Sie auf mehreren Marktplätzen verkaufen, spart ein Helpdesk, der Bestelldaten von Amazon, eBay und Ihrem Shop zusammenführt, etwa eDesk, die meiste Zeit. Kleine Shops können mit Live-Chat plus einem KI-Agenten wie Tidio starten." },
      { q: "Kann ein KI-Chatbot Kunden in anderen Sprachen antworten?", a: "Ja. Mehrsprachige KI-Agenten wie Algomo antworten in der Sprache des Kunden. Prüfen Sie die Sprachliste jedes Anbieters, bevor Sie sich für einen Markt darauf verlassen." },
    ],
  },
  {
    slug: "business-telefonie",
    en: "business-phone",
    name: "Business-Telefonie & virtuelle Nummern",
    title: "Business-Telefonie & virtuelle Nummern",
    h1: "Die besten Telefonanlagen und virtuellen Nummern für Unternehmen",
    description: "Aircall, Quo (OpenPhone), RingCentral und Zadarma im Vergleich: Cloud-Telefonanlagen, lokale virtuelle Nummern und KI-Anruffunktionen für kleine Teams.",
    intro: "Eine lokale Telefonnummer schafft Vertrauen, wenn Sie im Ausland verkaufen, und eine Cloud-Telefonanlage lässt Ihr Team von überall annehmen. Quo startet bei 15 $ pro Nutzer und Monat bei jährlicher Abrechnung, RingCentral bei 20 $ pro Nutzer und Monat bei jährlicher Zahlung und Aircall bei 30 $ pro Lizenz und Monat mit über 250 Integrationen. Zadarma bietet eine kostenlose Cloud-Telefonanlage und virtuelle Nummern mit Preisen je Land. Preise geprüft im Dezember 2026.",
    faqs: [
      { q: "Wie bekomme ich aus dem Ausland eine US- oder UK-Telefonnummer?", a: "Nutzen Sie einen Cloud-Telefonanbieter mit virtuellen Nummern. Quo bietet eine US- oder kanadische Nummer ab 15 $ pro Nutzer und Monat bei jährlicher Abrechnung, und Aircall und Zadarma bieten lokale Nummern in vielen Ländern (offizielle Websites, Dezember 2026)." },
      { q: "Welches Business-Telefon funktioniert mit meinem CRM?", a: "Aircall hat über 250 Integrationen, darunter HubSpot, Salesforce und Pipedrive, sodass Anrufe und Notizen automatisch synchronisiert werden." },
    ],
  },
  {
    slug: "produktivitaet",
    en: "productivity",
    name: "Produktivität",
    title: "Die besten Produktivitäts- & E-Signatur-Tools",
    h1: "Die besten Tools für Produktivität, Terminplanung und E-Signaturen",
    description: "ClickUp, Miro, Cal.com, Granola, signNow und Signeasy im Vergleich: Projektmanagement, Whiteboards, Terminbuchung, KI-Meetingnotizen und E-Signaturen.",
    intro: "Kleine Teams brauchen meist vier Dinge: einen Ort zur Arbeitsverwaltung (ClickUp oder Miro für visuelle Planung ab 8 $ pro Mitglied und Monat), eine Buchungsseite (Cal.com ist für Einzelpersonen kostenlos), KI-Meetingnotizen (Granola hat einen kostenlosen Tarif) und E-Signaturen. signNow startet bei 8 $ pro Monat bei jährlicher Abrechnung und Signeasy bei 7 $ pro Monat (geprüft im Dezember 2026).",
    faqs: [
      { q: "Was ist das günstigste E-Signatur-Tool?", a: "Signeasy Personal startet bei 7 $ pro Monat bei jährlicher Abrechnung (zeitlich begrenzter Rabatt; Listenpreis 10 $), signNow Business bei 8 $ pro Monat bei jährlicher Abrechnung mit unbegrenzten Nutzern und 100 Einladungen pro Jahr (offizielle Websites, Dezember 2026)." },
      { q: "Gibt es ein kostenloses Tool zur Terminplanung?", a: "Ja. Cal.com ist für Einzelpersonen kostenlos, mit unbegrenzten Buchungslinks und Kalendern. Team-Funktionen starten bei 12 $ pro Nutzer und Monat bei jährlicher Abrechnung." },
    ],
  },
  {
    slug: "mitarbeiter-monitoring",
    en: "employee-monitoring",
    name: "Mitarbeiter-Monitoring & Workforce Analytics",
    title: "Mitarbeiter-Monitoring & Workforce Analytics",
    h1: "Die besten Tools für Mitarbeiter-Monitoring und Workforce Analytics",
    description: "Insightful, Hubstaff, Time Doctor, ActivTrak, DeskTime und Mera Work im Vergleich: Zeiterfassung, Aktivitätsdaten und Auslastungsanalysen für Remote-Teams.",
    intro: "Tools für Mitarbeiter-Monitoring erfassen Zeit und Aktivität, damit Sie Arbeitslast, Kapazität und Zeitverwendung in Remote- oder Hybrid-Teams sehen. ActivTrak ist für bis zu 3 Mitarbeiter kostenlos; bezahlte Tarife beginnen bei 3 $ pro Nutzer und Monat bei Mera Work, 4,99 $ pro Lizenz bei Hubstaff, 6,42 $ pro Nutzer bei DeskTime, 8 $ pro Lizenz bei Insightful, 10 $ pro Mitarbeiter bei ActivTrak und 12 $ pro Nutzer bei Time Doctor (jeweils bei jährlicher Abrechnung). Sagen Sie Ihrem Team immer, was erfasst wird, und prüfen Sie vorher das lokale Recht (geprüft im Dezember 2026).",
    faqs: [
      { q: "Ist Mitarbeiter-Monitoring legal?", a: "Das hängt vom Land ab. In vielen Ländern, auch in der EU und im UK, müssen Sie Mitarbeitern sagen, was Sie erfassen und warum, und Funktionen wie Screenshots erfordern besondere Sorgfalt. Prüfen Sie lokales Recht und Ihre Arbeitsverträge, bevor Sie ein Tool einführen." },
      { q: "Welches Tool für Mitarbeiter-Monitoring hat einen kostenlosen Tarif?", a: "ActivTrak ist für bis zu 3 Mitarbeiter kostenlos, Hubstaff hat einen kostenlosen Tarif für 1 Lizenz und Team Pulse einen kostenlosen Tarif für 2 Projekte. Die meisten anderen bieten 14 Tage kostenlose Testphase ohne Karte (offizielle Websites, Dezember 2026)." },
      { q: "Zeiterfassung oder Workforce Analytics: was brauche ich?", a: "Zeiterfassung (Hubstaff, DeskTime, Time Doctor) zeichnet Stunden für Abrechnung, Lohn und Projekte auf. Workforce Analytics (ActivTrak, Insightful) betrachtet Muster im ganzen Team, etwa Arbeitslast, Fokuszeit und Kapazität." },
    ],
  },
  {
    slug: "sicherheit-compliance",
    en: "security-compliance",
    name: "Sicherheit & Compliance",
    title: "DSGVO, Cookie-Consent & Passwort-Tools",
    h1: "Die besten Compliance- und Sicherheitstools für kleine Unternehmen",
    description: "1Password, Termly und Papermark im Vergleich: Passwortverwaltung, DSGVO-konforme Cookie-Einwilligung und Datenschutzerklärungen sowie sichere Datenräume.",
    intro: "Wer grenzüberschreitend verkauft, muss Datenschutzgesetze wie die DSGVO in Europa und den CCPA in Kalifornien einhalten. Termly erstellt Datenschutzerklärungen und ein Cookie-Consent-Banner (kostenloser Tarif; bezahlt ab 10 $ pro Website und Monat bei jährlicher Abrechnung). 1Password schützt die Passwörter Ihres Teams, und Papermark teilt Dokumente und Datenräume mit Tracking (kostenloser Tarif; Pro ab 24 € pro Monat). Preise geprüft im Dezember 2026.",
    faqs: [
      { q: "Brauche ich ein Cookie-Banner auf meiner Website?", a: "Wenn Besucher aus der EU oder dem Vereinigten Königreich Ihre Website nutzen und Sie nicht notwendige Cookies setzen (Analyse oder Werbung), brauchen Sie in der Regel vorher deren Einwilligung. Ein Consent-Manager wie Termly zeigt das Banner an und protokolliert die Einwilligung." },
    ],
  },
  {
    slug: "geschaeftsreisen",
    en: "business-travel",
    name: "Geschäftsreisen",
    title: "Geschäftsreise-Tools für kleine Unternehmen",
    h1: "Die besten Tools für Geschäftsreisen",
    description: "Tools für Geschäftsreisen im Vergleich: Navan für Firmenreisen, Fahrten und weltweite Konnektivität – die passenden Lösungen für kleine Unternehmen.",
    intro: "Firmenreisen, Fahrten und weltweite Konnektivität.",
    faqs: [],
  },
];

export const categoryDeByEn = (en: string) => categoriesDe.find((c) => c.en === en);
