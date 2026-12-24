/**
 * German versions of the Q&A pages (/de/fragen/[slug]). Each entry translates one English
 * question in data/questions.ts (linked by `en`): same facts, same tools, same numbers, and
 * sections and FAQs in the same count and order. Tool lists, comparisons and sources come
 * from the English entry.
 */
import type { Faq } from "../seo";

export interface QuestionDe {
  /** German URL slug (lowercase, ascii, hyphens; ä→ae, ö→oe, ü→ue, ß→ss). */
  slug: string;
  /** Slug of the English question this translates. */
  en: string;
  /** The question, used as the H1. */
  question: string;
  /** Page title without the " | YourGrowthTools" suffix, ≤ 55 characters. */
  title: string;
  /** Meta description, 120–155 characters. */
  description: string;
  /** Direct answer. */
  answer: string;
  /** Same count and order as the English sections. */
  sections: { h: string; p: string }[];
  /** Same count and order as the English FAQs. */
  faqs: Faq[];
}

export const questionsDe: QuestionDe[] = [
  {
    slug: "us-llc-gruenden-ohne-us-wohnsitz",
    en: "can-a-non-us-resident-form-a-us-llc",
    question: "Kann man ohne US-Wohnsitz eine US-LLC gründen?",
    title: "Kann man ohne US-Wohnsitz eine US-LLC gründen?",
    description: "Ja. Gründer ohne US-Wohnsitz können eine US-LLC online gründen, ohne in die USA zu reisen. Was doola, Firstbase und Stripe Atlas bieten und kosten.",
    answer: "Ja. Sie müssen weder US-Staatsbürger noch in den USA ansässig sein, um eine US-LLC zu gründen, und Sie müssen nicht reisen. Gründungsdienste wie doola, Firstbase und Stripe Atlas melden das Unternehmen an, beantragen Ihre EIN und übernehmen die Rolle des Registered Agent – alles online.",
    sections: [
      { h: "Was ein Gründungsdienst für Sie erledigt", p: "Der Starter-Tarif von doola umfasst die EIN, einen Registered Agent und eine US-Adresse und richtet sich an Gründer außerhalb der USA. Firstbase gründet eine LLC oder C-Corp in Delaware oder Wyoming mit beschleunigter EIN und betreut Gründer aus über 190 Ländern. Stripe Atlas gründet eine Delaware C-Corp oder LLC, meist innerhalb eines Werktags, und richtet ein Stripe-Konto ein, das sofort Zahlungen annehmen kann." },
      { h: "Was es kostet", p: "Die Gründung bei doola beginnt ab 297 $/Jahr zuzüglich staatlicher Gebühren; für die jährlichen State Reports und Steuererklärungen brauchen Sie den Tarif Tax & Compliance (1.999 $/Jahr). Firstbase beginnt ab 99 $ einmalig, ein Registered Agent kostet 299 $/Jahr pro Bundesstaat. Stripe Atlas berechnet eine einmalige Einrichtungsgebühr von 500 $, danach 100 $/Jahr für den Registered Agent." },
      { h: "Wer diese Dienste nicht nutzen kann", p: "Firstbase betreut keine Gründer, die in sanktionierten Ländern wie Russland, Iran oder Belarus leben oder von dort aus tätig sind. Stripe Atlas steht nicht für Unternehmen zur Verfügung, die in Kuba, Iran, Nordkorea, Syrien oder auf der Krim ansässig sind oder dort Kunden oder Mitarbeitende haben. Die Gründung ist nur der erste Schritt: Die jährlichen Meldungen auf Bundesstaats- und Bundesebene bleiben." },
    ],
    faqs: [
      { q: "Muss ich für die LLC-Gründung in die USA reisen?", a: "Nein. doola, Firstbase und Stripe Atlas erledigen die Gründung online, einschließlich der EIN, sodass Sie das Unternehmen aus dem Ausland gründen können." },
      { q: "Welchen Bundesstaat sollten Gründer ohne US-Wohnsitz wählen?", a: "Stripe Atlas gründet nur in Delaware. Firstbase bietet Delaware oder Wyoming. Der richtige Bundesstaat hängt von Ihren Plänen ab: Investoren erwarten oft eine Delaware-Gesellschaft." },
    ],
  },
  {
    slug: "brauche-ich-einen-employer-of-record",
    en: "do-i-need-an-employer-of-record",
    question: "Brauche ich einen Employer of Record, um im Ausland einzustellen?",
    title: "Brauche ich einen Employer of Record im Ausland?",
    description: "Wann Sie einen Employer of Record (EOR) für Mitarbeitende im Ausland brauchen, wann Contractor reichen und welche EOR-Anbieter Sie vergleichen sollten.",
    answer: "Sie brauchen einen Employer of Record (EOR), wenn Sie jemanden fest in einem Land anstellen möchten, in dem Ihr Unternehmen keine lokale Gesellschaft hat. Arbeitet die Person selbstständig als Contractor, reicht meist eine Contractor-Plattform, und die kostet deutlich weniger.",
    sections: [
      { h: "Was ein EOR macht", p: "Ein EOR stellt Ihr Teammitglied in dessen Land rechtlich an, wickelt die lokale Lohnabrechnung und Benefits ab und kümmert sich um die arbeitsrechtliche Compliance, während Sie die tägliche Arbeit steuern. Deel beschäftigt Mitarbeitende in über 130 Ländern ohne lokale Gesellschaft, Remote in über 90 Ländern, Oyster in über 120 und Papaya Global in über 180." },
      { h: "Wann Contractor reichen", p: "Arbeitet die Person unabhängig und nach eigenem Zeitplan, können Sie sie in der Regel als Contractor bezahlen. Remotes Contractor Management bezahlt Contractor in über 190 Ländern, und Sie zahlen nur für Contractor, die im jeweiligen Monat aktiv sind; das Contractor-Produkt von Oyster ist in den ersten 30 Tagen kostenlos. Wer Angestellte fälschlich als Contractor einstuft, geht ein rechtliches Risiko ein; prüfen Sie daher die lokalen Regeln." },
      { h: "So wählen Sie einen Anbieter", p: "Vergleichen Sie die benötigten Länder, die Vertragsbedingungen und den Support. Deel ist monatlich kündbar; Remote und Oyster bieten EOR mit Jahresverträgen an; RemotePeople stellt Ihnen einen festen Account Manager zur Seite und bestätigt den Endpreis in einem Angebot." },
    ],
    faqs: [
      { q: "Ist ein EOR dasselbe wie ein PEO?", a: "Nein. Ein EOR wird im Land der Arbeitskraft zum rechtlichen Arbeitgeber. Ein PEO teilt sich die Arbeitgeberpflichten mit Ihrem eigenen Unternehmen, das in diesem Land bereits eingerichtet sein muss." },
      { q: "Kann ich über einen EOR ohne Gesellschaft im Ausland einstellen?", a: "Ja. Genau dafür nutzt man einen EOR: Mit Deel, Remote, Oyster und Papaya Global beschäftigen Sie Mitarbeitende in Ländern, in denen Sie keine lokale Gesellschaft haben." },
    ],
  },
  {
    slug: "was-kostet-ein-employer-of-record",
    en: "how-much-does-an-employer-of-record-cost",
    question: "Was kostet ein Employer of Record?",
    title: "Was kostet ein Employer of Record (EOR)?",
    description: "EOR-Preise im Vergleich: Deel, Remote und Oyster ab 599 $, Papaya Global ab 499 $ und RemotePeople ab 199 $ pro Mitarbeitendem und Monat.",
    answer: "Die meisten Employer-of-Record-Dienste beginnen bei 499–599 $ pro Mitarbeitendem und Monat. Deel, Remote und Oyster beginnen bei 599 $, Papaya Global bei 499 $ und RemotePeople bei 199 $ (EOR Select, Bedingungen gelten). Der Endpreis hängt vom Land und von den Benefits ab.",
    sections: [
      { h: "Veröffentlichte Einstiegspreise", p: "Deel: EOR-Mitarbeitende ab 599 $/Monat pro Person, monatlich kündbar. Remote: EOR ab 599 $ pro Mitarbeitendem/Monat mit Jahresvertrag, ohne Einrichtungs- oder Plattformgebühren. Oyster: EOR ab 599 $/Mitarbeitendem/Monat mit Jahresvertrag. Papaya Global: EOR ab 499 $/Mitarbeitendem/Monat. RemotePeople: ab 199 $ (EOR Select, Bedingungen gelten) oder 499 $ (EOR Global)." },
      { h: "Kosten zusätzlich zur Gebühr", p: "Die EOR-Gebühr umfasst weder das Gehalt noch Arbeitgebersteuern oder Benefits. Oyster verlangt für EOR-Einstellungen eine erstattungsfähige Kaution, Remote kann eine erstattungsfähige Reservezahlung verlangen, und RemotePeople kann in seinem Angebot Kautionen und Zusatzkosten aufschlagen." },
      { h: "Wann Contractor günstiger sind", p: "Wenn die Person rechtlich als Contractor arbeiten darf, kosten Contractor-Plattformen deutlich weniger: Deel ab 49 $/Monat pro Contractor, Remote und Oyster ab je 29 $/Monat und die Contractor-Verwaltung von Papaya Global kostet keine Monatsgebühr (0 $ pro Contractor)." },
    ],
    faqs: [
      { q: "Welcher EOR ist der günstigste?", a: "Von den geprüften veröffentlichten Preisen beginnt EOR Select von RemotePeople am niedrigsten mit 199 $ pro Mitarbeitendem und Monat, die Bedingungen sind aber nicht veröffentlicht. Papaya Global beginnt bei 499 $, Deel, Remote und Oyster bei 599 $." },
      { q: "Gibt es eine kostenlose Testphase für EOR-Dienste?", a: "Deel und Papaya Global bieten Demos statt kostenloser Testphasen an. Bei Oyster können Sie ein kostenloses Konto eröffnen und sich umsehen, bevor Sie einstellen." },
    ],
  },
  {
    slug: "ist-wise-business-eine-bank",
    en: "is-wise-business-a-bank",
    question: "Ist Wise Business eine Bank?",
    title: "Ist Wise Business eine Bank? Was es kann",
    description: "Wise Business ist keine Vollbank: keine Kredite. Was es gut kann (über 40 Währungen, Mittelkurs) und wann Revolut oder Airwallex besser passen.",
    answer: "Nein. Wise Business ist ein Mehrwährungskonto, keine Vollbank: Es bietet keine Kreditprodukte wie Darlehen oder Dispokredite. Es ist dafür gemacht, Geld in über 40 Währungen zum Mittelkurs zu halten und umzurechnen, mit lokalen Kontodaten in 22 Währungen.",
    sections: [
      { h: "Was Wise Business gut kann", p: "Sie können über 40 Währungen zum Mittelkurs halten und umrechnen, wobei die Gebühr separat ausgewiesen wird, und erhalten lokale Kontodaten in 22 Währungen, um Zahlungen wie ein lokales Unternehmen zu empfangen. Es gibt keine Monatsgebühr; für die Kontodaten zahlen Sie eine einmalige Einrichtungsgebühr (31 $ in den USA, 50 £ in Großbritannien), und die Umrechnung beginnt ab 0,23 %." },
      { h: "Wer kein Konto eröffnen kann", p: "Wise Business steht Unternehmen mit Sitz in der Türkei oder den VAE nicht zur Verfügung. Payoneer ist für Unternehmen aus beiden Ländern offen." },
      { h: "Alternativen mit mehr Bankfunktionen", p: "Revolut Business ergänzt Firmenkarten, mit denen Sie in über 150 Währungen bezahlen, und nimmt Online- und Vor-Ort-Zahlungen an. Airwallex bietet Mehrwährungs-Firmenkarten sogar im kostenlosen Tarif. Keiner der beiden steht Unternehmen offen, die in der Türkei oder den VAE registriert sind." },
    ],
    faqs: [
      { q: "Hat Wise Business eine Monatsgebühr?", a: "Nein. Es gibt keine Monatsgebühr, nur eine einmalige Einrichtungsgebühr (31 $ in den USA, 50 £ in Großbritannien) für die Kontodaten sowie Umrechnungsgebühren ab 0,23 %." },
      { q: "Kann ich bei Wise Business einen Kredit bekommen?", a: "Nein. Wise Business ist keine Vollbank und bietet keine Kreditprodukte." },
    ],
  },
  {
    slug: "geschaeftskonto-fuer-tuerkisches-unternehmen",
    en: "business-account-for-turkish-company",
    question: "Welche internationalen Geschäftskonten nehmen in der Türkei registrierte Unternehmen an?",
    title: "Geschäftskonten für Unternehmen aus der Türkei",
    description: "Wise, Airwallex und Revolut Business nehmen keine in der Türkei registrierten Unternehmen an, Payoneer schon. Das bietet jede Option im Überblick.",
    answer: "Payoneer steht in der Türkei registrierten Unternehmen offen: Sie können Auszahlungen von Marktplätzen empfangen und Lieferanten im Ausland bezahlen. Wise Business, Airwallex und Revolut Business nehmen keine in der Türkei registrierten Unternehmen an, und Mercury setzt ein US-Unternehmen voraus.",
    sections: [
      { h: "Payoneer: offen für türkische Unternehmen", p: "Payoneer steht Unternehmen aus der Türkei, Großbritannien, der EU, den USA und den VAE offen. Sie können Auszahlungen von Amazon, Walmart, eBay, Upwork und weiteren Plattformen empfangen und Lieferanten sowie Freelancer im Ausland bezahlen. Es gibt kein Monatsabo; Sie zahlen Transaktionsgebühren sowie eine jährliche Kontogebühr von 29,95 $, wenn Sie in 12 Monaten weniger als 6.000 $ empfangen." },
      { h: "Konten, die keine türkischen Unternehmen annehmen", p: "Wise Business steht Unternehmen mit Sitz in der Türkei nicht zur Verfügung. Airwallex ist nicht für in der Türkei registrierte Unternehmen offen. Revolut Business betreut nur Unternehmen, die in einem unterstützten Land registriert und physisch präsent sind; türkische Unternehmen können kein Konto eröffnen." },
      { h: "Option: ein US-Unternehmen", p: "Manche Gründer gründen eine US-LLC und eröffnen dafür ein US-Konto. Gründungsdienste wie Firstbase oder doola gründen die LLC online, einschließlich der EIN. Mercury verlangt ein in den USA gegründetes und registriertes Unternehmen mit bestehender oder geplanter US-Geschäftstätigkeit und steht Gründern mit Wohnsitz in einigen Ländern nicht zur Verfügung; prüfen Sie also zuerst die Länderliste." },
    ],
    faqs: [
      { q: "Kann ein türkisches Unternehmen ein Wise-Business-Konto eröffnen?", a: "Nein. Wise Business steht Unternehmen mit Sitz in der Türkei nicht zur Verfügung." },
      { q: "Kann ein türkisches Unternehmen Amazon-Auszahlungen empfangen?", a: "Payoneer führt Amazon unter den Marktplätzen, von denen es Auszahlungen empfängt, und steht Unternehmen aus der Türkei offen." },
    ],
  },
  {
    slug: "geschaeftskonto-fuer-unternehmen-in-den-vae",
    en: "business-account-for-uae-company",
    question: "Welche internationalen Geschäftskonten nehmen in den VAE registrierte Unternehmen an?",
    title: "Internationale Geschäftskonten für VAE-Unternehmen",
    description: "Wise, Airwallex und Revolut Business nehmen keine in den VAE registrierten Unternehmen an, Payoneer schon. Was jede Option bietet und kostet.",
    answer: "Payoneer steht in den VAE registrierten Unternehmen offen, um Zahlungen von Marktplätzen und Kunden zu empfangen und Lieferanten im Ausland zu bezahlen. Wise Business, Airwallex und Revolut Business nehmen keine in den VAE registrierten Unternehmen an.",
    sections: [
      { h: "Payoneer: offen für Unternehmen aus den VAE", p: "Payoneer steht Unternehmen aus den VAE, der Türkei, Großbritannien, der EU und den USA offen. Es empfängt Auszahlungen von Amazon, Walmart, eBay, Upwork und weiteren Plattformen. Es gibt kein Monatsabo: Sie zahlen Transaktionsgebühren sowie eine jährliche Kontogebühr von 29,95 $, wenn Sie weniger als 6.000 $ pro Jahr empfangen." },
      { h: "Konten, die keine Unternehmen aus den VAE annehmen", p: "Wise Business steht Unternehmen mit Sitz in den VAE nicht zur Verfügung. Airwallex ist nicht für in den VAE registrierte Unternehmen offen. Revolut Business ist auf Unternehmen beschränkt, die in einem unterstützten Land registriert und physisch präsent sind; Unternehmen aus den VAE können kein Konto eröffnen." },
      { h: "Was Sie vor dem Antrag prüfen sollten", p: "Die Gebühren bei Payoneer variieren je nach Transaktionsart und Währung; vergleichen Sie daher die Gebühren für die Zahlungen, die Sie tatsächlich erhalten. Etsy-Auszahlungen über Payoneer sind nur in ausgewählten Märkten verfügbar." },
    ],
    faqs: [
      { q: "Kann ein Unternehmen aus den VAE ein Airwallex-Konto eröffnen?", a: "Nein. Airwallex ist nicht für in den VAE registrierte Unternehmen offen." },
      { q: "Berechnet Payoneer eine Monatsgebühr?", a: "Kein Monatsabo. Payoneer berechnet Transaktionsgebühren und eine jährliche Kontogebühr von 29,95 $, wenn Sie weniger als 6.000 $ pro Jahr empfangen." },
    ],
  },
  {
    slug: "airwallex-fuer-unternehmen-in-den-vae",
    en: "can-a-uae-company-use-airwallex",
    question: "Kann ein Unternehmen aus den VAE ein Airwallex-Konto eröffnen?",
    title: "Airwallex in den VAE: Geht das für VAE-Firmen?",
    description: "Nein. Stand Dezember 2026 stehen die VAE nicht auf der Länderliste von Airwallex. Was in den VAE registrierte Firmen stattdessen nutzen und was es kostet.",
    answer: "Nein. Stand Dezember 2026 stehen die VAE nicht auf der Liste der Länder, in denen ein Unternehmen registriert sein muss, um sich bei Airwallex zu bewerben. Ein in den VAE registriertes Unternehmen kann stattdessen Payoneer nutzen. Ein Unternehmen mit Sitz in einem unterstützten Land, etwa Großbritannien, den USA oder Singapur, kann sich bei Airwallex bewerben.",
    sections: [
      { h: "Was Airwallex verlangt", p: "Für ein Airwallex-Geschäftskonto muss Ihr Unternehmen in einem unterstützten Land oder Gebiet registriert sein. Die Liste von Airwallex umfasst mehr als 70 Standorte, darunter Großbritannien, die USA, EU-Länder, Singapur, Hongkong, Australien und Indien, aber nicht die VAE. Eine Registrierung in einem unterstützten Land garantiert keine Zulassung: Es gelten weitere Prüfungen." },
      { h: "Was ein in den VAE registriertes Unternehmen nutzen kann", p: "Payoneer steht Unternehmen aus den VAE, der Türkei, Großbritannien, der EU und den USA offen. Es empfängt Auszahlungen von Amazon, Walmart, eBay, Upwork und weiteren Plattformen und bezahlt Lieferanten im Ausland. Es gibt kein Monatsabo: Sie zahlen Transaktionsgebühren sowie eine jährliche Kontogebühr von 29,95 $, wenn Sie weniger als 6.000 $ pro Jahr empfangen." },
      { h: "Wenn Sie auch ein Unternehmen in einem unterstützten Land haben", p: "Ein Unternehmen mit Sitz in einem unterstützten Land, zum Beispiel eine UK Ltd oder eine US-LLC, kann sich mit diesem Unternehmen bei Airwallex bewerben; die üblichen Prüfungen gelten. Airwallex hat einen kostenlosen Explore-Tarif; Grow kostet ab 12 $ pro Nutzer und Monat plus eine Plattformgebühr, Wechselkurs- und Überweisungsgebühren kommen hinzu." },
    ],
    faqs: [
      { q: "Welche Länder können ein Airwallex-Geschäftskonto eröffnen?", a: "Unternehmen, die in den unterstützten Ländern und Gebieten von Airwallex registriert sind, etwa Großbritannien, die USA, EU-Länder, Singapur, Hongkong und Australien. Die VAE und die Türkei stehen nicht auf der Liste (geprüft im Dezember 2026)." },
      { q: "Kann ein Unternehmen aus den VAE Payoneer nutzen?", a: "Ja. Payoneer steht in den VAE registrierten Unternehmen offen. Es gibt kein Monatsabo; Payoneer berechnet Transaktionsgebühren und eine jährliche Kontogebühr von 29,95 $, wenn Sie weniger als 6.000 $ pro Jahr empfangen." },
    ],
  },
  {
    slug: "mercury-konto-ohne-us-unternehmen",
    en: "can-i-open-a-mercury-account-without-a-us-company",
    question: "Kann ich ein Mercury-Konto ohne US-Unternehmen eröffnen?",
    title: "Mercury-Konto ohne US-Unternehmen eröffnen?",
    description: "Nein. Mercury verlangt ein in den USA gegründetes Unternehmen mit US-Geschäft, aber keinen US-Wohnsitz. So kommen Gründer aus dem Ausland ans Ziel.",
    answer: "Nein. Mercury eröffnet Konten nur für Unternehmen, die in den USA gegründet und registriert sind und eine bestehende oder geplante US-Geschäftstätigkeit haben. Sie müssen weder US-Staatsbürger noch in den USA ansässig sein; viele Gründer aus dem Ausland gründen deshalb zuerst eine US-LLC und beantragen dann das Konto.",
    sections: [
      { h: "Was Mercury verlangt", p: "Ihr Unternehmen muss in den USA gegründet und registriert sein und eine bestehende oder geplante US-Geschäftstätigkeit haben. Mercury steht Gründern mit Wohnsitz in einer langen Liste von Ländern nicht zur Verfügung, darunter die EU-Mitglieder Kroatien und Lettland; prüfen Sie die Liste also, bevor Sie ein Unternehmen gründen." },
      { h: "Zuerst das US-Unternehmen gründen", p: "Gründungsdienste erledigen das online: doola umfasst im Starter-Tarif die EIN, einen Registered Agent und eine US-Adresse; Firstbase betreut Gründer aus über 190 Ländern; Stripe Atlas gründet eine Delaware C-Corp oder LLC, meist innerhalb eines Werktags." },
      { h: "Was Mercury kostet", p: "Mercury hat einen kostenlosen Tarif mit US-Geschäftsgirokonto und -sparkonto für 0 $/Monat, kostenlosen ACH-Überweisungen sowie kostenlosen inländischen und internationalen USD-Überweisungen. Kostenpflichtige Tarife beginnen ab 29,90 $/Monat (Mercury Plus, jährliche Abrechnung). Die Konten laufen in USD; für Überweisungen in anderen Währungen fällt 1 % an, für Kartenzahlungen in anderen Währungen 3 %." },
    ],
    faqs: [
      { q: "Muss ich in den USA ansässig sein, um Mercury zu nutzen?", a: "Nein. Sie können das Konto online eröffnen, ohne US-Staatsbürger oder in den USA ansässig zu sein, solange das Unternehmen in den USA gegründet ist und dort Geschäfte betreibt." },
      { q: "Kann Mercury Euro oder Pfund halten?", a: "Nein. Mercury-Konten laufen in USD; Überweisungen in anderen Währungen kosten 1 %, Kartenzahlungen in anderen Währungen 3 %." },
    ],
  },
  {
    slug: "amazon-auszahlungen-ausserhalb-der-usa-empfangen",
    en: "how-to-receive-amazon-payouts-as-a-non-us-seller",
    question: "Wie können Verkäufer außerhalb der USA Amazon-Auszahlungen empfangen?",
    title: "Amazon-Auszahlungen für Verkäufer außerhalb der USA",
    description: "Amazon-Auszahlungen außerhalb der USA: Payoneer führt Amazon als Quelle und steht Firmen aus der Türkei und den VAE offen. Gebühren und Grenzen.",
    answer: "Payoneer führt Amazon neben Walmart und eBay unter den Marktplätzen, von denen es Auszahlungen empfängt, und steht Unternehmen aus der Türkei, Großbritannien, der EU, den USA und den VAE offen. Auch Mehrwährungskonten wie Airwallex und Wise Business bieten lokale Kontodaten; prüfen Sie aber zuerst, welche Auszahlungsoptionen Amazon für Ihren Marktplatz unterstützt.",
    sections: [
      { h: "Payoneer", p: "Payoneer empfängt Auszahlungen von Amazon, Walmart, eBay, Upwork und weiteren Plattformen, und Sie können vom selben Konto Lieferanten im Ausland bezahlen. Es gibt kein Monatsabo; Sie zahlen Transaktionsgebühren und eine jährliche Kontogebühr von 29,95 $, wenn Sie weniger als 6.000 $ pro Jahr empfangen." },
      { h: "Airwallex und Wise Business", p: "Mit Airwallex empfangen Sie Geld in über 20 Währungen mit lokalen Kontodaten, und Wise Business bietet lokale Kontodaten in 22 Währungen. Keiner der beiden steht Unternehmen offen, die in der Türkei oder den VAE registriert sind." },
      { h: "Bevor Sie ein Konto verbinden", p: "Die Gebühren unterscheiden sich je nach Transaktionsart und Währung; vergleichen Sie daher, was Sie bei Ihrem tatsächlichen monatlichen Auszahlungsvolumen zahlen würden. Führen Sie Marktplatz, Bankkonto und Buchhaltung nach Möglichkeit in derselben Währung." },
    ],
    faqs: [
      { q: "Kann ein türkischer Amazon-Verkäufer Payoneer nutzen?", a: "Ja. Payoneer steht Unternehmen aus der Türkei offen und führt Amazon unter seinen Auszahlungsquellen." },
      { q: "Fallen beim Empfang von Amazon-Auszahlungen über Payoneer Gebühren an?", a: "Payoneer berechnet Transaktionsgebühren, die je nach Art und Währung variieren, sowie eine jährliche Kontogebühr von 29,95 $, wenn Sie weniger als 6.000 $ pro Jahr empfangen." },
    ],
  },
  {
    slug: "freelancer-im-ausland-bezahlen",
    en: "how-to-pay-a-freelancer-abroad",
    question: "Wie bezahle ich einen Freelancer in einem anderen Land?",
    title: "Freelancer im Ausland bezahlen: So geht’s",
    description: "Drei Wege, Freelancer im Ausland zu bezahlen: Contractor-Plattformen (Deel, Remote, Oyster), Marktplätze (Upwork) oder ein Mehrwährungskonto (Wise).",
    answer: "Sie haben drei Hauptoptionen: eine Contractor-Plattform wie Deel, Remote oder Oyster, die auch Verträge und Rechnungen abwickelt; einen Marktplatz wie Upwork, falls Sie dort eingestellt haben; oder eine direkte Überweisung von einem Mehrwährungskonto wie Wise Business. Welche passt, hängt davon ab, wie viele Personen Sie bezahlen und wie viel Papierkram Ihnen abgenommen werden soll.",
    sections: [
      { h: "Contractor-Plattformen", p: "Deel bezahlt Contractor in über 120 Währungen ab 49 $/Monat pro Person. Remote bezahlt Contractor in über 190 Ländern ab 29 $/Monat, und Sie zahlen nur für Contractor, die im jeweiligen Monat aktiv sind. Oyster deckt Contractor in über 180 Ländern ab, in den ersten 30 Tagen kostenlos, danach 29 $/Monat pro Person." },
      { h: "Freelance-Marktplätze", p: "Wenn Sie den Freelancer über Upwork gefunden haben, bezahlen Sie auch darüber: Basic berechnet eine Kundengebühr von 5 % pro Zahlung plus eine Gebühr für den Vertragsstart, mit treuhänderisch geschützten Zahlungen." },
      { h: "Direkte Überweisungen", p: "Für gelegentliche Zahlungen ist ein Mehrwährungskonto im Betrieb am günstigsten. Wise Business hat keine Monatsgebühr und rechnet zum Mittelkurs um, mit Umrechnungsgebühren ab 0,23 %; Payoneer kann Lieferanten und Freelancer im Ausland bezahlen." },
    ],
    faqs: [
      { q: "Wie bezahle ich einen einzelnen Freelancer im Ausland am günstigsten?", a: "Für eine gelegentliche Zahlung ist eine direkte Überweisung von einem Mehrwährungskonto wie Wise Business meist am günstigsten, da keine Monatsgebühr anfällt und die Umrechnung ab 0,23 % beginnt." },
      { q: "Brauche ich einen Vertrag mit einem Freelancer im Ausland?", a: "Das ist dringend zu empfehlen. Contractor-Plattformen wie Deel, Remote und Oyster erstellen den Vertrag und sammeln die Rechnungen für Sie ein." },
    ],
  },
  {
    slug: "whatsapp-broadcast-an-kunden-senden",
    en: "how-to-send-whatsapp-broadcasts-to-customers",
    question: "Wie sende ich WhatsApp-Broadcast-Nachrichten an Kunden?",
    title: "WhatsApp-Broadcasts an Kunden senden: So geht’s",
    description: "WhatsApp-Broadcasts in großem Umfang brauchen die WhatsApp Business Platform (API). Wati und Manychat im Vergleich: Preise und Nachrichtengebühren.",
    answer: "Um viele Kunden gleichzeitig anzuschreiben, nutzen Sie ein Tool auf Basis der offiziellen WhatsApp Business Platform (API), etwa Wati oder Manychat. Sie ergänzen Broadcasts, Chatbots und ein Team-Postfach. Rechnen Sie mit einem Monatstarif plus den Gebühren von WhatsApp pro Nachricht, die je nach Land des Empfängers variieren.",
    sections: [
      { h: "Wati", p: "Wati läuft auf der offiziellen WhatsApp Business Platform und kombiniert Broadcasts, Chatbots und ein gemeinsames Team-Postfach. Es beginnt ab 59 $/Monat (Growth, jährliche Abrechnung) mit einer kostenlosen 7-tägigen Testphase; WhatsApp-Nachrichtengebühren kommen hinzu." },
      { h: "Manychat", p: "Manychat funktioniert mit Instagram, TikTok, Messenger, WhatsApp, Telegram, SMS und E-Mail. Es gibt einen kostenlosen Tarif, aber WhatsApp, SMS und E-Mail erfordern Pro oder höher." },
      { h: "Vor dem Broadcast", p: "Ihre Kunden müssen dem Empfang Ihrer Nachrichten zugestimmt haben. Planen Sie die Kosten: die Monatsgebühr Ihres Tools plus die WhatsApp-Gebühren pro Nachricht für die Länder, in die Sie senden." },
    ],
    faqs: [
      { q: "Sind WhatsApp-Broadcasts kostenlos?", a: "Nein. Tools wie Wati berechnen einen Monatstarif, und die WhatsApp-Nachrichtengebühren kommen hinzu und variieren je nach Land des Empfängers." },
      { q: "Kann ich Manychat im kostenlosen Tarif für WhatsApp nutzen?", a: "Nein. Bei Manychat erfordern WhatsApp, SMS und E-Mail Pro oder höher." },
    ],
  },
  {
    slug: "kostenlose-firmenwebsite-mit-ki-erstellen",
    en: "can-i-build-a-business-website-for-free-with-ai",
    question: "Kann ich mit KI kostenlos eine Firmenwebsite erstellen?",
    title: "Kostenlos eine Firmenwebsite mit KI erstellen?",
    description: "Mit KI eine Website gratis bauen geht bei Durable, Wix oder Framer, doch Gratis-Tarife sind begrenzt: keine eigene Domain oder nur private Vorschau.",
    answer: "Erstellen können Sie sie kostenlos, für eine ordentliche Veröffentlichung brauchen Sie aber meist einen kostenpflichtigen Tarif. Der kostenlose Tarif von Durable ist eine private Vorschau, der von Wix nutzt eine Wix-URL, und der von Framer ist für nicht-kommerzielle Nutzung ohne eigene Domain gedacht.",
    sections: [
      { h: "Durable", p: "Durable erstellt in Sekunden eine SEO-fähige Website und ergänzt ein CRM und Buchungen. Der kostenlose Tarif ist eine private Vorschau mit 300 KI-Credits; kostenpflichtige Tarife beginnen ab 22 $/Monat (Launch, jährliche Abrechnung)." },
      { h: "Wix", p: "Wix erstellt aus einem KI-Prompt eine Website, die Sie im Drag-and-drop-Editor verfeinern. Der kostenlose Tarif nutzt eine Wix-URL; eine eigene Domain erfordert einen Premium-Tarif, und Zahlungen annehmen können Sie ab dem Core-Tarif." },
      { h: "Framer", p: "Framer ist ein designorientierter Website-Builder mit KI-Agenten und Hosting an über 300 Standorten. Der kostenlose Tarif ist für nicht-kommerzielle Nutzung gedacht und kann keine eigene Domain verbinden; kostenpflichtige Tarife beginnen ab 10 $/Monat (Basic)." },
    ],
    faqs: [
      { q: "Kann ich im kostenlosen Tarif meine eigene Domain nutzen?", a: "Bei diesen drei nicht: Wix braucht für eine eigene Domain einen Premium-Tarif, der kostenlose Tarif von Framer kann keine verbinden, und die kostenlose Website von Durable ist nur eine private Vorschau." },
      { q: "Welcher KI-Website-Builder ist am günstigsten?", a: "Von diesen beginnen die kostenpflichtigen Tarife von Framer am niedrigsten mit 10 $/Monat (Basic), Wix ab etwa 17 $/Monat und Durable ab 22 $/Monat." },
    ],
  },
  {
    slug: "geschaeftliche-e-mail-adresse-finden",
    en: "how-to-find-a-business-email-address",
    question: "Wie finde ich die geschäftliche E-Mail-Adresse einer Person?",
    title: "Geschäftliche E-Mail-Adresse einer Person finden",
    description: "Geschäftliche E-Mail-Adressen finden und prüfen mit einem E-Mail-Finder wie Hunter oder Snov.io. Was die Gratis-Tarife bieten und worauf es ankommt.",
    answer: "Nutzen Sie einen E-Mail-Finder wie Hunter oder Snov.io: Geben Sie den Namen der Person und die Domain des Unternehmens ein, und das Tool liefert eine wahrscheinliche Adresse und verifiziert sie. Beide haben kostenlose Tarife mit 50 Credits pro Monat, genug zum Testen.",
    sections: [
      { h: "Hunter", p: "Hunter findet berufliche E-Mail-Adressen und verifiziert sie automatisch; sein AI Assistant erstellt Lead-Listen aus einer Beschreibung in Alltagssprache. Der kostenlose Tarif hat 50 Credits pro Monat; kostenpflichtige Tarife beginnen ab 34 $/Monat (Starter, jährliche Abrechnung). Monatliche Credits werden nicht in den Folgemonat übertragen." },
      { h: "Snov.io", p: "Snov.io nutzt einen gemeinsamen Credit-Pool für Prospect-Suche, E-Mail-Suche und 7-stufige Verifizierung und ergänzt Cold Outreach mit unbegrenzten Team-Plätzen. Der kostenlose Testtarif umfasst 50 Credits und 100 Empfänger pro Monat; kostenpflichtige Tarife beginnen ab 36,75 $/Monat." },
      { h: "Nutzen Sie die Daten verantwortungsvoll", p: "Kontaktieren Sie Personen nur mit einem echten geschäftlichen Anlass, halten Sie die Datenschutz- und Anti-Spam-Regeln an deren Standort ein und bieten Sie immer eine Abmeldemöglichkeit." },
    ],
    faqs: [
      { q: "Gibt es einen kostenlosen E-Mail-Finder?", a: "Ja. Hunter hat einen kostenlosen Tarif mit 50 Credits pro Monat, und der kostenlose Testtarif von Snov.io umfasst 50 Credits und 100 Empfänger pro Monat." },
      { q: "Werden ungenutzte Credits übertragen?", a: "Bei Hunter nicht: Monatliche Credits werden nicht in den Folgemonat übertragen." },
    ],
  },
  {
    slug: "sind-elektronische-signaturen-in-der-eu-rechtsverbindlich",
    en: "are-electronic-signatures-legal-in-the-eu",
    question: "Sind elektronische Signaturen in der EU rechtsverbindlich?",
    title: "Sind E-Signaturen in der EU rechtsverbindlich?",
    description: "Ja: Nach eIDAS dürfen E-Signaturen vor Gericht nicht allein wegen der elektronischen Form abgelehnt werden. Passende Tools und wann es eine QES braucht.",
    answer: "Ja. Nach der eIDAS-Verordnung der EU darf einer elektronischen Signatur die Rechtswirkung nicht allein deshalb abgesprochen werden, weil sie elektronisch ist, und eine qualifizierte elektronische Signatur hat dieselbe Wirkung wie eine handschriftliche. Die meisten Geschäftsverträge lassen sich mit E-Signatur-Tools wie signNow, Signeasy oder Oneflow unterzeichnen.",
    sections: [
      { h: "Drei Stufen der E-Signatur", p: "eIDAS unterscheidet einfache, fortgeschrittene und qualifizierte elektronische Signaturen. Einfache Signaturen genügen für die meisten alltäglichen Geschäftsverträge. Manche Dokumente brauchen je nach nationalem Recht eine qualifizierte Signatur oder eine bestimmte Form; prüfen Sie das also, wenn Sie Immobilien-, Familien- oder Arbeitsdokumente unterzeichnen." },
      { h: "Tools mit eIDAS-Unterstützung", p: "signNow-Signaturen erfüllen eIDAS, UETA und ESIGN, mit Prüfpfad und Signaturreihenfolge, ab 8 $/Monat. Signeasy ist mit ESIGN, UETA und eIDAS konform, ab 7 $/Monat. Oneflow unterstützt EU-eIDs wie BankID, MitID, itsme und das deutsche Yes.com, ab 250 €/Monat." },
      { h: "Bewahren Sie Nachweise der Unterzeichnung auf", p: "Nutzen Sie ein Tool, das einen Prüfpfad aufzeichnet (wer wann und wie unterzeichnet hat) und die endgültige unterzeichnete Fassung speichert, damit Sie die Gültigkeit der Signatur belegen können, falls sie angefochten wird." },
    ],
    faqs: [
      { q: "Was ist eIDAS?", a: "eIDAS ist die EU-Verordnung über elektronische Identifizierung und Vertrauensdienste. Sie legt die Regeln für elektronische Signaturen in allen EU-Mitgliedstaaten fest." },
      { q: "Welches E-Signatur-Tool unterstützt EU-eIDs?", a: "Oneflow unterstützt EU-eIDs wie BankID, MitID, itsme und das deutsche Yes.com." },
    ],
  },
  {
    slug: "buchhaltungssoftware-fuer-amazon-und-shopify-haendler",
    en: "accounting-software-for-amazon-and-shopify-sellers",
    question: "Welche Buchhaltungssoftware eignet sich für Amazon- und Shopify-Händler?",
    title: "Buchhaltungssoftware für Amazon- und Shopify-Händler",
    description: "Buchhaltung für Online-Händler: Zoho Books synchronisiert den Bestand mit Amazon, Etsy, eBay und Shopify; Xero und QuickBooks binden Apps an.",
    answer: "Zoho Books, Xero und QuickBooks eignen sich alle für Online-Händler. Der Elite-Tarif von Zoho Books synchronisiert den Lagerbestand direkt mit Amazon, Etsy, eBay und Shopify. Xero und QuickBooks binden Verkaufskanäle über ihre App-Marktplätze an – praktisch für Händler, deren Steuerberater sie bereits nutzt.",
    sections: [
      { h: "Zoho Books", p: "Zoho Books hat einen kostenlosen Tarif für 1 Nutzer plus einen Buchhalter; kostenpflichtige Tarife beginnen ab 15 $/Organisation/Monat (Standard, jährliche Abrechnung). Der Elite-Tarif synchronisiert den Lagerbestand mit Amazon, Etsy, eBay und Shopify, und Mehrwährungsfunktionen erfordern Professional oder höher." },
      { h: "Xero", p: "Xero deckt Rechnungsstellung, Bankabgleich und MTD-konforme Umsatzsteuererklärungen ab und bietet über 1.000 App-Integrationen. Es beginnt ab 27 $/Monat in den USA und 18 £/Monat zzgl. MwSt. in Großbritannien." },
      { h: "QuickBooks", p: "QuickBooks ist für viele US-Unternehmen das Standard-Buchhaltungstool, mit einem eingeschränkten kostenlosen Tarif in den USA und Simple Start ab 38 $/Monat sowie einer 30-tägigen kostenlosen Testphase. Die Funktionen unterscheiden sich je nach Länderversion." },
    ],
    faqs: [
      { q: "Gibt es kostenlose Buchhaltungssoftware für Online-Händler?", a: "Zoho Books hat einen kostenlosen Tarif (1 Nutzer plus Ihr Buchhalter), und QuickBooks hat einen eingeschränkten kostenlosen Tarif in den USA. Die Marktplatz-Synchronisierung bei Zoho Books erfordert den Elite-Tarif." },
      { q: "Was ist für Händler in Großbritannien besser, Xero oder QuickBooks?", a: "Beide werden in Großbritannien angeboten. Xero ist bei britischen Buchhaltern beliebt und erstellt MTD-konforme Umsatzsteuererklärungen; QuickBooks veröffentlicht seine Preise für Großbritannien nicht." },
    ],
  },
  {
    slug: "geschaeftszahlungen-guenstig-ins-ausland-senden",
    en: "cheapest-way-to-send-business-payments-abroad",
    question: "Wie sende ich Geschäftszahlungen am günstigsten ins Ausland?",
    title: "Geschäftszahlungen günstig ins Ausland senden",
    description: "Kosten für Auslandsüberweisungen im Vergleich: Wise zum Mittelkurs ab 0,23 %, FX-Kontingent bei Revolut Business, dazu Airwallex und Payoneer.",
    answer: "Für die meisten kleinen Unternehmen ist ein Mehrwährungskonto günstiger als eine klassische Banküberweisung. Wise Business rechnet zum Mittelkurs mit Gebühren ab 0,23 % und ohne Monatsgebühr um; Revolut Business enthält in jedem Tarif ein Kontingent zum Interbankenkurs. Die günstigste Option hängt von Ihren Währungen und Ihrem Volumen ab.",
    sections: [
      { h: "Wise Business", p: "Wise nutzt den Mittelkurs und weist die Gebühr separat aus; die Umrechnung beginnt ab 0,23 %. Es gibt keine Monatsgebühr, nur eine einmalige Einrichtungsgebühr für die Kontodaten." },
      { h: "Revolut Business", p: "Revolut Business enthält in jedem Tarif ein monatliches Umtauschkontingent zum Interbankenkurs. Darüber hinaus kostet der Umtausch 0,6 % und außerhalb der Marktzeiten 1 %. Tarife in Großbritannien beginnen ab 10 £/Monat." },
      { h: "Airwallex und Payoneer", p: "Airwallex hat einen kostenlosen Explore-Tarif und sendet Überweisungen in über 200 Länder; FX- und Überweisungsgebühren kommen hinzu. Payoneer hat kein Monatsabo und berechnet Transaktionsgebühren, die je nach Art und Währung variieren." },
    ],
    faqs: [
      { q: "Ist Wise günstiger als Revolut Business?", a: "Das hängt vom Volumen ab. Wise hat keine Monatsgebühr und Umrechnung ab 0,23 %. Revolut Business berechnet einen Monatstarif, enthält aber ein FX-Kontingent zum Interbankenkurs; darüber kostet der Umtausch 0,6 %." },
      { q: "Können Unternehmen aus der Türkei oder den VAE diese Konten nutzen?", a: "Payoneer steht Unternehmen aus der Türkei und den VAE offen. Wise Business, Revolut Business und Airwallex nicht." },
    ],
  },
  {
    slug: "was-kostet-firstbase",
    en: "how-much-does-firstbase-cost",
    question: "Was kostet Firstbase?",
    title: "Was kostet Firstbase? Tarife und jährliche Kosten",
    description: "Firstbase gründet eine Delaware- oder Wyoming-Gesellschaft ab 99 $ einmalig. Jährliche Agent-Gebühr, Steuererklärung und Vergleich mit doola und Stripe Atlas.",
    answer: "Der Tarif Start von Firstbase kostet 99 $ einmalig für die Gründung einer LLC oder C-Corp in Delaware oder Wyoming, zuzüglich staatlicher Gebühren. Jede Gesellschaft braucht außerdem einen Registered Agent, den Firstbase mit 299 $/Jahr pro Bundesstaat berechnet. Steuererklärung, US-Postadresse und das Paket Firstbase One sind optional.",
    sections: [
      { h: "Was der Tarif Start enthält", p: "Mit Start gründen Sie Ihre Gesellschaft online in Delaware oder Wyoming, und die EIN wird beschleunigt beantragt. Sie müssen weder in den USA wohnen noch US-Bürger sein; Firstbase betreut Gründer aus über 190 Ländern. Der Registered Agent ist nicht in Start enthalten, sondern wird jedes Jahr separat berechnet." },
      { h: "Jährliche Kosten, die Sie einplanen sollten", p: "Der Registered Agent kostet 299 $/Jahr pro Bundesstaat und umfasst auch Annual Report und Franchise Tax. Besitzen Sie eine Single-Member-LLC von außerhalb der USA, kostet das Steuerpaket von Firstbase 899 $/Jahr inklusive Form 5472. Staatliche Gebühren und Steuern kommen hinzu. Eine US-Postadresse gibt es ab 35 $/Monat, das Paket Firstbase One kostet 199 $/Monat." },
      { h: "Preisvergleich", p: "Firstbase hat von den drei großen Gründungsdiensten den niedrigsten Einstiegspreis. doola beginnt ab 297 $/Jahr zuzüglich staatlicher Gebühren und enthält im Starter-Tarif EIN, Registered Agent und eine US-Adresse. Stripe Atlas berechnet einmalig 500 $ inklusive des ersten Jahres Registered Agent, danach 100 $/Jahr." },
      { h: "Wann Firstbase die richtige Wahl ist", p: "Firstbase passt zu Gründern, die einen niedrigen Gründungspreis wollen, zwischen Delaware und Wyoming wählen möchten und später Buchhaltung und Steuererklärung beim selben Anbieter dazubuchen wollen. Wer lieber einen Jahrespreis zahlt, der den Registered Agent schon enthält, sollte zuerst doola vergleichen." },
    ],
    faqs: [
      { q: "Ist der Registered Agent im Preis von 99 $ enthalten?", a: "Nein. Der Registered Agent wird separat mit 299 $/Jahr pro Bundesstaat berechnet. Jede US-Gesellschaft braucht einen, planen Sie ihn also ab dem ersten Jahr ein." },
      { q: "Verlangt Firstbase eine Monatsgebühr?", a: "Nur wenn Sie ein Monatsprodukt wählen. Das Paket Firstbase One kostet 199 $/Monat, eine US-Postadresse ab 35 $/Monat. Die Gründung selbst ist eine einmalige Gebühr." },
    ],
  },
  {
    slug: "ist-firstbase-gut-fuer-gruender-ohne-us-wohnsitz",
    en: "is-firstbase-good-for-non-us-founders",
    question: "Ist Firstbase eine gute Wahl für Gründer außerhalb der USA?",
    title: "Firstbase für Gründer ohne US-Wohnsitz: Fazit",
    description: "Firstbase gründet US-Gesellschaften für Gründer aus über 190 Ländern ab 99 $. Für wen es passt, Haken und Vergleich mit doola und Stripe Atlas.",
    answer: "Ja, für die meisten Gründer außerhalb der USA. Firstbase gründet online eine LLC oder C-Corp in Delaware oder Wyoming ab 99 $ einmalig, beantragt Ihre EIN und betreut Gründer aus über 190 Ländern. Planen Sie die jährliche Gebühr für den Registered Agent ein; Gründer in sanktionierten Ländern wie Russland, Iran oder Belarus betreut Firstbase nicht.",
    sections: [
      { h: "Für wen Firstbase passt", p: "Firstbase richtet sich an Gründer, die eine US-Gesellschaft wollen, ohne in die USA zu ziehen: SaaS-Gründer, Agenturen, Berater und Online-Händler, die eine US-Gesellschaft für US-Kunden, Zahlungsanbieter oder Investoren brauchen. Sie können eine LLC oder C-Corp gründen und zwischen Delaware und Wyoming wählen." },
      { h: "Worauf Sie achten sollten", p: "Der Preis von 99 $ deckt nur die Gründung ab. Der Registered Agent kostet 299 $/Jahr pro Bundesstaat, und eine Single-Member-LLC mit Eigentümer außerhalb der USA braucht jedes Jahr eine Steuererklärung; das Paket von Firstbase dafür kostet 899 $/Jahr. Firstbase gründet nur US-Gesellschaften und hilft nicht, wenn Sie eine britische oder EU-Gesellschaft brauchen." },
      { h: "Firstbase vs. doola vs. Stripe Atlas", p: "doola bündelt EIN, Registered Agent und eine US-Adresse in einem Jahrespreis ab 297 $/Jahr. Stripe Atlas gründet nur in Delaware und berechnet einmalig 500 $, mit einem Stripe-Konto, das sofort Zahlungen annimmt. Firstbase ist am günstigsten im Einstieg und als einziger der drei auch in Wyoming verfügbar." },
      { h: "Nach der Gründung", p: "Die meisten Gründer eröffnen danach ein US-Geschäftskonto. Mercury eröffnet Konten für in den USA gegründete Gesellschaften mit US-Geschäftstätigkeit und verlangt keinen Wohnsitz in den USA, ist aber nicht in jedem Land verfügbar; prüfen Sie die Länderliste vor der Gründung." },
    ],
    faqs: [
      { q: "Muss ich für Firstbase in die USA reisen?", a: "Nein. Firstbase gründet die Gesellschaft und beantragt die EIN online, sodass Sie alles von zu Hause aus erledigen." },
      { q: "Kann Firstbase eine Gesellschaft in Wyoming gründen?", a: "Ja. Firstbase bietet Delaware oder Wyoming. Stripe Atlas gründet nur in Delaware." },
    ],
  },
  {
    slug: "us-llc-aus-deutschland-gruenden",
    en: "how-to-form-a-us-llc-from-germany",
    question: "Wie gründe ich eine US-LLC aus Deutschland?",
    title: "US-LLC aus Deutschland gründen: Schritt für Schritt",
    description: "US-LLC aus Deutschland online gründen, ohne Reise: Schritte, Kosten bei Firstbase, doola und Stripe Atlas und die Steuerfrage vorab.",
    answer: "Sie können eine US-LLC von Deutschland aus online gründen, ohne zu reisen. Wählen Sie einen Bundesstaat wie Delaware oder Wyoming, lassen Sie Firstbase, doola oder Stripe Atlas die Gesellschaft anmelden und die EIN beantragen und eröffnen Sie dann ein US-Geschäftskonto. Klären Sie die deutsche Steuerseite vorher mit einem Steuerberater.",
    sections: [
      { h: "Schritt 1: Zuerst die Steuerfrage klären", p: "Wenn Sie in Deutschland wohnen und die LLC von dort aus führen, müssen Sie wissen, wo die Gewinne versteuert werden und was Sie in Deutschland melden. Das hängt von Ihrer Struktur ab; sprechen Sie deshalb vor der Gründung mit einem deutschen Steuerberater, nicht danach." },
      { h: "Schritt 2: Bundesstaat und Gründungsdienst wählen", p: "Firstbase gründet eine LLC oder C-Corp in Delaware oder Wyoming ab 99 $ einmalig, der Registered Agent kostet 299 $/Jahr pro Bundesstaat. doola beginnt ab 297 $/Jahr zuzüglich staatlicher Gebühren und enthält EIN, Registered Agent und eine US-Adresse. Stripe Atlas gründet nur in Delaware, für einmalig 500 $." },
      { h: "Schritt 3: EIN und US-Geschäftskonto", p: "Die EIN ist die US-Steuernummer, die Banken und Zahlungsanbieter verlangen, und alle drei Dienste beantragen sie für Sie. Mit der EIN können Sie ein US-Geschäftskonto beantragen. Mercury eröffnet Konten für in den USA gegründete Gesellschaften mit US-Geschäftstätigkeit; prüfen Sie vorher die Länderliste." },
      { h: "Schritt 4: Jährliche Meldungen erledigen", p: "Eine US-LLC hat jährliche Meldungen auf Bundesstaatsebene, und eine Single-Member-LLC mit Eigentümer im Ausland reicht zusätzlich Form 5472 beim IRS ein. Das Steuerpaket von Firstbase für solche LLCs kostet 899 $/Jahr inklusive Form 5472; doola deckt State Reports und Steuererklärungen im Tarif Tax & Compliance für 1.999 $/Jahr ab." },
    ],
    faqs: [
      { q: "Brauche ich eine US-Adresse, um aus Deutschland eine LLC zu gründen?", a: "Nein. Ihr Registered Agent stellt die Adresse, die der Bundesstaat verlangt. Der Starter-Tarif von doola enthält zusätzlich eine US-Adresse, und Firstbase bietet eine Postadresse als Zusatzleistung." },
      { q: "Welcher Gründungsdienst ist im Einstieg am günstigsten?", a: "Firstbase, mit 99 $ einmalig zuzüglich staatlicher Gebühren. Denken Sie an den Registered Agent für 299 $/Jahr pro Bundesstaat obendrauf." },
    ],
  },
  {
    slug: "mermaid-code-in-miro-diagramm-umwandeln",
    en: "how-to-turn-mermaid-code-into-a-miro-diagram",
    question: "Wie wird Mermaid-Code in Miro zu einem bearbeitbaren Diagramm?",
    title: "Mermaid-Code in ein Miro-Diagramm umwandeln",
    description: "Mermaid-Code auf ein Miro-Board einfügen und er wird zu bearbeitbaren Miro-Formen. So funktioniert es, so nutzen KI-Agenten es per Miro MCP, und das fehlt noch.",
    answer: "Fügen Sie den Mermaid-Code auf ein Miro-Board ein, ziehen Sie eine .mmd-Datei hinein oder bitten Sie einen KI-Agenten mit Miro MCP, das Diagramm zu zeichnen. Miro stellt es als bearbeitbare Formen dar, nicht als Bild, und hält Code und Diagramm synchron. Das ist in jedem Tarif kostenlos, auch im Gratis-Tarif.",
    sections: [
      { h: "Warum Gründer überhaupt bei Mermaid landen", p: "Wenn Sie Claude, ChatGPT oder Cursor bitten, Ihren Onboarding-, Zahlungs- oder Freigabeprozess zu erklären, kommt die Antwort oft als Mermaid-Diagramm: ein paar Zeilen Text, die Kästen und Pfeile beschreiben. Das ist schnell geschrieben und lässt sich gut in einem Repo oder Dokument ablegen, aber schwer mit Mitgründern, Steuerberatern oder Kunden besprechen, die keinen Code lesen. Miros Mermaid-Unterstützung schließt diese Lücke: Derselbe Text wird zu einem Diagramm, das das ganze Team auf einem gemeinsamen Board ansehen, kommentieren und ändern kann." },
      { h: "Drei Wege aufs Board", p: "Am schnellsten kopieren Sie den Mermaid-Code aus Editor, Dokument oder KI-Chat und fügen ihn direkt auf ein Miro-Board ein. Sie können auch eine .mmd- oder .mermaid-Datei vom Rechner auf das Board ziehen. Oder Sie starten im Diagramm-Format: Erstellungsleiste öffnen, Formate und dann Diagramm wählen, auf Build with code klicken und den Code einfügen oder eine Mermaid-Vorlage wählen. Bei einem Syntaxfehler zeigt Miro einen Hinweis auf dem Board; sobald Sie ihn im Code-Bereich korrigieren, erscheint das Diagramm. Sie müssen Ihre Syntax für Miro nicht kürzen: Miro unterstützt die Formen der Mermaid-Versionen 10 und 11, sodass Diagramme aus Mermaid Live, Mermaid AI oder anderen Tools mit den gewünschten Formtypen erscheinen." },
      { h: "Den KI-Agenten zeichnen lassen", p: "Wenn Sie ein MCP-fähiges Tool wie Claude Code oder Cursor nutzen, verbinden Sie es mit Miros MCP-Server und bitten es, ein Mermaid-Diagramm auf einem Board anzulegen; für ein bestehendes Board geben Sie den Board-Link mit. Der Agent kann das Diagramm auch zurücklesen und direkt aktualisieren, sodass die Version in Ihrem Code und die Version, die das Team in Miro bearbeitet, gleich bleiben. Ändert ein Agent ein Diagramm, kann er eine Legende hinzufügen, die zeigt, was hinzugefügt, entfernt oder geändert wurde. In Enterprise-Tarifen muss ein Admin Miro MCP zuerst freischalten." },
      { h: "Wie ein Whiteboard bearbeiten, als Code behalten", p: "Öffnen Sie das Diagramm im Fokusmodus, dann ändern Sie Formen, Texte und Farben direkt; der Mermaid-Code passt sich an. Bearbeiten Sie stattdessen den Code, wird das Diagramm neu gezeichnet. Wählen Sie eine Form aus, wird ihre Codezeile markiert und umgekehrt, sodass Sie sofort sehen, was eine Änderung bewirkt. Ein Flussdiagramm lässt sich auch ohne Code erweitern: Form aus dem Formen-Bereich hinzufügen oder auf das + einer Form klicken, um einen verbundenen Schritt anzuhängen. Im Layout-Bereich stellen Sie Richtung, Abstände und Formgrößen ein." },
      { h: "Für Entwicklungs- und Produktteams", p: "Mermaid ist Text, das Diagramm kann also im Repo neben dem Code liegen, den es beschreibt, und sich im selben Pull Request ändern. Der übliche Ablauf: Ein Agent entwirft aus dem Code ein Architektur-, Sequenz- oder ER-Diagramm, das Team prüft es auf einem Miro-Board neben Anforderungen, Recherche und Roadmap und kommentiert oder bearbeitet es gemeinsam in Echtzeit. Steht das Design, liest ein Agent das Mermaid vom Board zurück und aktualisiert die Doku, sodass Diagramm im Repo und auf dem Board nicht auseinanderlaufen. Weil die Formen native Miro-Inhalte sind, können Produktmanager und Analysten mitprüfen, ohne Mermaid zu lernen." },
      { h: "Ein praktisches Beispiel für kleine Teams", p: "Angenommen, Sie gründen eine Firma im Ausland und alle sollen die Reihenfolge sehen: Firma gründen, Steuernummer holen, Geschäftskonto eröffnen, Zahlungen anbinden, dann einstellen. Lassen Sie Ihren KI-Assistenten das als Mermaid-Flussdiagramm schreiben, fügen Sie es in Miro ein und gehen Sie es im Call gemeinsam durch. Ihr Steuerberater kommentiert den Bank-Schritt, Ihr Mitgründer ergänzt einen Zweig für den Fall, dass die erste Bank absagt. Der Code passt weiter zum Board, Sie können ihn also in Ihre internen Dokumente zurückkopieren, wenn der Plan steht. Genau diesen Ablauf haben wir beim Schreiben dieser Seite als Mermaid formuliert, und er passt in eine Zeile: flowchart LR; A[Firma gründen] --> B[Steuernummer holen] --> C[Geschäftskonto eröffnen] --> D[Zahlungen anbinden] --> E[Einstellen]. Fügen Sie ihn auf ein Miro-Board ein und ergänzen Sie einen Zweig vom Bank-Schritt, etwa C --> F[Zweite Bank versuchen], um zu sehen, wie sich Code und Diagramm gemeinsam ändern. Überrascht hat uns, wie wenig Mermaid man braucht: Fünf Kästen und vier Pfeile geben einem Mitgründer schon etwas Konkretes zum Diskutieren." },
      { h: "Was noch nicht geht", p: "Visuell bearbeiten lassen sich vorerst nur Flussdiagramme. Zustands-, Sequenz-, Klassen- und ER-Diagramme erscheinen bereits als native Miro-Formen, werden aber im Code bearbeitet, bis die visuelle Bearbeitung kommt; andere Mermaid-Typen erscheinen als Bild, das sich auf dem Board nicht bearbeiten lässt. Visuelle Bearbeitung und Code-Bereich gibt es nur im Fokusmodus, und Miro ordnet das Diagramm automatisch an, Formen lassen sich also nicht frei verschieben. Wer das braucht, kann ein Diagramm auf Freiform umstellen, es ist dann aber nicht mehr mit dem Mermaid-Code verknüpft und Agenten können es nicht mehr über MCP bearbeiten." },
    ],
    faqs: [
      { q: "Ist Mermaid in Miro kostenlos?", a: "Ja. Mermaid-Diagramme gibt es in Miros Tarifen Free, Starter, Business, Enterprise und Education, im Browser und in der Desktop-App, und laut Miro bleibt es nach der Beta in jedem Tarif kostenlos." },
      { q: "Welche Mermaid-Diagramme kann ich in Miro visuell bearbeiten?", a: "Flussdiagramme. Zustands-, Sequenz-, Klassen- und ER-Diagramme erscheinen als Miro-Formen, werden vorerst aber im Code bearbeitet; andere Mermaid-Typen erscheinen als Bild." },
      { q: "Kann ich das Diagramm exportieren?", a: "Ja. Über das Mehr-Menü des Diagramms exportieren Sie es als PDF oder Bild oder kopieren einen Link, der das Diagramm im Fokusmodus öffnet. Ein verbundener Agent kann den Mermaid-Code auch für Ihre Dokumente zurücklesen." },
    ],
  },
];

export const questionDeByEn = (en: string) => questionsDe.find((q) => q.en === en);
export const getQuestionDe = (slug: string) => questionsDe.find((q) => q.slug === slug);
