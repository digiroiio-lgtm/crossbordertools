import type { BusinessType, NeedId, Region } from "./types";

export const origins: { id: Region; label: string; flag: string }[] = [
  { id: "TR", label: "Türkiye", flag: "🇹🇷" },
  { id: "UK", label: "United Kingdom", flag: "🇬🇧" },
  { id: "US", label: "United States", flag: "🇺🇸" },
  { id: "DE", label: "Germany", flag: "🇩🇪" },
  { id: "AE", label: "UAE", flag: "🇦🇪" },
  { id: "ES", label: "Spain", flag: "🇪🇸" },
  { id: "FR", label: "France", flag: "🇫🇷" },
  { id: "NL", label: "Netherlands", flag: "🇳🇱" },
  { id: "PL", label: "Poland", flag: "🇵🇱" },
  { id: "BR", label: "Brazil", flag: "🇧🇷" },
  { id: "IN", label: "India", flag: "🇮🇳" },
  { id: "SG", label: "Singapore", flag: "🇸🇬" },
  { id: "PK", label: "Pakistan", flag: "🇵🇰" },
  { id: "NG", label: "Nigeria", flag: "🇳🇬" },
  { id: "MX", label: "Mexico", flag: "🇲🇽" },
];

export const targets: { id: Region; label: string; flag: string }[] = [
  { id: "US", label: "USA", flag: "🇺🇸" },
  { id: "UK", label: "UK", flag: "🇬🇧" },
  { id: "EU", label: "Europe", flag: "🇪🇺" },
  { id: "AE", label: "UAE", flag: "🇦🇪" },
  { id: "GLOBAL", label: "Global", flag: "🌍" },
];

export const businessTypes: { id: BusinessType; label: string }[] = [
  { id: "ecommerce", label: "E-commerce" },
  { id: "saas", label: "SaaS" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "import-export", label: "Import & Export" },
  { id: "agency", label: "Agency" },
  { id: "consulting", label: "Consulting" },
  { id: "freelancing", label: "Freelancing" },
  { id: "wholesale", label: "Wholesale" },
  { id: "dropshipping", label: "Dropshipping" },
  { id: "digital-products", label: "Digital Products" },
];

export const needs: { id: NeedId; label: string }[] = [
  { id: "formation", label: "Company formation" },
  { id: "banking", label: "Business banking" },
  { id: "payments", label: "International payments" },
  { id: "hiring", label: "Global hiring" },
  { id: "logistics", label: "Warehouse & fulfilment" },
  { id: "leads", label: "Customer acquisition" },
  { id: "crm", label: "CRM & sales pipeline" },
  { id: "marketing", label: "Marketing automation" },
  { id: "accounting", label: "Accounting" },
  { id: "ai", label: "AI tools" },
];
