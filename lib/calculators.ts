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
  },
];

export const getCalculator = (slug: string) => calculators.find((c) => c.slug === slug);
