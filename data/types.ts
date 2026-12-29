export type Priority = "P0" | "P1" | "P2";

export type NeedId =
  | "formation"
  | "banking"
  | "payments"
  | "hiring"
  | "accounting"
  | "logistics"
  | "leads"
  | "crm"
  | "marketing"
  | "ai"
  | "support"
  | "ecommerce"
  | "website"
  | "productivity";

export type BusinessType =
  | "ecommerce"
  | "affiliate"
  | "saas"
  | "manufacturing"
  | "import-export"
  | "agency"
  | "consulting"
  | "freelancing"
  | "wholesale"
  | "dropshipping"
  | "digital-products";

export type Region = "TR" | "UK" | "US" | "EU" | "DE" | "AE" | "GLOBAL"
  | "ES" | "FR" | "NL" | "PL" | "BR" | "IN" | "SG" | "PK" | "NG" | "MX";

export interface Category {
  slug: string;
  name: string;
  description: string;
  priority: Priority;
  need?: NeedId;
}

export interface Tool {
  slug: string;
  name: string;
  category: string; // Category.slug
  tagline: string;
  description: string;
  bestFor: string[];
  pricingNote: string;
  officialUrl: string;
  /** Approved personal affiliate link. Empty until the program approves us. */
  affiliateUrl: string;
  network: "PartnerStack" | "Impact" | "Reditus" | "Dub" | "Direct" | "Own" | "Other";
  /** Internal only — never rendered to visitors. */
  commission?: { type: "CPA" | "CPL" | "RevShare" | "Custom"; offer: string };
  status: "approved" | "pending" | "not-applied";
  /** Target markets the tool serves well. */
  regions: Region[];
  businessTypes: BusinessType[] | "all";
  featured?: boolean;
  lastVerified?: string;
  /** Discount code the partner gave us for readers; shown only while the affiliate link is live. */
  coupon?: { code: string; percentOff: number };
}

export type UseCase =
  | "us-llc" | "uk-ltd" | "registered-agent" | "compliance"
  | "business-account" | "multi-currency" | "corporate-cards"
  | "receive-payments" | "payouts" | "marketplace-payouts"
  | "eor" | "payroll" | "contractors" | "freelancers"
  | "bookkeeping" | "invoicing" | "receipts" | "ecommerce-sync" | "vat-tax" | "consolidation"
  | "warehousing" | "fulfilment" | "b2b-pallets" | "shipping-labels" | "returns"
  | "find-buyers" | "trade-data" | "contact-data" | "email-outreach" | "market-research" | "competitor-intel" | "visitor-id"
  | "sales-crm" | "pipeline-automation" | "calling"
  | "email-marketing" | "sms" | "whatsapp" | "social-dm" | "chatbot" | "seo" | "social-media"
  | "ai-voice" | "ai-dubbing" | "ai-presentations" | "ai-ads" | "ai-general" | "ai-agents" | "meeting-notes"
  | "live-chat" | "helpdesk"
  | "print-on-demand" | "dropshipping-suppliers" | "multichannel-inventory" | "price-monitoring"
  | "website" | "landing-pages" | "localization" | "project-management" | "scheduling" | "e-signature" | "password-manager" | "travel"
  | "recruiting" | "abm" | "product-demos" | "ab-testing" | "time-tracking" | "email-deliverability" | "lead-quizzes" | "web-analytics" | "email-signatures" | "text-snippets" | "reviews" | "webinars" | "uptime-monitoring" | "vulnerability-scanning" | "referral-programs" | "hosting" | "marketplace-selling" | "virtual-numbers" | "virtual-address"
  | "aso" | "app-intelligence" | "app-analytics" | "mobile-attribution" | "app-subscriptions" | "push-notifications" | "app-screenshots";

export type CompanySize = "solo" | "small" | "mid" | "large";
export type VerifyLevel = "verified" | "partial" | "pending" | "outdated";

/** Matching data per tool. Ratings are editorial (1–5) until verified. */
export interface ToolProfile {
  useCases: UseCase[];
  /** Support languages other than English, as ISO codes, from the official site (e.g. ["tr"]). */
  languages?: string[];
  companySizes: CompanySize[];
  pricing: { model: "free-plan" | "subscription" | "quote" | "usage" | "no-monthly-fee"; fromMonthlyUsd?: number; /** Human summary, shown only when pricing is verified. */ note?: string };
  ease: number;
  scalability: number;
  support: number;
  integrations: string[];
  benefits: string[];
  limitations: string[];
  ctaLabel: string;
  complements: string[];
  /** Where a company must NOT be registered to sign up (verified on the official site). */
  notForCompaniesIn?: Region[];
  verification: { features: VerifyLevel; countries: VerifyLevel; pricing: VerifyLevel; integrations: VerifyLevel; checkedAt?: string; /** Official pages the facts were checked against. */ sources?: string[] };
}
