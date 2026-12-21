/**
 * Calculator definitions. All defaults are editable rough estimates, not quotes;
 * every page tells the user to confirm with providers.
 */
export interface Field { key: string; label: string; default: number; step?: number; suffix?: string }
export interface Line { label: string; value: number }
export interface CalculatorDef {
  slug: string;
  title: string;
  /** Search-facing title/description (Semrush-informed); falls back to title/intro. */
  seoTitle?: string;
  seoDescription?: string;
  intro: string;
  currency: "$" | "£";
  fields: Field[];
  compute: (v: Record<string, number>) => { lines: Line[]; total: Line };
  partners: string[]; // tool slugs
  note: string;
  /** Category page that links here (and guides in that category). */
  category: string;
  faqs: { q: string; a: string }[];
}

export const calculators: CalculatorDef[] = [
  {
    slug: "eor-cost",
    title: "Employer of Record (EOR) Cost Calculator",
    seoTitle: "Employer of Record Cost Calculator (EOR) — Free",
    seoDescription: "Estimate the yearly cost of hiring an employee abroad through an Employer of Record: salary, employer costs and EOR fees. Free, no sign-up.",
    intro: "Estimate the yearly cost of hiring one employee abroad through an Employer of Record (EOR).",
    currency: "$",
    fields: [
      { key: "salary", label: "Gross annual salary", default: 50000, step: 1000 },
      { key: "oncost", label: "Employer taxes & benefits", default: 20, suffix: "% of salary" },
      { key: "fee", label: "EOR platform fee", default: 599, step: 10, suffix: "per month" },
    ],
    compute: (v) => {
      const on = v.salary * (v.oncost / 100);
      const fee = v.fee * 12;
      return { lines: [{ label: "Salary", value: v.salary }, { label: "Employer taxes & benefits", value: on }, { label: "EOR fees (12 months)", value: fee }], total: { label: "Estimated annual cost", value: v.salary + on + fee } };
    },
    partners: ["deel", "oyster", "papaya-global", "remotepeople"],
    note: "Employer on-costs vary widely by country (roughly 10–45%). EOR fees vary by provider and plan.",
    category: "global-hiring",
    faqs: [
      { q: "What makes up the cost of an Employer of Record?", a: "Three parts: the employee's gross salary, the employer taxes and benefits their country requires (roughly 10–45% of salary, depending on the country) and the EOR provider's monthly fee per employee. This calculator adds them up for one year." },
      { q: "When do I need an EOR instead of paying a contractor?", a: "When someone works only for you, on your schedule, their country may treat them as an employee. An Employer of Record employs them legally on your behalf and runs local payroll, taxes and benefits, so you don't need your own company there." },
      { q: "Is this calculator a quote?", a: "No. The defaults are rough, editable estimates. Change them to match the country and salary, then ask the providers below for a quote." },
    ],
  },
  {
    slug: "uk-ltd-cost",
    title: "UK Limited Company Setup Cost Calculator",
    seoTitle: "UK Limited Company Setup Cost Calculator",
    seoDescription: "How much does it cost to set up and run a UK limited company from abroad? Estimate first-year incorporation, registered address, filing and accounting costs.",
    intro: "Estimate the first-year cost of setting up and running a UK limited company from abroad.",
    currency: "£",
    fields: [
      { key: "incorp", label: "Companies House incorporation fee", default: 50 },
      { key: "office", label: "Registered office address service", default: 100, suffix: "per year" },
      { key: "confirm", label: "Confirmation statement fee", default: 34, suffix: "per year" },
      { key: "accountant", label: "Accountant / bookkeeping", default: 100, suffix: "per month" },
      { key: "software", label: "Accounting software", default: 20, suffix: "per month" },
    ],
    compute: (v) => {
      const lines = [
        { label: "Incorporation", value: v.incorp },
        { label: "Registered office", value: v.office },
        { label: "Confirmation statement", value: v.confirm },
        { label: "Accountant (12 months)", value: v.accountant * 12 },
        { label: "Software (12 months)", value: v.software * 12 },
      ];
      return { lines, total: { label: "Estimated first-year cost", value: lines.reduce((a, l) => a + l.value, 0) } };
    },
    partners: ["xero", "airwallex", "wise-business", "dext"],
    note: "Government fees change; check gov.uk/Companies House for current fees. Excludes VAT registration and banking fees.",
    category: "company-formation",
    faqs: [
      { q: "What are the main first-year costs of a UK limited company?", a: "The Companies House incorporation fee, a registered office address (needed if you don't live in the UK), the yearly confirmation statement, and accounting and bookkeeping. This calculator adds them up; check gov.uk for current government fees." },
      { q: "Can I set up a UK limited company if I live abroad?", a: "Yes. Formation agents offer packages for non-residents that include a UK registered office address. Compare them on our company formation page." },
      { q: "Is this calculator a quote?", a: "No. The defaults are rough, editable estimates. VAT registration and banking fees are not included." },
    ],
  },
  {
    slug: "3pl-cost",
    title: "3PL Cost Calculator: Estimate Fulfilment Fees",
    seoTitle: "3PL Cost Calculator: Estimate Fulfillment Fees",
    seoDescription: "Estimate your monthly 3PL bill — storage, pick-and-pack and shipping — before you request quotes from fulfilment warehouses.",
    intro: "Estimate your monthly warehouse and fulfilment bill before choosing a 3PL.",
    currency: "£",
    fields: [
      { key: "orders", label: "Orders per month", default: 500, step: 10 },
      { key: "pallets", label: "Pallets stored", default: 5 },
      { key: "storage", label: "Storage rate", default: 4, step: 0.5, suffix: "per pallet / week" },
      { key: "pick", label: "Pick & pack fee", default: 1.5, step: 0.1, suffix: "per order" },
      { key: "packaging", label: "Packaging", default: 0.4, step: 0.05, suffix: "per order" },
      { key: "postage", label: "Average postage", default: 3.5, step: 0.1, suffix: "per order" },
    ],
    compute: (v) => {
      const lines = [
        { label: "Storage (4.33 weeks)", value: v.pallets * v.storage * 4.33 },
        { label: "Pick & pack", value: v.orders * v.pick },
        { label: "Packaging", value: v.orders * v.packaging },
        { label: "Postage", value: v.orders * v.postage },
      ];
      const total = lines.reduce((a, l) => a + l.value, 0);
      return { lines: [...lines, { label: "Cost per order", value: v.orders ? total / v.orders : 0 }], total: { label: "Estimated monthly cost", value: total } };
    },
    partners: ["londradepo", "shipbob", "sendcloud"],
    note: "Rates are illustrative. Ask providers for a quote based on your SKUs, sizes and destinations.",
    category: "logistics-fulfilment",
    faqs: [
      { q: "How do 3PL warehouses usually charge?", a: "Most bills have four parts: storage (per pallet or bin), a pick-and-pack fee per order, packaging, and postage. This calculator estimates each one and your cost per order." },
      { q: "What is a 3PL?", a: "A third-party logistics provider stores your stock in its warehouse, packs your orders and ships them to customers, so you don't run your own warehouse." },
      { q: "Is this calculator a quote?", a: "No. The rates are illustrative. Ask providers for a quote based on your products, sizes and destinations." },
    ],
  },
];

export const getCalculator = (slug: string) => calculators.find((c) => c.slug === slug);

/** Calculators to link from a category or guide. */
export const calculatorsFor = (categorySlugs: string[]) => calculators.filter((c) => categorySlugs.includes(c.category));
