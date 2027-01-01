import { feeTablesDe } from "@/data/de/fee-tables";
/**
 * Per-transaction fee tables for tools people search "fees" for.
 * Every row is copied from the official pricing page in `source` on `checkedAt`.
 * Never add a fee from memory or a third-party site.
 */
export interface FeeRow { item: string; fee: string }
export interface FeeTable {
  /** "fees": per-transaction fees (title says "Fees"); "plans": plan prices. */
  kind?: "fees" | "plans";
  /** Market the prices apply to, e.g. "US". */
  region: string;
  checkedAt: string;
  source: string;
  rows: FeeRow[];
  /** Extra FAQs answered only from the rows above. */
  faqs: { q: string; a: string }[];
  /** German version (same facts and amounts), shown on the DE tool page. With `region`, it is the German
   *  market's own table from the official German page (`source`), not a translation of the rows above. */
  de?: { rows: FeeRow[]; faqs: { q: string; a: string }[]; region?: string; source?: string; checkedAt?: string };
}

export const feeTables: Record<string, FeeTable> = {
  airwallex: {
    kind: "fees",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://www.airwallex.com/us/pricing",
    rows: [
      { item: "Explore plan", fee: "$0 a month, up to 10 free Spend users" },
      { item: "Grow plan", fee: "$12 per active Spend user a month, plus a platform fee based on team size" },
      { item: "Currency conversion (FX)", fee: "0.5% above interbank rates for major currencies, 1% for all others" },
      { item: "Domestic transfers in USD and CAD", fee: "Free" },
      { item: "SWIFT transfers to 200+ countries", fee: "$15–$25 per transfer (SHA and OUR)" },
      { item: "Corporate cards", fee: "Unlimited multi-currency cards with zero international fees" },
      { item: "Accepting domestic cards", fee: "2.8% + $0.30" },
      { item: "Accepting international cards", fee: "4.3% + $0.30" },
      { item: "Local payment methods (WeChat Pay, GrabPay and 160+ more)", fee: "$0.30 plus the payment method fee" },
      { item: "Invoicing", fee: "Free" },
      { item: "Subscriptions and usage-based billing", fee: "0.5% per successful transaction" },
      { item: "Automatic tax calculation", fee: "0.4% per transaction" },
    ],
    faqs: [
      { q: "What are Airwallex's fees?", a: "The Explore plan has no monthly fee. You pay per transaction: currency conversion costs 0.5% above interbank rates for major currencies (1% for others), SWIFT transfers cost $15–$25 each, and domestic USD and CAD transfers are free (airwallex.com US pricing, December 2026)." },
      { q: "Does Airwallex charge card fees?", a: "Airwallex's corporate cards have zero international fees. If you accept card payments, Airwallex charges 2.8% + $0.30 for domestic cards and 4.3% + $0.30 for international cards (US pricing, December 2026)." },
      { q: "What are Airwallex's payment gateway fees?", a: "In the US, 2.8% + $0.30 for domestic cards (Visa, Mastercard, American Express, Apple Pay, Google Pay), 4.3% + $0.30 for international cards, and $0.30 plus the method's own fee for local payment methods such as WeChat Pay (December 2026)." },
    ],
  },
  "textexpander": {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://textexpander.com/pricing",
    rows: [
      { item: "Free", fee: "$0: up to 5 active snippets, no card needed" },
      { item: "Pro", fee: "$5 per user a month" },
      { item: "Business", fee: "$10 per user a month, billed annually; shared snippet libraries for teams" },
      { item: "Enterprise", fee: "Custom quote; adds SSO and admin controls" },
      { item: "Monthly billing", fee: "Costs more than annual billing" },
      { item: "Preview", fee: "30-day preview of advanced features" },
    ],
    faqs: [
      { q: "Is TextExpander free?", a: "Yes. TextExpander has a free plan with up to 5 active snippets and no card needed. Paid plans start at $5 per user a month for Pro (textexpander.com, December 2026)." },
      { q: "How much does TextExpander cost for a team?", a: "TextExpander Business costs $10 per user a month, billed annually, and adds shared snippet libraries so a team uses the same wording. SSO and admin controls come with Enterprise, which is priced on request (textexpander.com, December 2026)." },
      { q: "Which devices does TextExpander work on?", a: "TextExpander works across apps on Mac, Windows and in Chrome, so the same snippets are available wherever you type (textexpander.com, December 2026)." },
    ],
  },
  "1password": {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://1password.com/pricing/business",
    rows: [
      { item: "Teams Starter Pack", fee: "$24.95 a month for up to 10 users ($2.49 per user), billed yearly" },
      { item: "Business", fee: "$8.99 per user a month, billed yearly ($107.88 per user a year); 1 user minimum; adds SSO and identity-provider integrations" },
      { item: "Enterprise Password Manager", fee: "Custom quote" },
      { item: "Individual (personal)", fee: "$3.99 a month, billed yearly" },
      { item: "Families (personal, 5 users)", fee: "$5.99 a month, billed yearly" },
      { item: "Free trial", fee: "14 days, no credit card" },
    ],
    faqs: [
      { q: "How much is 1Password Business per user?", a: "1Password Business costs $8.99 per user per month with annual billing, or $107.88 per user per year (€7.99 per user per month in euros). Small teams can choose the Teams Starter Pack at $24.95 a month for up to 10 users (1password.com, December 2026)." },
      { q: "How much does 1Password SaaS Manager cost?", a: "1Password doesn't publish a price for SaaS Manager: it is sold by quote through its sales team, on the enterprise pricing page (1password.com, January 2027)." },
      { q: "Does 1Password offer nonprofit discounts?", a: "Yes. 1Password says it offers discounts for eligible organizations, including nonprofits and journalists, plus custom volume pricing; you request them from its sales team (1password.com, December 2026)." },
    ],
  },
  "zoho-books": {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://www.zoho.com/us/books/pricing/",
    rows: [
      { item: "Free", fee: "$0: invoices, expenses, bank reconciliation, 1099s and 50+ reports; 1 user + 1 accountant" },
      { item: "Standard", fee: "$15 per organization a month, billed annually ($20 monthly): bank feeds, sales tax, custom reports, API; 3 users" },
      { item: "Professional", fee: "$40 a month, billed annually: multi-currency, inventory, projects, purchase orders; 5 users" },
      { item: "Premium", fee: "$60 a month, billed annually: budgets, cash flow forecasting, fixed assets, vendor portal; 10 users" },
      { item: "Extra users", fee: "$2.50 per user a month billed annually ($3 monthly); add-ons not available on Free" },
      { item: "Free trial", fee: "14 days on paid plans" },
    ],
    faqs: [
      { q: "How much does Zoho Books cost?", a: "Zoho Books has a free plan; paid plans in the US cost $15 (Standard, 3 users), $40 (Professional, 5 users) and $60 (Premium, 10 users) per organization a month billed annually, or $20 a month for Standard billed monthly. Extra users cost $2.50 a month billed annually, and paid plans have a 14-day free trial (zoho.com, December 2026)." },
      { q: "Is Zoho Books free?", a: "Yes. Zoho Books has a free plan for 1 user plus 1 accountant, with invoices, quotes, expenses, bank reconciliation, 1099 tracking and 50+ reports. Paid plans start at $15 per organization a month billed annually, with a 14-day free trial (zoho.com, December 2026)." },
      { q: "Which Zoho Books plan includes multi-currency?", a: "Multi-currency transactions and inventory tracking start on Professional, at $40 per organization a month billed annually in the US, which includes 5 users (zoho.com, December 2026). Prices exclude local taxes." },
    ],
  },
  semrush: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://www.semrush.com/prices/",
    rows: [
      { item: "Free", fee: "$0: 1 project and 10 reports a day, no credit card" },
      { item: "SEO", fee: "$117.33 a month billed annually, or $139 monthly: 5 websites, 500 keywords tracked daily" },
      { item: "Starter (SEO + AI Search)", fee: "$165.17 a month billed annually, or $199 monthly: adds 50 AI prompts tracked daily" },
      { item: "Pro+", fee: "$248.17 a month billed annually, or $299 monthly: 15 websites, 1,500 keywords" },
      { item: "Advanced", fee: "$455.67 a month billed annually, or $549 monthly: 40 websites, 5,000 keywords, API" },
      { item: "Extra users", fee: "From $45 a month per user; every plan includes 1 user" },
      { item: "Free trial", fee: "7 days on most toolkits" },
    ],
    faqs: [
      { q: "How much does Semrush cost?", a: "Semrush's SEO plan costs $117.33 a month billed annually, or $139 billed monthly. Starter (SEO + AI Search) is $165.17 a month annually, Pro+ $248.17 and Advanced $455.67. Each plan includes 1 user; extra users start at $45 a month (semrush.com, December 2026)." },
      { q: "Is Semrush free?", a: "Semrush has a free plan with 1 project and 10 reports a day, with no credit card needed. Most paid toolkits also come with a 7-day free trial (semrush.com, December 2026)." },
    ],
    de: {
      rows: [
        { item: "Gratis", fee: "0 $: 1 Projekt und 10 Berichte pro Tag, ohne Kreditkarte" },
        { item: "SEO", fee: "117,33 $ pro Monat bei jährlicher Abrechnung oder 139 $ monatlich: 5 Websites, 500 täglich verfolgte Keywords" },
        { item: "Starter (SEO + KI-Suche)", fee: "165,17 $ pro Monat bei jährlicher Abrechnung oder 199 $ monatlich: dazu 50 täglich verfolgte KI-Prompts" },
        { item: "Pro+", fee: "248,17 $ pro Monat bei jährlicher Abrechnung oder 299 $ monatlich: 15 Websites, 1.500 Keywords" },
        { item: "Advanced", fee: "455,67 $ pro Monat bei jährlicher Abrechnung oder 549 $ monatlich: 40 Websites, 5.000 Keywords, API" },
        { item: "Zusätzliche Nutzer", fee: "Ab 45 $ pro Monat und Nutzer; jeder Tarif enthält 1 Nutzer" },
        { item: "Kostenloser Test", fee: "7 Tage für die meisten Toolkits" },
      ],
      faqs: [
        { q: "Was kostet Semrush?", a: "Der SEO-Tarif von Semrush kostet 117,33 $ pro Monat bei jährlicher Abrechnung oder 139 $ monatlich. Starter (SEO + KI-Suche) kostet 165,17 $ pro Monat jährlich, Pro+ 248,17 $ und Advanced 455,67 $. Jeder Tarif enthält 1 Nutzer; weitere Nutzer gibt es ab 45 $ pro Monat (semrush.com, Dezember 2026)." },
        { q: "Ist Semrush kostenlos?", a: "Semrush hat einen Gratis-Tarif mit 1 Projekt und 10 Berichten pro Tag, ohne Kreditkarte. Die meisten bezahlten Toolkits lassen sich außerdem 7 Tage kostenlos testen (semrush.com, Dezember 2026)." },
      ],
    },
  },
  hostinger: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://www.hostinger.com/pricing",
    rows: [
      { item: "Premium", fee: "$2.99 a month on a 48-month term ($143.52 paid upfront); renews at $10.99 a month" },
      { item: "Unlimited", fee: "$3.99 a month on a 48-month term ($191.52 upfront); renews at $16.99 a month" },
      { item: "Cloud Pro", fee: "$7.99 a month on a 48-month term ($383.52 upfront); renews at $25.99 a month" },
      { item: "Payment", fee: "All plans are paid upfront for the whole term" },
      { item: "Money-back guarantee", fee: "30 days" },
    ],
    faqs: [
      { q: "How much does Hostinger cost?", a: "Hostinger Premium costs $2.99 a month on a 48-month term, paid upfront as $143.52, and renews at $10.99 a month. Unlimited is $3.99 a month ($191.52 upfront, renewing at $16.99) and cloud hosting starts at $7.99 a month ($383.52 upfront, renewing at $25.99) (hostinger.com, December 2026)." },
      { q: "Does Hostinger's price go up at renewal?", a: "Yes. The low monthly prices apply to the first term, which you pay upfront. Premium renews at $10.99 a month, Unlimited at $16.99 and Cloud Pro at $25.99. Every plan has a 30-day money-back guarantee (hostinger.com, December 2026)." },
    ],
    de: {
      rows: [
        { item: "Premium", fee: "2,99 $ pro Monat bei 48 Monaten Laufzeit (143,52 $ im Voraus); Verlängerung für 10,99 $ pro Monat" },
        { item: "Unlimited", fee: "3,99 $ pro Monat bei 48 Monaten Laufzeit (191,52 $ im Voraus); Verlängerung für 16,99 $ pro Monat" },
        { item: "Cloud Pro", fee: "7,99 $ pro Monat bei 48 Monaten Laufzeit (383,52 $ im Voraus); Verlängerung für 25,99 $ pro Monat" },
        { item: "Zahlung", fee: "Alle Tarife werden für die gesamte Laufzeit im Voraus bezahlt" },
        { item: "Geld-zurück-Garantie", fee: "30 Tage" },
      ],
      faqs: [
        { q: "Was kostet Hostinger?", a: "Hostinger Premium kostet 2,99 $ pro Monat bei 48 Monaten Laufzeit, im Voraus bezahlt (143,52 $), und verlängert sich für 10,99 $ pro Monat. Unlimited kostet 3,99 $ pro Monat (191,52 $ im Voraus, Verlängerung 16,99 $), Cloud-Hosting beginnt bei 7,99 $ pro Monat (383,52 $ im Voraus, Verlängerung 25,99 $) (hostinger.com, Dezember 2026)." },
        { q: "Wird Hostinger bei der Verlängerung teurer?", a: "Ja. Die niedrigen Monatspreise gelten für die erste Laufzeit, die Sie im Voraus bezahlen. Premium verlängert sich für 10,99 $ pro Monat, Unlimited für 16,99 $ und Cloud Pro für 25,99 $. Alle Tarife haben eine 30-tägige Geld-zurück-Garantie (hostinger.com, Dezember 2026)." },
      ],
    },
  },
  printify: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://printify.com/pricing/",
    rows: [
      { item: "Free", fee: "$0: 5 stores per account, unlimited designs, 25 AI Studio credits a month" },
      { item: "Premium", fee: "$24.99 a month billed yearly ($299 a year), or $39 monthly: up to 20% off most products, 10 stores" },
      { item: "Enterprise", fee: "Custom pricing: unlimited stores, custom API, dedicated account manager" },
      { item: "Refunds", fee: "Premium is non-refundable; cancel any time" },
    ],
    faqs: [
      { q: "How much is Printify Premium?", a: "Printify Premium costs $39 a month, or $24.99 a month on the yearly plan, billed at $299 a year. It gives up to 20% off most catalog products and 10 stores per account. Printify says it pays off from about $195 a month in product costs on monthly billing, or about $125 on yearly (printify.com, December 2026)." },
      { q: "Is Printify free?", a: "Yes. The Free plan costs $0 and includes 5 stores per account, unlimited designs and 25 AI Studio credits a month. You pay only for the products you sell (printify.com, December 2026)." },
    ],
    de: {
      rows: [
        { item: "Gratis", fee: "0 $: 5 Shops pro Konto, unbegrenzt Designs, 25 AI-Studio-Credits pro Monat" },
        { item: "Premium", fee: "24,99 $ pro Monat bei jährlicher Abrechnung (299 $ pro Jahr) oder 39 $ monatlich: bis zu 20 % Rabatt auf die meisten Produkte, 10 Shops" },
        { item: "Enterprise", fee: "Individueller Preis: unbegrenzt Shops, eigene API, persönlicher Account Manager" },
        { item: "Erstattung", fee: "Premium wird nicht erstattet; jederzeit kündbar" },
      ],
      faqs: [
        { q: "Was kostet Printify Premium?", a: "Printify Premium kostet 39 $ pro Monat oder 24,99 $ pro Monat im Jahrestarif, abgerechnet mit 299 $ pro Jahr. Es bietet bis zu 20 % Rabatt auf die meisten Katalogprodukte und 10 Shops pro Konto. Laut Printify lohnt es sich ab etwa 195 $ Produktkosten pro Monat bei monatlicher Abrechnung oder etwa 125 $ bei jährlicher (printify.com, Dezember 2026)." },
        { q: "Ist Printify kostenlos?", a: "Ja. Der Gratis-Tarif kostet 0 $ und enthält 5 Shops pro Konto, unbegrenzt Designs und 25 AI-Studio-Credits pro Monat. Sie zahlen nur für die Produkte, die Sie verkaufen (printify.com, Dezember 2026)." },
      ],
    },
  },
  xero: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://www.xero.com/us/pricing-plans/",
    rows: [
      { item: "Early", fee: "$27 a month: quotes, 20 invoices and 5 bills a month, bank reconciliation, sales tax" },
      { item: "Growing", fee: "$59 a month: no invoice or bill limits, auto bank reconciliation, 60-day cash flow forecast" },
      { item: "Established", fee: "$97 a month: adds multiple currencies, projects, expense claims and a 180-day forecast" },
      { item: "AI Automate add-on (Early only)", fee: "$5 a month" },
      { item: "Xero Payroll, powered by Gusto", fee: "$36 a month + $6 per employee or contractor" },
      { item: "Users", fee: "No per-user license fees" },
    ],
    faqs: [
      { q: "How much is Xero accounting software in the US?", a: "Xero has three US plans: Early at $27 a month, Growing at $59 and Established at $97, with no per-user license fees. Payroll through Gusto costs $36 a month plus $6 per person (xero.com, December 2026). Prices exclude tax." },
      { q: "Which Xero plan supports multiple currencies?", a: "Only Established ($97 a month in the US) includes multiple currencies, along with project tracking and expense claims (xero.com, December 2026)." },
    ],
  },
  dext: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://dext.com/en/business/pricing",
    rows: [
      { item: "Business plan (5 users, 250 documents a month)", fee: "$302.50 a year billed annually ($25.21 a month), excl. VAT; annual billing is up to 20% cheaper than monthly" },
      { item: "Each user above 5", fee: "Adds 50 documents a month to your allowance" },
      { item: "Bank Statement Extraction", fee: "From $13 a month, or $0.32 per document pay-as-you-go" },
      { item: "Line Item Extraction", fee: "From $20.50 a month, or $0.50 per document pay-as-you-go" },
      { item: "Supplier Statement Extraction", fee: "From $20.50 a month, or $0.50 per document pay-as-you-go" },
      { item: "Commerce Lite", fee: "From $7.50 a month" },
      { item: "Accounting practices (partner plans)", fee: "Priced per client, 10 clients minimum; quote on Dext's partner pricing page" },
    ],
    faqs: [
      { q: "How much does Dext cost?", a: "Dext Business costs $302.50 a year billed annually ($25.21 a month) for 5 users and 250 documents a month, excluding VAT. Annual billing is up to 20% cheaper than monthly, and each extra user adds 50 documents a month (dext.com, December 2026)." },
      { q: "How much does Dext cost for accountants?", a: "Accounting practices pay per client, with a 10-client minimum, and the rate falls as the client list grows. Dext gives a quote on its partner pricing page (December 2026)." },
    ],
  },
  manychat: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://manychat.com/pricing",
    rows: [
      { item: "Free", fee: "$0: 25 active contacts a month, 2 channels, 1 user" },
      { item: "Essential", fee: "$17 a month, or $14 a month billed annually: 250 active contacts" },
      { item: "Pro", fee: "$39 a month, or $29 a month billed annually: 2,500 active contacts, 3 channels, Manychat AI" },
      { item: "Business", fee: "$99 a month, or $69 a month billed annually: 7,500 active contacts, all channels" },
      { item: "Advanced", fee: "$199 a month, or $139 a month billed annually: 25,000 active contacts" },
      { item: "Extra active contacts (monthly billing)", fee: "$0.10 each on Essential, $0.05 on Pro, $0.025 on Business, $0.004 on Advanced" },
    ],
    faqs: [
      { q: "How much does Manychat cost?", a: "Manychat is free for 25 active contacts a month. Paid plans are Essential ($17 a month, or $14 billed annually), Pro ($39, or $29), Business ($99, or $69) and Advanced ($199, or $139). Prices exclude tax and depend on your billing country (manychat.com, December 2026)." },
      { q: "What is an active contact in Manychat?", a: "A person you interact with through Manychat in a monthly billing period. Each plan includes a monthly limit; above it, you pay a small fee per extra contact, for example $0.10 each on Essential with monthly billing." },
    ],
  },
  pipedrive: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://www.pipedrive.com/en/pricing",
    rows: [
      { item: "Lite", fee: "$14 per seat a month billed annually ($168 a year): pipeline, calendar and lead management" },
      { item: "Growth", fee: "$39 per seat a month billed annually: full email sync, automations and sequences" },
      { item: "Premium", fee: "$59 per seat a month billed annually: LeadBooster, lead routing, contracts and e-signatures" },
      { item: "Ultimate", fee: "$79 per seat a month billed annually: data enrichment, sandbox, extended phone support" },
      { item: "Free trial", fee: "14 days, no credit card required" },
    ],
    faqs: [
      { q: "What Pipedrive packages are there?", a: "Four plans, priced per seat a month billed annually: Lite $14, Growth $39, Premium $59 and Ultimate $79. Monthly billing costs more; annual billing saves up to 42%. Every plan has a 14-day free trial (pipedrive.com, December 2026)." },
    ],
  },
  mercury: {
    kind: "fees",
    region: "US",
    checkedAt: "2026-12-19",
    source: "https://mercury.com/pricing",
    rows: [
      { item: "Mercury (standard account)", fee: "$0 a month: no minimum balance or overdraft fees" },
      { item: "Mercury Plus", fee: "$29.90 a month (annual pricing): recurring invoices, priority support" },
      { item: "Mercury Pro", fee: "$299 a month (annual pricing): relationship manager" },
      { item: "ACH, domestic wires, real-time payments and checks in USD", fee: "$0" },
      { item: "USD international wires", fee: "$0" },
      { item: "Non-USD international wires", fee: "1% currency exchange fee" },
      { item: "Non-USD card transactions", fee: "3% currency exchange fee" },
      { item: "Mercury Books add-on", fee: "$35 a month" },
      { item: "Mercury Payroll add-on", fee: "$100 a month + $50 per person paid a month" },
    ],
    faqs: [
      { q: "What are Mercury's bank fees?", a: "Mercury's standard account has no monthly fee. ACH, domestic wires and USD international wires are free; sending money in another currency costs a 1% exchange fee, and non-USD card payments cost 3% (mercury.com, December 2026)." },
    ],
  },
  similarweb: {
    kind: "plans",
    region: "US",
    // Prices load in the page's Entrepreneurs tab; the entry plan was read there on 2026-12-16 (see the tool profile).
    checkedAt: "2026-12-16",
    source: "https://www.similarweb.com/corp/pricing/",
    rows: [
      { item: "Free data on similarweb.com", fee: "$0: a high-level traffic overview of any site, without deeper drill-downs" },
      { item: "Competitive Intelligence (self-service)", fee: "$125 a month billed annually, or $199 billed monthly: 1 user" },
      { item: "Higher self-service plans", fee: "Add SEO, AI search (AEO) and ads intelligence; prices shown at checkout" },
      { item: "Businesses & Enterprises", fee: "Custom package by quote, with options such as up to 37 months of data, API and SSO" },
      { item: "Free trial", fee: "Available on self-service plans" },
    ],
    faqs: [
      { q: "How much does Similarweb cost?", a: "Similarweb's self-service Competitive Intelligence plan costs $125 a month billed annually, or $199 billed monthly, for 1 user. Business and enterprise packages are priced by quote (similarweb.com, December 2026)." },
      { q: "Is Similarweb free?", a: "Partly. Similarweb.com shows a free high-level traffic overview of any site, and self-service plans come with a free trial. The full platform, with deeper data by country, device and time period, needs a paid plan." },
    ],
    de: {
      rows: [
        { item: "Kostenlose Daten auf similarweb.com", fee: "0 $: grober Traffic-Überblick jeder Website, ohne tiefere Auswertungen" },
        { item: "Competitive Intelligence (Self-Service)", fee: "125 $ pro Monat bei jährlicher Abrechnung oder 199 $ bei monatlicher Abrechnung: 1 Nutzer" },
        { item: "Höhere Self-Service-Tarife", fee: "Ergänzen SEO, KI-Suche (AEO) und Werbedaten; Preise im Checkout" },
        { item: "Business & Enterprise", fee: "Individuelles Paket auf Anfrage, mit Optionen wie bis zu 37 Monaten Daten, API und SSO" },
        { item: "Kostenloser Test", fee: "Für Self-Service-Tarife verfügbar" },
      ],
      faqs: [
        { q: "Was kostet Similarweb?", a: "Der Self-Service-Tarif Competitive Intelligence kostet 125 $ pro Monat bei jährlicher Abrechnung oder 199 $ bei monatlicher Abrechnung, für 1 Nutzer. Business- und Enterprise-Pakete gibt es auf Anfrage (similarweb.com, Dezember 2026)." },
        { q: "Ist Similarweb kostenlos?", a: "Teilweise. Similarweb.com zeigt kostenlos einen groben Traffic-Überblick jeder Website, und Self-Service-Tarife lassen sich kostenlos testen. Die volle Plattform mit Daten nach Land, Gerät und Zeitraum braucht einen bezahlten Tarif." },
      ],
    },
  },
  granola: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://www.granola.ai/pricing",
    rows: [
      { item: "Basic", fee: "$0: AI meeting notes, AI chat, shared folders and Slack; 30 days of meeting history" },
      { item: "Business", fee: "$14 per user a month (billed monthly): unlimited history, CRM and Notion integrations, API" },
      { item: "Enterprise", fee: "From $35 per user a month: SSO, admin controls, HIPAA-compliant workspaces" },
      { item: "Startups and students", fee: "12 months of Business free" },
      { item: "Nonprofits", fee: "50% off Business" },
      { item: "Mobile apps", fee: "Free on iPhone, Apple Watch and Android" },
    ],
    faqs: [
      { q: "Is Granola free?", a: "Yes. Granola's Basic plan is free and includes AI meeting notes, AI chat across meetings and shared folders, with 30 days of meeting history. The mobile apps are free too (granola.ai, December 2026)." },
      { q: "How much does Granola cost?", a: "Business costs $14 per user a month, billed monthly, and adds unlimited history, integrations and API access. Enterprise starts from $35 per user a month. Accepted startups and students get 12 months of Business free." },
      { q: "Does Granola join my calls as a bot?", a: "No. Granola records your device's audio, so no bot joins the meeting, and it works with any meeting app on desktop, iOS and Android. Audio is deleted after transcription, and an optional message can tell other participants you're using Granola (granola.ai, December 2026)." },
      { q: "Can I pay for Granola annually?", a: "Business is billed monthly only. Annual billing is available on Enterprise contracts through Granola's sales team. Granola bills per workspace, and every active member is a paid seat (granola.ai, December 2026)." },
    ],
  },
  lovable: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-21",
    source: "https://lovable.dev/pricing",
    rows: [
      { item: "Free", fee: "$0: 5 build credits a day (up to 30 a month), unlimited collaborators, no card needed" },
      { item: "Pro", fee: "$25 a month: 100 monthly credits, custom domains, credit rollovers, unlimited users" },
      { item: "Business", fee: "$50 a month: 100 Business credits, team workspace, role-based access, security center" },
      { item: "Enterprise", fee: "Platform fee with volume-based pricing" },
      { item: "Yearly billing", fee: "2 months free" },
    ],
    faqs: [
      { q: "How much does Lovable cost?", a: "Lovable is free to start with 5 build credits a day. Pro costs $25 a month for 100 monthly credits and Business $50 a month; yearly billing gives 2 months free. Plans are priced by credits, not seats (lovable.dev, December 2026)." },
      { q: "Does Lovable charge per user?", a: "No. Every plan allows unlimited members in a workspace, who share the workspace's credits. Owners can set monthly credit limits per member." },
    ],
  },
  quickbooks: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-21",
    source: "https://quickbooks.intuit.com/pricing/",
    rows: [
      { item: "Free", fee: "$0: 1 user, 2 invoices a month, 1 bank connection, no accountant access" },
      { item: "Simple Start", fee: "$38 a month: 1 user, access for 2 accountants" },
      { item: "Essentials", fee: "$85 a month: 3 users" },
      { item: "Plus", fee: "$140 a month: 5 users, budgets, project profitability, inventory" },
      { item: "Advanced", fee: "$340 a month: 25 users, access for 3 accountants" },
      { item: "Bill pay over monthly allotments", fee: "$0.50 per standard ACH transaction" },
    ],
    faqs: [
      { q: "How much does QuickBooks cost?", a: "QuickBooks Online in the US has a free plan for 1 user, then Simple Start at $38 a month, Essentials at $85, Plus at $140 and Advanced at $340. Intuit often runs introductory discounts for the first months (quickbooks.intuit.com, December 2026)." },
      { q: "Is QuickBooks free?", a: "There is a limited free plan in the US: 1 user, 2 invoices a month and 1 connected bank account, without accountant access, mobile app or third-party integrations." },
    ],
  },
  "revolut-business": {
    kind: "plans",
    region: "UK",
    checkedAt: "2026-12-22",
    source: "https://www.revolut.com/en-GB/business/business-account-plans/",
    rows: [
      { item: "Basic", fee: "From £10 a month: 10 no-fee local transfers, £1,000 exchanged at the interbank rate (market hours), unlimited team members" },
      { item: "Grow", fee: "From £30 a month: 5 no-fee international and 100 local transfers, £15,000 at the interbank rate, bulk transfers, bills and custom approvals" },
      { item: "Scale", fee: "From £90 a month: 25 no-fee international and 1,000 local transfers, £60,000 at the interbank rate" },
      { item: "Enterprise", fee: "Custom" },
      { item: "Card payments (Revolut Pay, terminal, checkout)", fee: "In person from 0.8% + £0.02; online from 1% + £0.20; not included in the plan price" },
      { item: "Billing", fee: "Monthly subscription; switch plans anytime" },
    ],
    faqs: [
      { q: "How much does Revolut Business cost?", a: "In the UK, Basic is from £10 a month, Grow from £30 and Scale from £90; Enterprise is custom. Plans differ in free transfers and how much you can exchange at the interbank rate. Card payment fees are extra (revolut.com, December 2026)." },
      { q: "What are Revolut Business card payment fees?", a: "Accepting card payments costs from 0.8% + £0.02 in person and from 1% + £0.20 online on the Basic, Grow and Scale plans. These fees are not included in the monthly plan price." },
    ],
    de: {
      region: "Deutschland",
      source: "https://www.revolut.com/de-DE/business/business-account-plans/",
      checkedAt: "2026-12-24",
      rows: [
        { item: "Basic", fee: "10 € pro Monat: 10 gebührenfreie Inlandsüberweisungen, Umtausch von 1.000 € zum Interbankenkurs, unbegrenzt Teammitglieder" },
        { item: "Grow", fee: "35 € pro Monat: 5 gebührenfreie Auslands- und 100 Inlandsüberweisungen, 15.000 € zum Interbankenkurs, Rechnungen und eigene Freigaben" },
        { item: "Scale", fee: "125 € pro Monat: 25 gebührenfreie Auslands- und 1.000 Inlandsüberweisungen, 60.000 € zum Interbankenkurs" },
        { item: "Enterprise", fee: "Individuell" },
        { item: "Über dem Freibetrag", fee: "Umtausch 0,6 % (außerhalb der Marktzeiten 1 %); Auslandsüberweisung 5 €; Inlandsüberweisung 0,20 €" },
        { item: "Firmenkarten", fee: "Bis zu 50 virtuelle und 3 physische Karten pro Teammitglied; Metal-Karte 57,99 €; Bargeldabhebung 2 %" },
        { item: "Kartenzahlungen annehmen", fee: "Vor Ort ab 0,8 % + 0,02 €, online ab 1 % + 0,20 €; nicht im Abopreis enthalten" },
        { item: "Ausgaben-Tool (Spesen)", fee: "8 € pro Person und Monat" },
        { item: "Abrechnung", fee: "Monatsabo, jederzeit wechselbar; keine zusätzliche Kontoführungsgebühr" },
      ],
      faqs: [
        { q: "Was kostet ein Revolut-Business-Geschäftskonto in Deutschland?", a: "In Deutschland kostet Basic 10 € pro Monat, Grow 35 € und Scale 125 €; Enterprise ist individuell. Die Tarife unterscheiden sich bei den gebührenfreien Überweisungen und dem Betrag, den Sie zum Interbankenkurs umtauschen können. Eine zusätzliche Kontoführungsgebühr gibt es nicht (revolut.com/de-DE, Dezember 2026)." },
        { q: "Welche Gebühren fallen bei Revolut Business zusätzlich an?", a: "Über dem monatlichen Freibetrag kostet der Umtausch 0,6 % (außerhalb der Marktzeiten 1 %), eine Auslandsüberweisung 5 € und eine Inlandsüberweisung 0,20 €. Kartenzahlungen anzunehmen kostet vor Ort ab 0,8 % + 0,02 € und online ab 1 % + 0,20 €; Bargeldabhebungen 2 % (Dezember 2026)." },
        { q: "Bei welcher Bank liegt das Revolut-Business-Konto?", a: "Bei der Revolut Bank UAB, einer Bank mit Sitz in Litauen, die von der Europäischen Zentralbank lizenziert ist und von der Bank of Lithuania beaufsichtigt wird. Den Kundenservice gibt es rund um die Uhr auf Deutsch (revolut.com/de-DE, Dezember 2026)." },
      ],
    },
  },
  "papaya-global": {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://www.papayaglobal.com/pricing/",
    rows: [
      { item: "Employer of Record (EOR)", fee: "From $499 per employee a month: hire in 180+ countries, payroll, benefits and local compliance" },
      { item: "Contractor of Record (COR)", fee: "From $199 per contractor a month: compliant contractor hiring in 160+ countries, no deposit" },
      { item: "Contractor management", fee: "$0 per contractor, no monthly fee: invoices, onboarding and payouts" },
      { item: "Payroll Plus", fee: "From $29 per employee a month: fully managed global payroll" },
      { item: "OnePay (payments)", fee: "$0 platform fees; you pay the FX" },
      { item: "Workforce OS and Contingent OS", fee: "By quote" },
    ],
    faqs: [
      { q: "How much does Papaya Global cost?", a: "Employer of Record starts at $499 per employee a month and Payroll Plus at $29 per employee a month. Contractor management costs $0 per contractor with no monthly fee, and Contractor of Record starts at $199 per contractor a month (papayaglobal.com, December 2026)." },
      { q: "Is Papaya Global free for contractors?", a: "Its contractor management product has no monthly fee per contractor. If you need Papaya to take on the compliance risk as Contractor of Record, that starts at $199 per contractor a month." },
    ],
  },
  oyster: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://www.oysterhr.com/pricing",
    rows: [
      { item: "Employer of Record", fee: "USD 599 per employee a month on annual contracts: employment in 120+ countries, payroll in 120+ currencies" },
      { item: "Global Contractors", fee: "Free for 30 days, then USD 29 per contractor a month: contracts in 180+ countries" },
      { item: "People Partner Services", fee: "USD 300 per hour of HR advisory" },
      { item: "Setup, onboarding and terminations", fee: "Included; a refundable deposit is required for EOR team members" },
      { item: "Account", fee: "Free to create; fees start once you engage someone" },
    ],
    faqs: [
      { q: "How much does Oyster cost?", a: "Employer of Record costs USD 599 per employee a month on annual contracts. Global Contractors is free for 30 days, then USD 29 per contractor a month. HR advisory is USD 300 an hour (oysterhr.com, December 2026)." },
      { q: "Does Oyster charge setup or onboarding fees?", a: "No. Setup, onboarding, HR expert calls and terminations are included in the subscription. Oyster does ask for a refundable deposit for EOR team members." },
    ],
  },
  monday: {
    kind: "plans",
    region: "US",
    checkedAt: "2026-12-22",
    source: "https://mondaycrm.ai/pricing",
    rows: [
      { item: "monday CRM Basic", fee: "$12 per seat a month billed annually ($18 monthly): 1,000 active contacts and deals, 20 quotes and invoices a month" },
      { item: "Standard", fee: "$25 per seat a month billed monthly: 10,000 contacts and deals, 250 automations a month, AI agents" },
      { item: "Pro", fee: "$41 per seat a month billed monthly: 100,000 contacts and deals, mass emails and email sequences" },
      { item: "Ultimate", fee: "Custom price" },
      { item: "Minimum seats", fee: "3 seats" },
      { item: "Yearly billing", fee: "Saves up to 33% against monthly billing" },
    ],
    faqs: [
      { q: "How much does monday CRM cost?", a: "Basic is $12 per seat a month billed annually ($18 monthly), with a minimum of 3 seats. Standard is $25 and Pro $41 per seat a month on monthly billing; yearly billing saves up to 33%. Ultimate is custom (mondaycrm.ai, December 2026)." },
      { q: "Does monday CRM have a free trial?", a: "Yes, a 14-day free trial. monday.com's free plan is for Work Management, not for monday CRM." },
    ],
  },
};

// German versions kept in data/de/fee-tables.ts (inline `de` wins).
for (const [slug, de] of Object.entries(feeTablesDe)) if (feeTables[slug] && !feeTables[slug].de) feeTables[slug].de = de;

export const feeTableFor = (slug: string): FeeTable | undefined => feeTables[slug];
