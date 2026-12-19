import {
  Building2, Landmark, Globe2, Users, Calculator, Truck, LineChart, Handshake, ShoppingCart, Mail, Search,
  Sparkles, LayoutTemplate, Headphones, ListChecks, ShieldCheck, Plane, Boxes, Mic, Server, Store, Phone, Database, MailCheck, UserPlus, ScanSearch, Languages, Activity, CreditCard, ReceiptText, UsersRound, type LucideIcon,
} from "lucide-react";

/** Line icons for categories; one blue stroke style everywhere. */
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "company-formation": Building2, "business-banking": Landmark, "international-payments": Globe2,
  "global-hiring": Users, "accounting-tax": Calculator, "logistics-fulfilment": Truck,
  "trade-intelligence": LineChart, "crm-sales": Handshake, ecommerce: ShoppingCart,
  "marketing-automation": Mail, "seo-social": Search, "ai-tools": Sparkles, "website-no-code": LayoutTemplate,
  "customer-support": Headphones, productivity: ListChecks, "security-compliance": ShieldCheck, "business-travel": Plane, "creator-digital-products": Mic, "domains-hosting": Server, "marketplace-seller-tools": Store, "business-phone": Phone,
  "lead-data": Database, "cold-email-deliverability": MailCheck, "linkedin-automation": UserPlus, "ai-search-visibility": ScanSearch, "website-translation": Languages, "employee-monitoring": Activity, "spend-management": CreditCard, "sales-tax-vat": ReceiptText, "payroll-hr": UsersRound,
};

export function CategoryIcon({ slug, className = "h-5 w-5" }: { slug: string; className?: string }) {
  const I = CATEGORY_ICONS[slug] ?? Boxes;
  return <I aria-hidden className={className} strokeWidth={1.75} />;
}
