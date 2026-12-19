/**
 * German versions of the situation guides (data/playbooks.ts). Translations only: same steps,
 * same tools, same ranking (lib/playbooks.ts) and the same verified facts as the English guide.
 * `steps` follows the order of the English steps (tests/goal.test.ts checks the counts).
 */
import type { Faq } from "@/data/seo";

export interface PlaybookDe {
  /** German URL slug under /de/plaene/. */
  slug: string;
  /** title + " | YourGrowthTools" ≤ 70 characters. */
  title: string;
  h1: string;
  /** ≤ 160 characters. */
  description: string;
  who: string;
  intro: string;
  steps: { title: string; why: string }[];
  faqs: Faq[];
}

const PAID: Faq = {
  q: "Ist diese Reihenfolge bezahlt?",
  a: "Nein. Jeder Schritt wird nach unserem Tool Match Score sortiert – aus geprüften Preisen, Funktionen und Länderregeln. Affiliate-Provisionen ändern die Reihenfolge nie.",
};

/** Keyed by the English playbook slug. */
export const PLAYBOOKS_DE: Record<string, PlaybookDe> = {
  "run-a-uk-company-from-abroad": {
    slug: "uk-ltd-aus-dem-ausland-fuehren",
    title: "UK-Ltd aus dem Ausland führen: die nötigen Tools",
    h1: "Eine UK-Ltd aus dem Ausland führen: die Tools, die Sie brauchen",
    description: "Die Tools für eine britische Limited, die Sie aus einem anderen Land führen: Gründung, Geschäftskonto, Buchhaltung und Umsatzsteuer, Belege und Verträge.",
    who: "Gründer, die außerhalb des Vereinigten Königreichs leben und eine UK-Ltd besitzen oder gründen wollen.",
    intro: "Eine UK-Ltd aus dem Ausland zu führen heißt vor allem: die Firma registrieren, ein Konto finden, das eine britische Firma mit Direktor im Ausland annimmt, eine Buchhaltung mit britischer Umsatzsteuer, Belege für den Steuerberater sauber halten und Verträge online unterschreiben. Hier ist, was wir für jeden Schritt nehmen würden – sortiert nach unserem Tool Match Score.",
    steps: [
      { title: "Firma registrieren", why: "Britische Firmen werden beim Companies House registriert, dem staatlichen Register. Sie können selbst anmelden, aus dem Ausland ist ein Gründungsservice aber einfacher: Er prüft Ihre Identität, stellt eine britische Geschäftsadresse und reicht alles ein. Beide Anbieter unten nehmen nur Gründer an, die in einem Land ihrer Liste wohnen – prüfen Sie Ihres zuerst." },
      { title: "Geschäftskonto eröffnen", why: "Klassische Banken sind aus dem Ausland oft langsam oder schwer zu eröffnen, daher sind Online-Konten meist die praktische Wahl. Klären Sie das, bevor Sie die erste Rechnung schreiben." },
      { title: "Buchhaltung und Umsatzsteuer einrichten", why: "Sie brauchen eine Buchhaltung, die die britische Umsatzsteuer (VAT) meldet und die Ihr Steuerberater schon kennt." },
      { title: "Belege und Rechnungen erfassen", why: "Aus dem Ausland gehen Papierbelege verloren. Fotografieren Sie jeden Beleg, damit er direkt in Ihrer Buchhaltung landet." },
      { title: "Verträge online unterschreiben", why: "Sie sind nicht vor Ort, also unterschreiben Kunden und Lieferanten online." },
    ],
    faqs: [
      { q: "Kann ich ein britisches Geschäftskonto eröffnen, wenn ich nicht im Vereinigten Königreich lebe?", a: "Oft ja, bei Online-Anbietern – aber jeder legt eigene Regeln fest, wo Direktoren wohnen und wo die Firma registriert sein darf. Die Konten in Schritt 2 nehmen laut unseren Daten im Vereinigten Königreich registrierte Firmen an; prüfen Sie vor dem Antrag die Bedingungen des Anbieters für das Wohnsitzland Ihres Direktors." },
      { q: "Brauche ich neben der Software auch einen Steuerberater?", a: "Die Software führt die Bücher und meldet die Umsatzsteuer, aber die meisten Gründer im Ausland nutzen für Jahresabschluss und Körperschaftsteuererklärung trotzdem einen Steuerberater. Wählen Sie eine Software, die Ihr Steuerberater schon nutzt." },
      PAID,
    ],
  },
  "sell-to-the-us-from-turkiye": {
    slug: "aus-der-tuerkei-in-die-usa-verkaufen",
    title: "Aus der Türkei in die USA verkaufen: LLC, Konto",
    h1: "Aus der Türkei in die USA verkaufen: Firma, Konto und Zahlungen",
    description: "Wie türkische Unternehmen an US-Kunden verkaufen: US-LLC gründen, US-Geschäftskonto, Auszahlungen von Marktplätzen und eine Buchhaltung für die USA.",
    who: "Türkische Gründer, Exporteure und Onlinehändler, die US-Kunden oder US-Marktplätze erreichen wollen.",
    intro: "Viele US-Zahlungs- und Bankanbieter nehmen keine in der Türkei registrierten Firmen an. Der übliche Weg: eine US-LLC gründen, ein US-Geschäftskonto für sie eröffnen und Marktplatz-Auszahlungen über einen Anbieter empfangen, der mit beidem arbeitet. Unten steht die Reihenfolge, in der wir vorgehen würden, mit unserer Empfehlung für jeden Schritt.",
    steps: [
      { title: "US-Firma (LLC) gründen", why: "Eine US-Firma öffnet die Tür zu US-Banken, Stripe und US-Marktplätzen, die türkische Firmen ablehnen." },
      { title: "US-Geschäftskonto eröffnen", why: "Sobald die LLC existiert, braucht sie ein Konto auf ihren eigenen Namen, um Dollar zu empfangen." },
      { title: "Zahlungen von Marktplätzen und Kunden erhalten", why: "Amazon, Etsy und andere Plattformen zahlen an einen Anbieter aus – dort kommen Ihre Dollar an." },
      { title: "US-taugliche Buchhaltung führen", why: "Auch eine US-LLC meldet jedes Jahr an die IRS, also führen Sie die Bücher vom ersten Tag an sauber." },
    ],
    faqs: [
      { q: "Kann eine in der Türkei registrierte Firma Wise Business oder Mercury eröffnen?", a: "Laut unserer letzten Prüfung nicht: Wise Business, Airwallex, Revolut Business und Mercury nehmen keine in der Türkei registrierten Firmen an. Eine US-LLC mit Eigentümer in der Türkei ist ein anderer Fall, denn die Firma selbst ist in den USA registriert." },
      { q: "Muss ich in den USA wohnen, um eine LLC zu gründen?", a: "Nein. Gründungsservices wie die in Schritt 1 arbeiten mit Gründern außerhalb der USA und stellen die Registered-Agent-Adresse, die der Bundesstaat verlangt." },
      PAID,
    ],
  },
  "launch-an-online-store-for-europe": {
    slug: "onlineshop-fuer-europa-starten",
    title: "Onlineshop für ganz Europa starten: die Tools",
    h1: "Einen Onlineshop starten, der in ganz Europa verkauft",
    description: "Die Tools für einen Onlineshop mit Kunden in Europa: Shopsystem, E-Mail-Marketing, Versandetiketten, Buchhaltungs-Sync und Kundenservice.",
    who: "Neue und wachsende Onlineshops, die an Kunden in mehr als einem europäischen Land liefern.",
    intro: "In ganz Europa zu verkaufen heißt mehr als einen Shop zu haben: E-Mails, die die DSGVO beachten, günstigere Etiketten für viele Versanddienstleister, eine Buchhaltung, die mit jeder Bestellung Schritt hält, und ein Support-Postfach, das nicht überläuft. Hier ist der Aufbau, den wir wählen würden – Schritt für Schritt, sortiert nach unserem Tool Match Score für europäische Shops.",
    steps: [
      { title: "Shop aufbauen", why: "Wählen Sie zuerst die Plattform; jedes andere Tool wird daran angeschlossen." },
      { title: "E-Mail-Marketing", why: "Willkommens- und Warenkorb-E-Mails holen Kunden zurück, ohne für eine weitere Anzeige zu zahlen." },
      { title: "Versandetiketten", why: "Europäische Bestellungen laufen über viele Versanddienstleister; ein Etiketten-Tool vergleicht sie an einem Ort." },
      { title: "Verkäufe in die Buchhaltung übertragen", why: "Hunderte kleine Bestellungen, Gebühren und Erstattungen müssen automatisch in Ihre Bücher." },
      { title: "Kundenservice", why: "Ein Postfach für E-Mail, Chat und Bestellfragen hält die Antwortzeiten kurz." },
    ],
    faqs: [
      { q: "Welches E-Mail-Marketing-Tool ist am besten für die DSGVO?", a: "Alle Tools in Schritt 2 unterstützen die Einwilligung bei der Anmeldung, aber der Speicherort der Daten unterscheidet sich. Prüfen Sie die Hinweise zu jedem Tool: Manche speichern Daten nur in der EU." },
      { q: "Brauche ich alle fünf Schritte ab dem ersten Tag?", a: "Nein. Shop, E-Mail und Versand sind die ersten drei. Den Buchhaltungs-Sync ergänzen Sie, wenn sich Bestellungen häufen, und ein Helpdesk, wenn Support-E-Mails unübersichtlich werden." },
      PAID,
    ],
  },
  "hire-your-first-employee-abroad": {
    slug: "ersten-mitarbeiter-im-ausland-einstellen",
    title: "Ersten Mitarbeiter im Ausland einstellen",
    h1: "Den ersten Mitarbeiter in einem anderen Land einstellen",
    description: "Wie kleine Firmen im Ausland einstellen, ohne dort eine Gesellschaft zu gründen: Employer of Record, unterschriebene Verträge und sichere Zugänge.",
    who: "Kleine Firmen, die ihre erste Person in einem Land einstellen, in dem sie keine Gesellschaft haben.",
    intro: "Sie müssen in einem anderen Land keine Firma gründen, um dort jemanden einzustellen. Ein Employer of Record (EOR) beschäftigt die Person rechtlich für Sie, übernimmt die Lohnabrechnung vor Ort und den Arbeitsvertrag. Dazu kommen E-Signaturen für den Papierkram und ein Passwort-Manager, damit Ihr neuer Mitarbeiter ab dem ersten Tag sicheren Zugang hat.",
    steps: [
      { title: "Über einen Employer of Record einstellen", why: "Der EOR wird in diesem Land zum rechtlichen Arbeitgeber, sodass Sie für eine Person keine Gesellschaft gründen müssen." },
      { title: "Angebote und Verträge unterschreiben", why: "Ihr neuer Mitarbeiter unterschreibt online, wo immer er ist." },
      { title: "Zugänge sicher teilen", why: "Geben Sie Zugriff auf Ihre Tools, ohne Passwörter per Chat oder E-Mail zu verschicken." },
    ],
    faqs: [
      { q: "Was ist der Unterschied zwischen einem Angestellten über einen EOR und einem Freelancer?", a: "Ein Angestellter über einen EOR erhält einen lokalen Arbeitsvertrag, Lohnabrechnung und Leistungen. Ein Freelancer stellt Ihnen Rechnungen. Wer wie ein Angestellter arbeitet, aber als Freelancer geführt wird, kann gegen lokale Regeln verstoßen – nutzen Sie bei Vollzeit- und Langzeitrollen einen EOR." },
      { q: "Kann ich mit Freelancern beginnen und später zu einem EOR wechseln?", a: "Ja. Die meisten EOR-Anbieter in Schritt 1 bezahlen auch Freelancer, sodass Sie jemanden ohne Toolwechsel übernehmen können." },
      PAID,
    ],
  },
  "find-b2b-buyers-abroad": {
    slug: "b2b-kaeufer-im-ausland-finden",
    title: "B2B-Käufer im Ausland finden: Daten und CRM",
    h1: "B2B-Käufer im Ausland finden: Daten, Ansprache und CRM",
    description: "Die Tools, mit denen Exporteure und B2B-Verkäufer Käufer im Ausland finden: Handelsdaten, Entscheider-Kontakte, Kalt-E-Mails, die ankommen, und ein CRM.",
    who: "Exporteure, Hersteller und B2B-Firmen, die Importeure, Händler oder Geschäftskunden in anderen Ländern suchen.",
    intro: "Käufer im Ausland zu finden funktioniert am besten als Pipeline: herausfinden, wer Ihr Produkt bereits importiert, die E-Mail der richtigen Person finden, eine Ansprache senden, die im Posteingang landet, und jedes Gespräch bis zum Abschluss verfolgen. Hier ist das Tool, das wir für jeden Teil wählen würden.",
    steps: [
      { title: "Firmen finden, die Ihr Produkt bereits kaufen", why: "Importdaten zeigen, wer Ihr Produkt heute kauft – und von wem." },
      { title: "Kontakte der Entscheider finden", why: "Ein Firmenname reicht nicht; Sie brauchen die E-Mail des Einkäufers oder Inhabers." },
      { title: "Dafür sorgen, dass Ihre E-Mails ankommen", why: "Neue Domains und ungeprüfte Listen landen im Spam. Wärmen Sie die Domain zuerst auf und bereinigen Sie die Liste." },
      { title: "Kalt-E-Mails versenden", why: "Personalisierte Sequenzen mit Nachfass-E-Mails erledigen die meiste Arbeit." },
      { title: "Deals im CRM verfolgen", why: "Antworten werden zu Angeboten, Mustern und Aufträgen; halten Sie sie in einer Pipeline." },
    ],
    faqs: [
      { q: "Sind Kalt-E-Mails an Käufer im Ausland erlaubt?", a: "B2B-Kalt-E-Mails sind in vielen Ländern erlaubt, aber die Regeln unterscheiden sich, besonders in der EU und im Vereinigten Königreich. Schreiben Sie an geschäftliche Adressen, sagen Sie, wer Sie sind, und bieten Sie immer eine einfache Abmeldung an." },
      { q: "Kann ein Tool Kontakte, Ansprache und CRM abdecken?", a: "Manche schon. Apollo deckt Kontakte, Ansprache und ein einfaches CRM ab, deshalb taucht es in mehreren Schritten auf. Getrennte Tools gehen bei jeder Aufgabe meist tiefer." },
      PAID,
    ],
  },
  "get-paid-by-international-clients": {
    slug: "als-freelancer-international-bezahlt-werden",
    title: "Als Freelancer von Kunden im Ausland bezahlt werden",
    h1: "Als Freelancer oder Agentur von Kunden im Ausland bezahlt werden",
    description: "Wie Freelancer und Agenturen Kunden im Ausland Rechnungen stellen und günstig bezahlt werden: Rechnungen, Mehrwährungskonten und Online-Verträge.",
    who: "Freelancer, Berater und kleine Agenturen mit Kunden in anderen Ländern.",
    intro: "Aus dem Ausland bezahlt zu werden sind drei Aufgaben: eine professionelle Rechnung senden, das Geld in der Währung des Kunden empfangen, ohne einen großen Teil an Bankgebühren zu verlieren, und vor dem Start eine unterschriebene Vereinbarung haben. Hier ist, was wir für jede Aufgabe nutzen würden – geprüft danach, wo Ihr Unternehmen registriert ist.",
    steps: [
      { title: "Zahlungen in anderen Währungen empfangen", why: "Lokale Kontodaten in USD, EUR oder GBP lassen Kunden Sie wie einen lokalen Lieferanten bezahlen." },
      { title: "Rechnungen schreiben und Zahlungseingänge verfolgen", why: "Klare Rechnungen mit Erinnerungen bringen Ihr Geld schneller." },
      { title: "Zuerst die Vereinbarung unterschreiben", why: "Ein unterschriebener Leistungsumfang mit Zahlungsbedingungen schützt Sie, wenn ein Kunde im Ausland spät zahlt." },
    ],
    faqs: [
      { q: "Was, wenn mein Unternehmen in der Türkei oder den VAE registriert ist?", a: "Wise Business, Airwallex und Revolut Business nehmen laut unserer letzten Prüfung keine dort registrierten Firmen an, daher zeigt der erste Schritt, was bleibt. Nutzen Sie den Tool-Finder mit Ihrem Land für ein persönliches Ranking." },
      { q: "Brauche ich ein Geschäftskonto oder reicht ein privates?", a: "Viele Anbieter verlangen für geschäftliche Einnahmen ein Geschäftskonto, und es hält Ihre Bücher sauber. Als Einzelunternehmer prüfen Sie, ob der Anbieter Einzelunternehmer in Ihrem Land annimmt." },
      PAID,
    ],
  },
  "start-a-us-llc-from-anywhere": {
    slug: "us-llc-von-ueberall-gruenden",
    title: "US-LLC von überall gründen: der Tool-Stack",
    h1: "Eine US-LLC von überall gründen: der Tool-Stack",
    description: "Die Tools, mit denen Gründer außerhalb der USA eine US-LLC gründen und führen: Gründung, US-Adresse, Geschäftskonto, Zahlungen und Buchhaltung.",
    who: "Gründer, die außerhalb der USA leben und eine US-LLC wollen, um an US-Kunden zu verkaufen, US-Plattformen zu nutzen oder in Dollar bezahlt zu werden.",
    intro: "Eine US-LLC aus dem Ausland zu gründen, sind fünf Aufgaben: die Firma mit einem Registered Agent gründen, eine US-Adresse für Post, ein Konto auf den Namen der LLC, eine Lösung zum Bezahltwerden und eine Buchhaltung für die jährlichen US-Meldungen. Die Gründung garantiert nicht, dass eine Bank oder ein Zahlungsanbieter Sie annimmt. Deshalb wählt jeder Schritt nur Tools, die laut unseren Daten US-Firmen akzeptieren, sortiert nach unserem Tool Match Score.",
    steps: [
      { title: "LLC mit Registered Agent gründen", why: "Jede US-LLC braucht einen Registered Agent in ihrem Bundesstaat. Ein Gründungsservice reicht die Unterlagen ein, übernimmt diese Rolle und kann die EIN beantragen, die US-Steuernummer, nach der Banken fragen." },
      { title: "US-Geschäftsadresse einrichten", why: "Banken und Plattformen verlangen oft eine US-Adresse, die nicht die des Registered Agent ist. Ein virtuelles Postfach scannt Ihre Post, damit Sie sie überall lesen." },
      { title: "Geschäftskonto für die LLC eröffnen", why: "Die LLC braucht ein Konto auf ihren eigenen Namen. Online-Anbieter sind für Inhaber ohne US-Wohnsitz meist der praktische Weg; eine Zusage ist nie automatisch." },
      { title: "Zahlungen von Kunden und Marktplätzen empfangen", why: "Kartenzahlungen, Marktplatz-Auszahlungen und Überweisungen brauchen jeweils einen Anbieter, der Ihre LLC akzeptiert." },
      { title: "Bücher für die jährlichen US-Meldungen führen", why: "Auch eine US-LLC mit Inhaber im Ausland meldet jedes Jahr an den IRS. Saubere Bücher ab Tag eins sparen Geld bei der Steuer." },
    ],
    faqs: [
      { q: "Muss ich in den USA leben, um eine LLC zu gründen?", a: "Nein. Gründungsservices wie doola, Firstbase und Stripe Atlas gründen LLCs für Gründer außerhalb der USA. Gründer aus sanktionierten Ländern bedienen sie nicht, prüfen Sie also zuerst die Länderregeln." },
      { q: "Garantiert die LLC-Gründung ein US-Bankkonto?", a: "Nein. Jede Bank und jeder Zahlungsanbieter prüft Inhaber, Wohnsitz und Geschäftsmodell selbst. Der Konto-Schritt zeigt die Anbieter, die laut unseren Daten US-Firmen annehmen; die Entscheidung liegt trotzdem bei ihnen." },
      PAID,
    ],
  },
  "open-a-global-business-account": {
    slug: "globales-geschaeftskonto-eroeffnen",
    title: "Globales Geschäftskonto eröffnen: der Stack",
    h1: "Ein globales Geschäftskonto eröffnen: der Mehrwährungs-Stack",
    description: "Die Tools, um Geld in mehreren Währungen zu halten, zu empfangen und auszugeben: Mehrwährungskonto, Auszahlungen, Firmenkarten und Buchhaltung.",
    who: "Unternehmen, die ins Ausland verkaufen, Lieferanten in anderen Währungen bezahlen oder lokale Kontodaten in USD, EUR und GBP wollen.",
    intro: "Ein globales Geschäftskonto sind vier Aufgaben: ein Mehrwährungskonto mit lokalen Kontodaten, ein Weg, Zahlungen von Kunden und Marktplätzen zu empfangen, Firmenkarten für Ausgaben und eine Verbindung zur Buchhaltung, damit jede Währung in den Büchern landet. Welche Anbieter Sie annehmen, hängt vom Sitz Ihrer Firma ab. Personalisieren Sie diesen Stack deshalb mit Ihrem Land, bevor Sie sich bewerben.",
    steps: [
      { title: "Mehrwährungs-Geschäftskonto eröffnen", why: "Lokale Kontodaten in mehreren Währungen lassen Kunden wie bei einer lokalen Firma zahlen und sparen Umrechnungsgebühren." },
      { title: "Zahlungen von Kunden und Marktplätzen empfangen", why: "Marktplätze und manche Kunden zahlen nur an bestimmte Anbieter aus. Achten Sie darauf, dass Ihrer dazugehört." },
      { title: "Firmenkarten ausgeben", why: "Karten pro Mitarbeiter oder Lieferant halten Ausgaben sichtbar und getrennt." },
      { title: "Jede Währung mit der Buchhaltung synchronisieren", why: "Mehrwährungsbuchungen brauchen eine Buchhaltung, die Wechselkurse verarbeitet, sonst stimmen die Bücher nicht mehr." },
    ],
    faqs: [
      { q: "Kann eine Firma aus jedem Land diese Konten eröffnen?", a: "Nein. Wise Business, Airwallex und Revolut Business nehmen laut unserer letzten Prüfung keine Firmen mit Sitz in der Türkei oder den VAE an, und Mercury bedient nur US-Firmen. Mit „Stack personalisieren“ sehen Sie nur Anbieter, die Ihre Firma akzeptieren." },
      { q: "Ist ein Mehrwährungskonto dasselbe wie ein Bankkonto?", a: "Nicht immer. Mehrere Anbieter sind Zahlungs- oder E-Geld-Institute statt Banken, daher gelten andere Regeln zur Einlagensicherung. Prüfen Sie die Lizenzseite des Anbieters für Ihr Land." },
      PAID,
    ],
  },
};

export const playbookDeBySlug = (slug: string) => Object.entries(PLAYBOOKS_DE).find(([, d]) => d.slug === slug);
