import type { Faq } from "@/data/seo";

/**
 * FAQs for hub pages (lists of calculators, country pages, alternatives, resources), per language.
 * They explain how the hub's data is produced; every statement restates the site's published method
 * (official sources, check dates, Tool Match Score, no commission in rankings). No prices or new claims.
 */
type Hub = "calculators" | "accounts" | "alternatives" | "resources";
export const HUB_FAQS: Record<Hub, Partial<Record<"en" | "de" | "es", { title: string; intro?: string; faqs: Faq[] }>>> = {
  calculators: {
    en: { title: "About these calculators", intro: "Each calculator turns your inputs into a cost estimate using the prices we verified on each provider's official pricing page, with the date we checked them. Use the result to compare options before you request quotes.", faqs: [
      { q: "How accurate are the calculator results?", a: "They are estimates built from published list prices. Providers can quote differently for your country, volume or contract length, so treat the result as a starting point and confirm the final price with the provider." },
      { q: "Where do the prices come from?", a: "From each provider's official pricing page. Every calculator shows which providers it uses, and each provider's tool page shows the date we last checked its prices." },
      { q: "Do affiliate commissions affect the results?", a: "No. Calculators use published prices only, and rankings elsewhere on the site use the Tool Match Score, which does not read commission data." },
    ] },
    de: { title: "Über diese Rechner", intro: "Jeder Rechner macht aus Ihren Angaben eine Kostenschätzung, auf Basis der Preise, die wir auf der offiziellen Preisseite jedes Anbieters geprüft haben, mit Prüfdatum. Nutzen Sie das Ergebnis, um Optionen zu vergleichen, bevor Sie Angebote anfragen.", faqs: [
      { q: "Wie genau sind die Ergebnisse der Rechner?", a: "Es sind Schätzungen auf Basis veröffentlichter Listenpreise. Anbieter können für Ihr Land, Ihr Volumen oder Ihre Vertragslaufzeit andere Preise nennen. Nehmen Sie das Ergebnis als Ausgangspunkt und bestätigen Sie den Endpreis beim Anbieter." },
      { q: "Woher stammen die Preise?", a: "Von der offiziellen Preisseite jedes Anbieters. Jeder Rechner zeigt, welche Anbieter er nutzt, und jede Tool-Seite zeigt, wann wir die Preise zuletzt geprüft haben." },
      { q: "Beeinflussen Affiliate-Provisionen die Ergebnisse?", a: "Nein. Die Rechner nutzen nur veröffentlichte Preise, und Rankings auf der Website basieren auf dem Tool Match Score, der keine Provisionsdaten liest." },
    ] },
  },
  accounts: {
    en: { title: "How we check country eligibility", faqs: [
      { q: "What does 'accepts companies from' mean?", a: "The provider lists that country as supported for the company that signs up, on its official eligibility or terms page. We record the page and the date we checked it." },
      { q: "Does 'accepted' mean my account will be approved?", a: "No. Being on the provider's country list is only the first requirement. Providers also review where the owners live, what the business does and its documents, and the decision is always theirs." },
      { q: "Why are some providers marked as not confirmed?", a: "When a provider's official pages don't state clearly whether it accepts companies from a country, we mark it as not confirmed instead of guessing, and we don't count it as an option." },
    ] },
    de: { title: "So prüfen wir die Länderzulassung", faqs: [
      { q: "Was bedeutet „nimmt Unternehmen an“?", a: "Der Anbieter führt das Land auf seiner offiziellen Zulassungs- oder AGB-Seite als unterstützt für das Unternehmen, das sich anmeldet. Wir halten die Seite und das Prüfdatum fest." },
      { q: "Heißt „angenommen“, dass mein Konto genehmigt wird?", a: "Nein. Auf der Länderliste des Anbieters zu stehen, ist nur die erste Voraussetzung. Anbieter prüfen außerdem, wo die Inhaber wohnen, was das Unternehmen macht und welche Unterlagen es hat. Die Entscheidung liegt immer bei ihnen." },
      { q: "Warum sind manche Anbieter als nicht bestätigt markiert?", a: "Wenn die offiziellen Seiten eines Anbieters nicht klar sagen, ob er Unternehmen aus einem Land annimmt, markieren wir ihn als nicht bestätigt, statt zu raten, und zählen ihn nicht als Option." },
    ] },
    es: { title: "Cómo comprobamos los países admitidos", faqs: [
      { q: "¿Qué significa «acepta empresas de»?", a: "El proveedor incluye ese país como admitido para la empresa que se registra, en su página oficial de requisitos o en sus términos. Guardamos la página y la fecha de comprobación." },
      { q: "¿«Aceptada» significa que aprobarán mi cuenta?", a: "No. Estar en la lista de países del proveedor es solo el primer requisito. Los proveedores también revisan dónde viven los titulares, a qué se dedica la empresa y qué documentos tiene. La decisión siempre es suya." },
      { q: "¿Por qué algunos proveedores aparecen sin confirmar?", a: "Cuando las páginas oficiales de un proveedor no dicen con claridad si acepta empresas de un país, lo marcamos como sin confirmar en lugar de suponerlo, y no lo contamos como opción." },
    ] },
  },
  alternatives: {
    en: { title: "How we pick alternatives", faqs: [
      { q: "How are the alternatives ranked?", a: "By Tool Match Score for the same job the original tool does: core need, budget, country and market, features, company size, integrations, ease of setup, scalability and support. Commission is never part of the score." },
      { q: "Are prices and country limits checked?", a: "Yes. We show prices and which countries' companies can sign up only when we verified them on the provider's official site, with the date. Anything we couldn't verify is marked as not verified." },
      { q: "Can an alternative that pays no commission rank first?", a: "Yes, and it often does. We list tools without affiliate programmes and recommend them when they fit best." },
    ] },
    de: { title: "So wählen wir Alternativen aus", faqs: [
      { q: "Wie werden die Alternativen sortiert?", a: "Nach Tool Match Score für dieselbe Aufgabe wie das Original-Tool: Kernbedarf, Budget, Land und Markt, Funktionen, Unternehmensgröße, Integrationen, Einrichtung, Skalierbarkeit und Support. Provisionen fließen nie in den Score ein." },
      { q: "Sind Preise und Länderregeln geprüft?", a: "Ja. Preise und die Länder, aus denen sich Unternehmen anmelden können, zeigen wir nur, wenn wir sie auf der offiziellen Website des Anbieters geprüft haben, mit Datum. Was wir nicht prüfen konnten, ist als nicht verifiziert markiert." },
      { q: "Kann eine Alternative ohne Provision auf Platz eins stehen?", a: "Ja, und das kommt oft vor. Wir führen auch Tools ohne Affiliate-Programm auf und empfehlen sie, wenn sie am besten passen." },
    ] },
  },
  resources: {
    en: { title: "About our resources", faqs: [
      { q: "Where does the information come from?", a: "Prices, country eligibility, features and integrations come from each provider's official website or help centre, never from review or affiliate blogs. Each tool page shows the date of the check and links the official pages used." },
      { q: "How often is the content updated?", a: "We recheck when providers change their prices or terms and show the latest check date on each page. Guides show when they were last reviewed." },
      { q: "Is YourGrowthTools free to use?", a: "Yes. Guides, comparisons, calculators and the tool finder are free and need no account. Some providers pay us a commission when someone signs up through our link; it never changes a tool's score or position." },
    ] },
    de: { title: "Über unsere Ressourcen", faqs: [
      { q: "Woher stammen die Informationen?", a: "Preise, Länderzulassung, Funktionen und Integrationen stammen von der offiziellen Website oder dem Hilfecenter jedes Anbieters, nie von Bewertungs- oder Affiliate-Blogs. Jede Tool-Seite zeigt das Prüfdatum und verlinkt die offiziellen Seiten." },
      { q: "Wie oft werden die Inhalte aktualisiert?", a: "Wir prüfen erneut, wenn Anbieter Preise oder Bedingungen ändern, und zeigen auf jeder Seite das letzte Prüfdatum. Ratgeber zeigen, wann sie zuletzt überprüft wurden." },
      { q: "Ist YourGrowthTools kostenlos?", a: "Ja. Ratgeber, Vergleiche, Rechner und der Tool-Finder sind kostenlos und ohne Konto nutzbar. Einige Anbieter zahlen uns eine Provision, wenn sich jemand über unseren Link anmeldet; das ändert nie den Score oder die Position eines Tools." },
    ] },
  },
};
