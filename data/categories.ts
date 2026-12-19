import type { Category } from "./types";

export const categories: Category[] = [
  { slug: "company-formation", name: "Company Formation", priority: "P0", need: "formation", description: "Register a US LLC, UK LTD or other entity online — from anywhere." },
  { slug: "business-banking", name: "Business Banking", priority: "P0", need: "banking", description: "Multi-currency business accounts you can open remotely." },
  { slug: "international-payments", name: "International Payments", priority: "P0", need: "payments", description: "Collect and send money across borders with lower FX fees." },
  { slug: "global-hiring", name: "Global Hiring & EOR", priority: "P0", need: "hiring", description: "Hire and pay employees and contractors abroad without a local entity." },
  { slug: "accounting-tax", name: "Accounting & Tax", priority: "P0", need: "accounting", description: "Bookkeeping, invoicing, receipts and sales-tax automation." },
  { slug: "logistics-fulfilment", name: "Logistics & Fulfilment", priority: "P0", need: "logistics", description: "Warehousing, 3PL, shipping labels and cross-border delivery." },
  { slug: "trade-intelligence", name: "Export & Trade Intelligence", priority: "P0", need: "leads", description: "Find buyers, importers and B2B leads with trade and contact data." },
  { slug: "crm-sales", name: "CRM & Sales", priority: "P0", need: "crm", description: "Track deals and close more B2B sales." },
  { slug: "ecommerce", name: "E-commerce", priority: "P1", description: "Storefronts, print-on-demand, dropshipping and helpdesk for online sellers." },
  { slug: "marketplace-seller-tools", name: "Amazon & Marketplace Seller Tools", priority: "P1", need: "ecommerce", description: "Research, listings, ads and profit analytics for Amazon and marketplace sellers." },
  { slug: "marketing-automation", name: "Marketing Automation", priority: "P1", need: "marketing", description: "Email, SMS, WhatsApp and chat automation." },
  { slug: "seo-social", name: "SEO & Social Media", priority: "P1", description: "Rank on Google and AI search, and schedule social posts." },
  { slug: "ai-tools", name: "AI Business Tools", priority: "P1", need: "ai", description: "AI for voice, presentations, ad creatives and content." },
  { slug: "creator-digital-products", name: "Creator & Digital Products", priority: "P1", description: "Branded apps, courses, webinars and content tools for creators and people selling digital products." },
  { slug: "website-no-code", name: "Website & No-Code", priority: "P1", description: "Build sites and internal apps without developers." },
  { slug: "domains-hosting", name: "Domains & Hosting", priority: "P1", need: "website", description: "Domain names, web hosting and managed WordPress and cloud hosting." },
  { slug: "customer-support", name: "Customer Support", priority: "P1", description: "Live chat, helpdesk and support inboxes." },
  { slug: "business-phone", name: "Business Phone & Virtual Numbers", priority: "P1", description: "Cloud phone systems and local virtual numbers for teams at home and abroad." },
  { slug: "productivity", name: "Productivity", priority: "P1", description: "Project management, whiteboards and automation." },
  { slug: "security-compliance", name: "Cybersecurity & Compliance", priority: "P2", description: "Password management, SOC 2 and compliance automation." },
  { slug: "business-travel", name: "Business Travel", priority: "P2", description: "Corporate travel, rides and global connectivity." },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const categoryForNeed = (need: string) => categories.find((c) => c.need === need);
