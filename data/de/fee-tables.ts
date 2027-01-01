import type { FeeTable } from "@/data/fee-tables";

/** German versions of the fee tables in data/fee-tables.ts: same rows, same facts, same amounts. */
export const feeTablesDe: Record<string, NonNullable<FeeTable["de"]>> = {
  airwallex: {
    rows: [
      { item: "Explore-Tarif", fee: "0 $ pro Monat, bis zu 10 kostenlose Spend-Nutzer" },
      { item: "Grow-Tarif", fee: "12 $ pro aktivem Spend-Nutzer und Monat, plus Plattformgebühr je nach Teamgröße" },
      { item: "Währungsumrechnung (FX)", fee: "0,5 % über dem Interbankenkurs für Hauptwährungen, 1 % für alle anderen" },
      { item: "Inlandsüberweisungen in USD und CAD", fee: "Kostenlos" },
      { item: "SWIFT-Überweisungen in 200+ Länder", fee: "15–25 $ pro Überweisung (SHA und OUR)" },
      { item: "Firmenkarten", fee: "Unbegrenzt viele Mehrwährungskarten ohne Auslandsgebühren" },
      { item: "Annahme inländischer Karten", fee: "2,8 % + 0,30 $" },
      { item: "Annahme internationaler Karten", fee: "4,3 % + 0,30 $" },
      { item: "Lokale Zahlungsmethoden (WeChat Pay, GrabPay und 160+ weitere)", fee: "0,30 $ plus Gebühr der Zahlungsmethode" },
      { item: "Rechnungsstellung", fee: "Kostenlos" },
      { item: "Abonnements und nutzungsbasierte Abrechnung", fee: "0,5 % pro erfolgreicher Transaktion" },
      { item: "Automatische Steuerberechnung", fee: "0,4 % pro Transaktion" },
    ],
    faqs: [
      { q: "Welche Gebühren hat Airwallex?", a: "Der Explore-Tarif hat keine Monatsgebühr. Sie zahlen pro Transaktion: Die Währungsumrechnung kostet 0,5 % über dem Interbankenkurs für Hauptwährungen (1 % für andere), SWIFT-Überweisungen kosten 15–25 $ pro Stück, und Inlandsüberweisungen in USD und CAD sind kostenlos (US-Preise auf airwallex.com, Dezember 2026)." },
      { q: "Berechnet Airwallex Kartengebühren?", a: "Die Firmenkarten von Airwallex haben keine Auslandsgebühren. Wenn Sie Kartenzahlungen annehmen, berechnet Airwallex 2,8 % + 0,30 $ für inländische und 4,3 % + 0,30 $ für internationale Karten (US-Preise, Dezember 2026)." },
      { q: "Welche Payment-Gateway-Gebühren hat Airwallex?", a: "In den USA 2,8 % + 0,30 $ für inländische Karten (Visa, Mastercard, American Express, Apple Pay, Google Pay), 4,3 % + 0,30 $ für internationale Karten und 0,30 $ plus die Gebühr der Methode für lokale Zahlungsmethoden wie WeChat Pay (Dezember 2026)." },
    ],
  },
  "textexpander": {
    rows: [
      { item: "Free", fee: "0 $: bis zu 5 aktive Snippets, ohne Karte" },
      { item: "Pro", fee: "5 $ pro Nutzer und Monat" },
      { item: "Business", fee: "10 $ pro Nutzer und Monat, jährliche Abrechnung; gemeinsame Snippet-Bibliotheken für Teams" },
      { item: "Enterprise", fee: "Individuelles Angebot; mit SSO und Admin-Funktionen" },
      { item: "Monatliche Abrechnung", fee: "Teurer als jährliche Abrechnung" },
      { item: "Vorschau", fee: "30 Tage Vorschau auf erweiterte Funktionen" },
    ],
    faqs: [
      { q: "Ist TextExpander kostenlos?", a: "Ja. TextExpander hat einen Gratis-Tarif mit bis zu 5 aktiven Snippets, ohne Karte. Bezahlte Tarife starten bei 5 $ pro Nutzer und Monat für Pro (textexpander.com, Dezember 2026)." },
      { q: "Was kostet TextExpander für ein Team?", a: "TextExpander Business kostet 10 $ pro Nutzer und Monat bei jährlicher Abrechnung und bietet gemeinsame Snippet-Bibliotheken, damit ein Team dieselben Formulierungen nutzt. SSO und Admin-Funktionen gibt es mit Enterprise, dessen Preis auf Anfrage festgelegt wird (textexpander.com, Dezember 2026)." },
      { q: "Auf welchen Geräten funktioniert TextExpander?", a: "TextExpander funktioniert app-übergreifend auf Mac, Windows und in Chrome, sodass dieselben Snippets überall verfügbar sind, wo Sie tippen (textexpander.com, Dezember 2026)." },
    ],
  },
  "1password": {
    rows: [
      { item: "Teams Starter Pack", fee: "24,95 $ pro Monat für bis zu 10 Nutzer (2,49 $ pro Nutzer), jährliche Abrechnung" },
      { item: "Business", fee: "8,99 $ pro Nutzer und Monat, jährliche Abrechnung (107,88 $ pro Nutzer und Jahr); mindestens 1 Nutzer; mit SSO und Identity-Provider-Anbindung" },
      { item: "Enterprise Password Manager", fee: "Individuelles Angebot" },
      { item: "Individual (privat)", fee: "3,99 $ pro Monat, jährliche Abrechnung" },
      { item: "Families (privat, 5 Nutzer)", fee: "5,99 $ pro Monat, jährliche Abrechnung" },
      { item: "Kostenloser Test", fee: "14 Tage, ohne Kreditkarte" },
    ],
    faqs: [
      { q: "Was kostet 1Password Business pro Nutzer?", a: "1Password Business kostet 8,99 $ pro Nutzer und Monat bei jährlicher Abrechnung, also 107,88 $ pro Nutzer und Jahr (in Euro 7,99 € pro Nutzer und Monat). Kleine Teams können das Teams Starter Pack für 24,95 $ pro Monat für bis zu 10 Nutzer wählen (1password.com, Dezember 2026)." },
      { q: "Was kostet der 1Password SaaS Manager?", a: "1Password veröffentlicht keinen Preis für den SaaS Manager: Er wird auf Anfrage über den Vertrieb verkauft, auf der Enterprise-Preisseite (1password.com, Januar 2027)." },
      { q: "Gibt es bei 1Password Rabatte für gemeinnützige Organisationen?", a: "Ja. 1Password bietet nach eigenen Angaben Rabatte für berechtigte Organisationen, etwa gemeinnützige Organisationen und Journalisten, sowie individuelle Mengenpreise; beides fragen Sie beim Vertrieb an (1password.com, Dezember 2026)." },
    ],
  },
  "zoho-books": {
    rows: [
      { item: "Free", fee: "0 $: Rechnungen, Ausgaben, Bankabgleich, 1099-Formulare und 50+ Berichte; 1 Nutzer + 1 Steuerberater" },
      { item: "Standard", fee: "15 $ pro Organisation und Monat bei jährlicher Abrechnung (20 $ monatlich): Bank-Feeds, Sales Tax, eigene Berichte, API; 3 Nutzer" },
      { item: "Professional", fee: "40 $ pro Monat bei jährlicher Abrechnung: mehrere Währungen, Lager, Projekte, Bestellungen; 5 Nutzer" },
      { item: "Premium", fee: "60 $ pro Monat bei jährlicher Abrechnung: Budgets, Cashflow-Prognose, Anlagevermögen, Lieferantenportal; 10 Nutzer" },
      { item: "Zusätzliche Nutzer", fee: "2,50 $ pro Nutzer und Monat bei jährlicher Abrechnung (3 $ monatlich); keine Add-ons im Free-Tarif" },
      { item: "Kostenloser Test", fee: "14 Tage für bezahlte Tarife" },
    ],
    faqs: [
      { q: "Was kostet Zoho Books?", a: "Zoho Books hat einen Gratis-Tarif; die kostenpflichtigen Tarife kosten in den USA 15 $ (Standard, 3 Nutzer), 40 $ (Professional, 5 Nutzer) und 60 $ (Premium, 10 Nutzer) pro Organisation und Monat bei jährlicher Abrechnung, oder 20 $ pro Monat für Standard bei monatlicher Abrechnung. Weitere Nutzer kosten 2,50 $ pro Monat bei jährlicher Abrechnung, und die kostenpflichtigen Tarife haben 14 Tage kostenlosen Test (zoho.com, Dezember 2026)." },
      { q: "Ist Zoho Books kostenlos?", a: "Ja. Zoho Books hat einen Gratis-Tarif für 1 Nutzer plus 1 Steuerberater, mit Rechnungen, Angeboten, Ausgaben, Bankabgleich, 1099-Verwaltung und 50+ Berichten. Bezahlte Tarife beginnen bei 15 $ pro Organisation und Monat bei jährlicher Abrechnung und lassen sich 14 Tage kostenlos testen (zoho.com, Dezember 2026)." },
      { q: "Welcher Zoho-Books-Tarif unterstützt mehrere Währungen?", a: "Buchungen in mehreren Währungen und Lagerverwaltung gibt es ab Professional, für 40 $ pro Organisation und Monat bei jährlicher Abrechnung in den USA, mit 5 Nutzern (zoho.com, Dezember 2026). Preise ohne lokale Steuern." },
    ],
  },
  xero: {
    rows: [
      { item: "Early", fee: "27 $ pro Monat: Angebote, 20 Rechnungen und 5 Eingangsrechnungen pro Monat, Bankabgleich, Sales Tax" },
      { item: "Growing", fee: "59 $ pro Monat: keine Rechnungslimits, automatischer Bankabgleich, 60-Tage-Cashflow-Prognose" },
      { item: "Established", fee: "97 $ pro Monat: dazu mehrere Währungen, Projekte, Spesenabrechnung und 180-Tage-Prognose" },
      { item: "AI-Automate-Add-on (nur Early)", fee: "5 $ pro Monat" },
      { item: "Xero Payroll, powered by Gusto", fee: "36 $ pro Monat + 6 $ pro Mitarbeiter oder Freelancer" },
      { item: "Nutzer", fee: "Keine Lizenzgebühren pro Nutzer" },
    ],
    faqs: [
      { q: "Was kostet die Buchhaltungssoftware Xero in den USA?", a: "Xero hat drei US-Tarife: Early für 27 $ pro Monat, Growing für 59 $ und Established für 97 $, ohne Lizenzgebühren pro Nutzer. Payroll über Gusto kostet 36 $ pro Monat plus 6 $ pro Person (xero.com, Dezember 2026). Preise ohne Steuern." },
      { q: "Welcher Xero-Tarif unterstützt mehrere Währungen?", a: "Nur Established (97 $ pro Monat in den USA) enthält mehrere Währungen, dazu Projekt-Tracking und Spesenabrechnung (xero.com, Dezember 2026)." },
    ],
  },
  dext: {
    rows: [
      { item: "Business-Tarif (5 Nutzer, 250 Belege pro Monat)", fee: "302,50 $ pro Jahr bei jährlicher Abrechnung (25,21 $ pro Monat), ohne MwSt.; jährliche Abrechnung ist bis zu 20 % günstiger als monatliche" },
      { item: "Jeder Nutzer über 5", fee: "Erhöht Ihr Kontingent um 50 Belege pro Monat" },
      { item: "Kontoauszug-Erfassung", fee: "Ab 13 $ pro Monat oder 0,32 $ pro Beleg nach Verbrauch" },
      { item: "Positionen-Erfassung", fee: "Ab 20,50 $ pro Monat oder 0,50 $ pro Beleg nach Verbrauch" },
      { item: "Lieferantenauszug-Erfassung", fee: "Ab 20,50 $ pro Monat oder 0,50 $ pro Beleg nach Verbrauch" },
      { item: "Commerce Lite", fee: "Ab 7,50 $ pro Monat" },
      { item: "Steuerkanzleien (Partner-Tarife)", fee: "Preis pro Mandant, mindestens 10 Mandanten; Angebot auf Dexts Partner-Preisseite" },
    ],
    faqs: [
      { q: "Was kostet Dext?", a: "Dext Business kostet 302,50 $ pro Jahr bei jährlicher Abrechnung (25,21 $ pro Monat) für 5 Nutzer und 250 Belege pro Monat, ohne MwSt. Die jährliche Abrechnung ist bis zu 20 % günstiger als die monatliche, und jeder weitere Nutzer bringt 50 Belege pro Monat dazu (dext.com, Dezember 2026)." },
      { q: "Was kostet Dext für Steuerkanzleien?", a: "Kanzleien zahlen pro Mandant, mit mindestens 10 Mandanten, und der Preis sinkt mit wachsender Mandantenzahl. Dext erstellt ein Angebot auf seiner Partner-Preisseite (Dezember 2026)." },
    ],
  },
  manychat: {
    rows: [
      { item: "Free", fee: "0 $: 25 aktive Kontakte pro Monat, 2 Kanäle, 1 Nutzer" },
      { item: "Essential", fee: "17 $ pro Monat oder 14 $ pro Monat bei jährlicher Abrechnung: 250 aktive Kontakte" },
      { item: "Pro", fee: "39 $ pro Monat oder 29 $ pro Monat bei jährlicher Abrechnung: 2.500 aktive Kontakte, 3 Kanäle, Manychat AI" },
      { item: "Business", fee: "99 $ pro Monat oder 69 $ pro Monat bei jährlicher Abrechnung: 7.500 aktive Kontakte, alle Kanäle" },
      { item: "Advanced", fee: "199 $ pro Monat oder 139 $ pro Monat bei jährlicher Abrechnung: 25.000 aktive Kontakte" },
      { item: "Zusätzliche aktive Kontakte (monatliche Abrechnung)", fee: "0,10 $ pro Kontakt bei Essential, 0,05 $ bei Pro, 0,025 $ bei Business, 0,004 $ bei Advanced" },
    ],
    faqs: [
      { q: "Was kostet Manychat?", a: "Manychat ist für 25 aktive Kontakte pro Monat kostenlos. Bezahlte Tarife sind Essential (17 $ pro Monat oder 14 $ bei jährlicher Abrechnung), Pro (39 $ oder 29 $), Business (99 $ oder 69 $) und Advanced (199 $ oder 139 $). Preise ohne Steuern und abhängig vom Rechnungsland (manychat.com, Dezember 2026)." },
      { q: "Was ist ein aktiver Kontakt bei Manychat?", a: "Eine Person, mit der Sie in einem monatlichen Abrechnungszeitraum über Manychat interagieren. Jeder Tarif enthält ein Monatslimit; darüber zahlen Sie eine kleine Gebühr pro zusätzlichem Kontakt, zum Beispiel 0,10 $ pro Kontakt bei Essential mit monatlicher Abrechnung." },
    ],
  },
  pipedrive: {
    rows: [
      { item: "Lite", fee: "14 $ pro Lizenz und Monat bei jährlicher Abrechnung (168 $ pro Jahr): Pipeline, Kalender und Lead-Verwaltung" },
      { item: "Growth", fee: "39 $ pro Lizenz und Monat bei jährlicher Abrechnung: volle E-Mail-Synchronisierung, Automatisierungen und Sequenzen" },
      { item: "Premium", fee: "59 $ pro Lizenz und Monat bei jährlicher Abrechnung: LeadBooster, Lead-Verteilung, Verträge und E-Signaturen" },
      { item: "Ultimate", fee: "79 $ pro Lizenz und Monat bei jährlicher Abrechnung: Datenanreicherung, Sandbox, erweiterter Telefon-Support" },
      { item: "Kostenloser Test", fee: "14 Tage, ohne Kreditkarte" },
    ],
    faqs: [
      { q: "Welche Pipedrive-Pakete gibt es?", a: "Vier Tarife, Preis pro Lizenz und Monat bei jährlicher Abrechnung: Lite 14 $, Growth 39 $, Premium 59 $ und Ultimate 79 $. Monatliche Abrechnung kostet mehr; jährliche spart bis zu 42 %. Jeder Tarif lässt sich 14 Tage kostenlos testen (pipedrive.com, Dezember 2026)." },
    ],
  },
  mercury: {
    rows: [
      { item: "Mercury (Standardkonto)", fee: "0 $ pro Monat: kein Mindestguthaben, keine Überziehungsgebühren" },
      { item: "Mercury Plus", fee: "29,90 $ pro Monat (Jahrespreis): wiederkehrende Rechnungen, bevorzugter Support" },
      { item: "Mercury Pro", fee: "299 $ pro Monat (Jahrespreis): persönlicher Ansprechpartner" },
      { item: "ACH, Inlandsüberweisungen, Echtzeitzahlungen und Schecks in USD", fee: "0 $" },
      { item: "Internationale Überweisungen in USD", fee: "0 $" },
      { item: "Internationale Überweisungen in anderen Währungen", fee: "1 % Umrechnungsgebühr" },
      { item: "Kartenzahlungen in anderen Währungen", fee: "3 % Umrechnungsgebühr" },
      { item: "Add-on Mercury Books", fee: "35 $ pro Monat" },
      { item: "Add-on Mercury Payroll", fee: "100 $ pro Monat + 50 $ pro bezahlter Person und Monat" },
    ],
    faqs: [
      { q: "Welche Bankgebühren hat Mercury?", a: "Das Standardkonto von Mercury hat keine Monatsgebühr. ACH, Inlandsüberweisungen und internationale Überweisungen in USD sind kostenlos; Zahlungen in anderen Währungen kosten 1 % Umrechnungsgebühr, Kartenzahlungen in anderen Währungen 3 % (mercury.com, Dezember 2026)." },
    ],
  },
  granola: {
    rows: [
      { item: "Basic", fee: "0 $: KI-Meeting-Notizen, KI-Chat, geteilte Ordner und Slack; 30 Tage Meeting-Verlauf" },
      { item: "Business", fee: "14 $ pro Nutzer und Monat (monatliche Abrechnung): unbegrenzter Verlauf, CRM- und Notion-Integrationen, API" },
      { item: "Enterprise", fee: "Ab 35 $ pro Nutzer und Monat: SSO, Admin-Kontrollen, HIPAA-konforme Workspaces" },
      { item: "Startups und Studierende", fee: "12 Monate Business kostenlos" },
      { item: "Gemeinnützige Organisationen", fee: "50 % Rabatt auf Business" },
      { item: "Mobile Apps", fee: "Kostenlos für iPhone, Apple Watch und Android" },
    ],
    faqs: [
      { q: "Ist Granola kostenlos?", a: "Ja. Der Basic-Tarif von Granola ist kostenlos und enthält KI-Meeting-Notizen, KI-Chat über alle Meetings und geteilte Ordner, mit 30 Tagen Meeting-Verlauf. Die mobilen Apps sind ebenfalls kostenlos (granola.ai, Dezember 2026)." },
      { q: "Was kostet Granola?", a: "Business kostet 14 $ pro Nutzer und Monat bei monatlicher Abrechnung und bringt unbegrenzten Verlauf, Integrationen und API-Zugang. Enterprise beginnt bei 35 $ pro Nutzer und Monat. Angenommene Startups und Studierende erhalten 12 Monate Business kostenlos." },
      { q: "Tritt Granola meinen Calls als Bot bei?", a: "Nein. Granola nimmt den Ton Ihres Geräts auf, sodass kein Bot dem Meeting beitritt, und funktioniert mit jeder Meeting-App auf Desktop, iOS und Android. Die Aufnahme wird nach der Transkription gelöscht, und eine optionale Nachricht informiert die anderen Teilnehmer (granola.ai, Dezember 2026)." },
      { q: "Kann ich Granola jährlich bezahlen?", a: "Business wird nur monatlich abgerechnet. Jährliche Abrechnung gibt es mit Enterprise-Verträgen über den Vertrieb von Granola. Granola rechnet pro Workspace ab, und jedes aktive Mitglied ist ein bezahlter Platz (granola.ai, Dezember 2026)." },
    ],
  },
  lovable: {
    rows: [
      { item: "Free", fee: "0 $: 5 Build-Credits pro Tag (bis zu 30 pro Monat), unbegrenzt Mitwirkende, ohne Karte" },
      { item: "Pro", fee: "25 $ pro Monat: 100 Credits pro Monat, eigene Domains, Übertrag von Credits, unbegrenzt Nutzer" },
      { item: "Business", fee: "50 $ pro Monat: 100 Business-Credits, Team-Workspace, rollenbasierte Rechte, Security Center" },
      { item: "Enterprise", fee: "Plattformgebühr mit mengenbasierten Preisen" },
      { item: "Jährliche Abrechnung", fee: "2 Monate gratis" },
    ],
    faqs: [
      { q: "Was kostet Lovable?", a: "Lovable ist zum Start kostenlos, mit 5 Build-Credits pro Tag. Pro kostet 25 $ pro Monat für 100 Credits pro Monat und Business 50 $ pro Monat; bei jährlicher Abrechnung gibt es 2 Monate gratis. Die Tarife richten sich nach Credits, nicht nach Nutzern (lovable.dev, Dezember 2026)." },
      { q: "Rechnet Lovable pro Nutzer ab?", a: "Nein. Jeder Tarif erlaubt unbegrenzt viele Mitglieder in einem Workspace, die sich dessen Credits teilen. Inhaber können monatliche Credit-Limits pro Mitglied festlegen." },
    ],
  },
  quickbooks: {
    rows: [
      { item: "Free", fee: "0 $: 1 Nutzer, 2 Rechnungen pro Monat, 1 Bankverbindung, kein Zugang für Steuerberater" },
      { item: "Simple Start", fee: "38 $ pro Monat: 1 Nutzer, Zugang für 2 Steuerberater" },
      { item: "Essentials", fee: "85 $ pro Monat: 3 Nutzer" },
      { item: "Plus", fee: "140 $ pro Monat: 5 Nutzer, Budgets, Projektrentabilität, Lager" },
      { item: "Advanced", fee: "340 $ pro Monat: 25 Nutzer, Zugang für 3 Steuerberater" },
      { item: "Rechnungszahlung über das Monatskontingent hinaus", fee: "0,50 $ pro Standard-ACH-Transaktion" },
    ],
    faqs: [
      { q: "Was kostet QuickBooks?", a: "QuickBooks Online hat in den USA einen Gratis-Tarif für 1 Nutzer, danach Simple Start für 38 $ pro Monat, Essentials für 85 $, Plus für 140 $ und Advanced für 340 $. Intuit bietet oft Einstiegsrabatte für die ersten Monate (quickbooks.intuit.com, Dezember 2026)." },
      { q: "Ist QuickBooks kostenlos?", a: "In den USA gibt es einen eingeschränkten Gratis-Tarif: 1 Nutzer, 2 Rechnungen pro Monat und 1 verbundenes Bankkonto, ohne Steuerberater-Zugang, mobile App oder Integrationen von Drittanbietern." },
    ],
  },
  "papaya-global": {
    rows: [
      { item: "Employer of Record (EOR)", fee: "Ab 499 $ pro Mitarbeiter und Monat: Einstellung in 180+ Ländern, Lohnabrechnung, Benefits und lokale Compliance" },
      { item: "Contractor of Record (COR)", fee: "Ab 199 $ pro Freelancer und Monat: rechtssichere Beauftragung in 160+ Ländern, ohne Kaution" },
      { item: "Freelancer-Verwaltung", fee: "0 $ pro Freelancer, keine Monatsgebühr: Rechnungen, Onboarding und Auszahlungen" },
      { item: "Payroll Plus", fee: "Ab 29 $ pro Mitarbeiter und Monat: vollständig betreute globale Lohnabrechnung" },
      { item: "OnePay (Zahlungen)", fee: "0 $ Plattformgebühren; Sie zahlen den Wechselkurs" },
      { item: "Workforce OS und Contingent OS", fee: "Auf Anfrage" },
    ],
    faqs: [
      { q: "Was kostet Papaya Global?", a: "Employer of Record beginnt bei 499 $ pro Mitarbeiter und Monat, Payroll Plus bei 29 $ pro Mitarbeiter und Monat. Die Freelancer-Verwaltung kostet 0 $ pro Freelancer ohne Monatsgebühr, und Contractor of Record beginnt bei 199 $ pro Freelancer und Monat (papayaglobal.com, Dezember 2026)." },
      { q: "Ist Papaya Global für Freelancer kostenlos?", a: "Die Freelancer-Verwaltung hat keine Monatsgebühr pro Freelancer. Wenn Papaya als Contractor of Record das Compliance-Risiko übernehmen soll, kostet das ab 199 $ pro Freelancer und Monat." },
    ],
  },
  oyster: {
    rows: [
      { item: "Employer of Record", fee: "599 $ pro Mitarbeiter und Monat bei Jahresverträgen: Anstellung in 120+ Ländern, Lohnabrechnung in 120+ Währungen" },
      { item: "Global Contractors", fee: "30 Tage kostenlos, danach 29 $ pro Freelancer und Monat: Verträge in 180+ Ländern" },
      { item: "People Partner Services", fee: "300 $ pro Stunde HR-Beratung" },
      { item: "Einrichtung, Onboarding und Kündigungen", fee: "Inklusive; für EOR-Mitarbeiter ist eine erstattungsfähige Kaution nötig" },
      { item: "Konto", fee: "Kostenlos anlegen; Gebühren fallen erst an, wenn Sie jemanden beschäftigen" },
    ],
    faqs: [
      { q: "Was kostet Oyster?", a: "Employer of Record kostet 599 $ pro Mitarbeiter und Monat bei Jahresverträgen. Global Contractors ist 30 Tage kostenlos, danach 29 $ pro Freelancer und Monat. HR-Beratung kostet 300 $ pro Stunde (oysterhr.com, Dezember 2026)." },
      { q: "Berechnet Oyster Einrichtungs- oder Onboarding-Gebühren?", a: "Nein. Einrichtung, Onboarding, Gespräche mit HR-Experten und Kündigungen sind im Abo enthalten. Für EOR-Mitarbeiter verlangt Oyster eine erstattungsfähige Kaution." },
    ],
  },
  monday: {
    rows: [
      { item: "monday CRM Basic", fee: "12 $ pro Lizenz und Monat bei jährlicher Abrechnung (18 $ monatlich): 1.000 aktive Kontakte und Deals, 20 Angebote und Rechnungen pro Monat" },
      { item: "Standard", fee: "25 $ pro Lizenz und Monat bei monatlicher Abrechnung: 10.000 Kontakte und Deals, 250 Automatisierungen pro Monat, KI-Agenten" },
      { item: "Pro", fee: "41 $ pro Lizenz und Monat bei monatlicher Abrechnung: 100.000 Kontakte und Deals, Massen-E-Mails und E-Mail-Sequenzen" },
      { item: "Ultimate", fee: "Individueller Preis" },
      { item: "Mindestanzahl Lizenzen", fee: "3 Lizenzen" },
      { item: "Jährliche Abrechnung", fee: "Spart bis zu 33 % gegenüber monatlicher Abrechnung" },
    ],
    faqs: [
      { q: "Was kostet monday CRM?", a: "Basic kostet 12 $ pro Lizenz und Monat bei jährlicher Abrechnung (18 $ monatlich), mit mindestens 3 Lizenzen. Standard kostet 25 $ und Pro 41 $ pro Lizenz und Monat bei monatlicher Abrechnung; jährliche Abrechnung spart bis zu 33 %. Ultimate ist individuell (mondaycrm.ai, Dezember 2026)." },
      { q: "Kann man monday CRM kostenlos testen?", a: "Ja, 14 Tage lang. Der Gratis-Tarif von monday.com gilt für Work Management, nicht für monday CRM." },
    ],
  },
};
