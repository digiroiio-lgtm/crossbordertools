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
  | "ai";

export type BusinessType =
  | "ecommerce"
  | "saas"
  | "manufacturing"
  | "import-export"
  | "agency"
  | "consulting"
  | "freelancing"
  | "wholesale"
  | "dropshipping"
  | "digital-products";

export type Region = "TR" | "UK" | "US" | "EU" | "DE" | "AE" | "GLOBAL";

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
  network: "PartnerStack" | "Impact" | "Direct" | "Own" | "Other";
  /** Internal only — never rendered to visitors. */
  commission?: { type: "CPA" | "CPL" | "RevShare" | "Custom"; offer: string };
  status: "approved" | "pending" | "not-applied";
  /** Target markets the tool serves well. */
  regions: Region[];
  businessTypes: BusinessType[] | "all";
  featured?: boolean;
  lastVerified?: string;
}
