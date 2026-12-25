import type { NeedId, UseCase } from "@/data/types";
import { NEED_LABELS, USECASE_LABELS } from "./vocab";
import { NEED_LABELS_DE, USECASE_LABELS_DE } from "./labels-de";

export type Locale = "en" | "de";

/** Visible text of the tool finder, per language. */
export const UI = {
  en: {
    findPath: "/find", toolsPath: "/tools", detailsSuffix: "",
    heading: "Find the right tools for your business.", intro: "Tell us what you're trying to get done, in your own words. We'll pick the tool that fits and tell you why.",
    understood: "We understood:", loading: "Matching your needs against our tool database…",
    errGeneric: "Something went wrong.", errNetwork: "We couldn't reach the matching service. Please try again.",
    qIntro: "A few quick questions so we can match you properly", showMatches: "Show My Matches →", skip: "Skip and show results",
    noMatchTitle: "We don't have a strong match for that yet",
    noMatchText: "We've noted your request and use it to add new partners. Try describing the job in a different way, or",
    browseAll: "browse all tools",
    verdictKicker: "Your plan in one look", ourPick: "Our pick", thenAdd: "Then add", skipThese: "Skip", seeWhy: "See why ↓", visit: (n: string) => `Visit ${n} ↗`,
    topMatches: (label?: string) => `Your top matches${label ? ` for ${label.toLowerCase()}` : ""}`,
    rankedBy: "Ranked by how well each tool meets your needs. Partner commissions never affect the order.",
    guideLead: "Want the full picture?", guideLink: (h1: string) => `Read our guide: ${h1} →`,
    notShown: (n: number, country: string) => `Not shown: ${n} tool${n > 1 ? "s" : ""} that don't accept companies registered in ${country}`,
    notShownWhy: "Their own sign-up rules exclude your company's country, so we don't recommend them.",
    unmet: (xs: string) => <const>["We don't have a good partner for ", xs, " yet — we've noted it."],
    stackTitle: "Everything you need, in one plan", completeTitle: "Complete your setup",
    goalTitle: "Your next steps", goalLead: "The jobs that usually come next for this goal, with one pick each, ranked by the same score.", goalLink: (h: string) => `Full plan: ${h}`,
    saved: (n: number) => `★ You have ${n} saved tool${n > 1 ? "s" : ""} on this device.`,
    affiliate: "Some links are affiliate links: we may earn a commission at no extra cost to you.", disclosure: "Disclosure", disclosurePath: "/disclosure",
    // MatchCard
    status: { good: "Excellent", ok: "Good", check: "Needs checking", poor: "Weak", na: "Not given" },
    conf: { High: "🟢 High data confidence", Medium: "🟡 Medium data confidence", Low: "⚪ Low data confidence" },
    bestMatch: "Best match for your business", bestForUc: (l: string) => `Best for: ${l}`,
    yourNeed: "Your need", fit: "Fit", whyRec: "Why we recommend this", benefits: "Key benefits", bestFor: "Best for:", pricing: "Pricing:",
    checked: (d: string) => ` (checked ${d})`, confirm: " — confirm on their site", consider: "Things to consider",
    checkedAgainst: "Checked against official pages:", officialSite: "the official website", on: "on", mayChange: "Prices and features can change.",
    comparing: "✓ Comparing", compare: "Compare", savedBtn: "★ Saved", save: "☆ Save", whyScore: (n: number) => `Why ${n}%?`, details: "Details",
    howScored: (name: string) => `How we scored ${name} for you`, total: "Total",
    scoreNote: "Scores use only your needs and the tool's features, markets and pricing. Partner commissions never affect the ranking.",
    dateLocale: "en-GB", match: "MATCH",
    // StackPlan
    stackKicker: "Complete my stack", tool: "Tool", purpose: "Purpose", matchCol: "Match", optional: "Optional", alongside: "(works well alongside)",
    overlap: "One tool covers more than one need here, so you avoid paying for overlapping subscriptions.",
    emailTitle: "Email me my personalised plan", emailThanksSent: "Thanks! Your plan is on its way. Check your inbox.", emailThanks: "Thanks! We've received your request.",
    emailPlaceholder: "you@company.com", sending: "Sending…", emailBtn: "Email me my plan",
    emailPrivacy: "We only use your email to send this plan. See our", privacy: "privacy policy", privacyPath: "/privacy", emailError: "Please check your email address and try again.",
    // CompareTable
    whichOne: "Which one is right for you?", basedOn: "Based on your business requirements.", swipe: "Swipe to compare →", yourMatch: "Your match",
    budgetFit: "Budget fit", fits: "✅ Fits", checkB: "🟡 Check", pricingRow: "Pricing", dataConf: "Data confidence", confLevel: { High: "High", Medium: "Medium", Low: "Low" },
    recommendation: "Recommendation", bestStar: "⭐ Best match", complementary: "Complementary", alternative: "Alternative", explore: "Explore ↗",
    ourReco: "Our recommendation", startWith: "Start with", ifPriority: (x: string) => ` if your priority is ${x.toLowerCase()}`, add: "Add", ifAlso: (x: string) => ` if you also need ${x.toLowerCase()}.`,
    // SearchBox
    ask: "What are you trying to achieve?", describe: "Describe what you need…", example: "I run an online store and need email marketing and a CRM.",
    eg: "e.g.", ownWords: "Write in your own words — English or Türkçe.", findBtn: "Find My Tools →", popular: "Popular searches",
  },
  de: {
    findPath: "/de/finder", toolsPath: "/de/tools", detailsSuffix: "",
    heading: "Finden Sie die richtigen Tools für Ihr Unternehmen.", intro: "Beschreiben Sie in eigenen Worten, was Sie erreichen wollen. Wir nennen das passende Tool und sagen Ihnen, warum.",
    understood: "Das haben wir verstanden:", loading: "Wir gleichen Ihren Bedarf mit unserer Tool-Datenbank ab…",
    errGeneric: "Etwas ist schiefgelaufen.", errNetwork: "Der Tool-Finder ist gerade nicht erreichbar. Bitte versuchen Sie es erneut.",
    qIntro: "Ein paar kurze Fragen, damit die Empfehlung passt", showMatches: "Meine Empfehlungen zeigen →", skip: "Überspringen und Ergebnisse zeigen",
    noMatchTitle: "Dafür haben wir noch keinen passenden Anbieter",
    noMatchText: "Wir haben Ihre Anfrage notiert und nutzen sie, um neue Partner aufzunehmen. Beschreiben Sie Ihr Vorhaben anders, oder",
    browseAll: "sehen Sie sich alle Tools an",
    verdictKicker: "Ihr Plan auf einen Blick", ourPick: "Unsere Empfehlung", thenAdd: "Danach ergänzen", skipThese: "Lieber nicht", seeWhy: "Warum? ↓", visit: (n: string) => `${n} besuchen ↗`,
    topMatches: (label?: string) => `Ihre besten Treffer${label ? `: ${label}` : ""}`,
    rankedBy: "Sortiert danach, wie gut jedes Tool Ihren Bedarf erfüllt. Partnerprovisionen beeinflussen die Reihenfolge nie.",
    guideLead: "Mehr Überblick gewünscht?", guideLink: (h1: string) => `Zum Ratgeber: ${h1} →`,
    notShown: (n: number, country: string) => `Nicht angezeigt: ${n} ${n > 1 ? "Tools, die" : "Tool, das"} keine Unternehmen aus ${country} ${n > 1 ? "annehmen" : "annimmt"}`,
    notShownWhy: "Ihre eigenen Anmelderegeln schließen das Sitzland Ihres Unternehmens aus, daher empfehlen wir sie nicht.",
    unmet: (xs: string) => <const>["Für ", xs, " haben wir noch keinen guten Partner – wir haben es notiert."],
    stackTitle: "Alles, was Sie brauchen, in einem Plan", completeTitle: "Vervollständigen Sie Ihr Setup",
    goalTitle: "Ihre nächsten Schritte", goalLead: "Die Aufgaben, die bei diesem Ziel meist als Nächstes kommen, je eine Empfehlung nach demselben Score.", goalLink: (h: string) => `Ganzer Plan: ${h}`,
    saved: (n: number) => `★ Sie haben ${n} ${n > 1 ? "Tools" : "Tool"} auf diesem Gerät gespeichert.`,
    affiliate: "Einige Links sind Affiliate-Links: Wir erhalten eventuell eine Provision, ohne Mehrkosten für Sie.", disclosure: "Hinweis", disclosurePath: "/de/affiliate-hinweis",
    status: { good: "Hervorragend", ok: "Gut", check: "Bitte prüfen", poor: "Schwach", na: "Nicht angegeben" },
    conf: { High: "🟢 Hohe Datenqualität", Medium: "🟡 Mittlere Datenqualität", Low: "⚪ Geringe Datenqualität" },
    bestMatch: "Beste Wahl für Ihr Unternehmen", bestForUc: (l: string) => `Ideal für: ${l}`,
    yourNeed: "Ihr Bedarf", fit: "Passung", whyRec: "Warum wir es empfehlen", benefits: "Wichtigste Vorteile", bestFor: "Ideal für:", pricing: "Preis:",
    checked: (d: string) => ` (geprüft am ${d})`, confirm: " – auf der Website des Anbieters prüfen", consider: "Zu beachten",
    checkedAgainst: "Abgeglichen mit offiziellen Seiten:", officialSite: "der offiziellen Website", on: "am", mayChange: "Preise und Funktionen können sich ändern.",
    comparing: "✓ Im Vergleich", compare: "Vergleichen", savedBtn: "★ Gespeichert", save: "☆ Merken", whyScore: (n: number) => `Warum ${n} %?`, details: "Details",
    howScored: (name: string) => `So haben wir ${name} für Sie bewertet`, total: "Gesamt",
    scoreNote: "Die Bewertung nutzt nur Ihren Bedarf sowie Funktionen, Märkte und Preise des Tools. Partnerprovisionen beeinflussen das Ranking nie.",
    dateLocale: "de-DE", match: "PASSUNG",
    stackKicker: "Mein komplettes Setup", tool: "Tool", purpose: "Zweck", matchCol: "Passung", optional: "Optional", alongside: "(passt gut dazu)",
    overlap: "Ein Tool deckt hier mehr als einen Bedarf ab, so zahlen Sie nicht für doppelte Abos.",
    emailTitle: "Meinen persönlichen Plan per E-Mail senden", emailThanksSent: "Danke! Ihr Plan ist unterwegs. Sehen Sie in Ihrem Posteingang nach.", emailThanks: "Danke! Wir haben Ihre Anfrage erhalten.",
    emailPlaceholder: "sie@firma.de", sending: "Wird gesendet…", emailBtn: "Plan per E-Mail senden",
    emailPrivacy: "Wir nutzen Ihre E-Mail-Adresse nur, um diesen Plan zu senden. Siehe unsere", privacy: "Datenschutzerklärung", privacyPath: "/de/datenschutz", emailError: "Bitte prüfen Sie Ihre E-Mail-Adresse und versuchen Sie es erneut.",
    whichOne: "Welches passt zu Ihnen?", basedOn: "Basierend auf Ihren Anforderungen.", swipe: "Zum Vergleichen wischen →", yourMatch: "Ihre Passung",
    budgetFit: "Budget", fits: "✅ Passt", checkB: "🟡 Prüfen", pricingRow: "Preis", dataConf: "Datenqualität", confLevel: { High: "Hoch", Medium: "Mittel", Low: "Gering" },
    recommendation: "Empfehlung", bestStar: "⭐ Beste Wahl", complementary: "Ergänzung", alternative: "Alternative", explore: "Ansehen ↗",
    ourReco: "Unsere Empfehlung", startWith: "Starten Sie mit", ifPriority: (x: string) => `, wenn Ihre Priorität ${x} ist`, add: "Ergänzen Sie", ifAlso: (x: string) => `, wenn Sie auch ${x} brauchen.`,
    ask: "Was möchten Sie erreichen?", describe: "Beschreiben Sie, was Sie brauchen…", example: "Ich betreibe einen Onlineshop und brauche E-Mail-Marketing und ein CRM.",
    eg: "z. B.", ownWords: "Schreiben Sie in Ihren eigenen Worten – auf Deutsch oder Englisch.", findBtn: "Tools finden →", popular: "Beliebte Suchen",
  },
} as const;

export const needLabels = (l: Locale): Record<NeedId, string> => (l === "de" ? NEED_LABELS_DE : NEED_LABELS);
export const useCaseLabels = (l: Locale): Record<UseCase, string> => (l === "de" ? USECASE_LABELS_DE : USECASE_LABELS);

export const POPULAR_DE = [
  "Website mit KI erstellen", "E-Mail-Marketing für meinen Onlineshop", "Geschäftskonto eröffnen", "Mitarbeiter im Ausland einstellen",
  "B2B-Kunden finden", "Bei Google ranken (SEO)", "Social-Media-Beiträge planen", "Buchhaltung und Rechnungen",
  "US-Firma gründen", "Verträge elektronisch unterschreiben",
];
