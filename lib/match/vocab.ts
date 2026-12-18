import type { BusinessType, NeedId, Region, UseCase } from "@/data/types";

export const NEED_LABELS: Record<NeedId, string> = {
  formation: "Company formation",
  banking: "Business banking",
  payments: "International payments",
  hiring: "Global hiring & payroll",
  accounting: "Accounting & tax",
  logistics: "Warehouse, fulfilment & shipping",
  leads: "Finding new customers",
  crm: "CRM & sales pipeline",
  marketing: "Marketing automation",
  ai: "AI tools",
  support: "Customer support",
  ecommerce: "E-commerce operations",
  website: "Website",
  productivity: "Productivity & security",
};

/** Which use-cases count towards a need, and the default when the user was vague. */
export const NEED_USECASES: Record<NeedId, { all: UseCase[]; default: UseCase }> = {
  formation: { all: ["us-llc", "uk-ltd", "registered-agent", "compliance"], default: "us-llc" },
  banking: { all: ["business-account", "multi-currency", "corporate-cards"], default: "business-account" },
  payments: { all: ["receive-payments", "payouts", "marketplace-payouts", "multi-currency"], default: "receive-payments" },
  hiring: { all: ["eor", "payroll", "contractors", "freelancers", "recruiting"], default: "eor" },
  accounting: { all: ["bookkeeping", "invoicing", "receipts", "ecommerce-sync", "vat-tax", "consolidation"], default: "bookkeeping" },
  logistics: { all: ["warehousing", "fulfilment", "b2b-pallets", "shipping-labels", "returns"], default: "warehousing" },
  leads: { all: ["find-buyers", "trade-data", "contact-data", "email-outreach", "market-research", "competitor-intel", "visitor-id", "abm", "email-deliverability"], default: "find-buyers" },
  crm: { all: ["sales-crm", "pipeline-automation", "calling", "whatsapp"], default: "sales-crm" },
  marketing: { all: ["email-marketing", "sms", "whatsapp", "social-dm", "chatbot", "seo", "social-media", "lead-quizzes", "product-demos"], default: "email-marketing" },
  ai: { all: ["ai-voice", "ai-dubbing", "ai-presentations", "ai-ads", "ai-general", "ai-agents", "meeting-notes"], default: "ai-general" },
  support: { all: ["live-chat", "helpdesk", "chatbot"], default: "live-chat" },
  ecommerce: { all: ["print-on-demand", "dropshipping-suppliers", "multichannel-inventory", "price-monitoring"], default: "multichannel-inventory" },
  website: { all: ["website", "landing-pages", "localization", "ab-testing"], default: "website" },
  productivity: { all: ["project-management", "scheduling", "e-signature", "password-manager", "travel", "time-tracking"], default: "project-management" },
};

export const USECASE_LABELS: Record<UseCase, string> = {
  "us-llc": "Set up a US company", "uk-ltd": "Set up a UK company", "registered-agent": "Registered agent & address", compliance: "Ongoing compliance",
  "business-account": "Business bank account", "multi-currency": "Multi-currency accounts", "corporate-cards": "Corporate cards",
  "receive-payments": "Receive international payments", payouts: "Pay suppliers & contractors abroad", "marketplace-payouts": "Marketplace payouts",
  eor: "Hire employees abroad (EOR)", payroll: "International payroll", contractors: "Pay contractors", freelancers: "Hire freelancers",
  bookkeeping: "Bookkeeping", invoicing: "Invoicing", receipts: "Receipt & bill capture", "ecommerce-sync": "Sync store sales to accounting", "vat-tax": "VAT & sales tax", consolidation: "Multi-entity consolidation",
  warehousing: "Warehousing", fulfilment: "Order fulfilment", "b2b-pallets": "B2B pallet handling", "shipping-labels": "Cheaper shipping labels", returns: "Returns handling",
  "find-buyers": "Find new buyers", "trade-data": "Import/export trade data", "contact-data": "Decision-maker contacts", "email-outreach": "Email outreach",
  "market-research": "Market research", "competitor-intel": "Competitor intelligence", "visitor-id": "Identify website visitors",
  "sales-crm": "Manage deals in a CRM", "pipeline-automation": "Automate follow-ups", calling: "Sales calling",
  "email-marketing": "Email marketing", sms: "SMS marketing", whatsapp: "WhatsApp messaging", "social-dm": "Instagram/Facebook DMs", chatbot: "Chatbot", seo: "SEO", "social-media": "Social media scheduling",
  "ai-voice": "AI voiceovers", "ai-dubbing": "AI video dubbing", "ai-presentations": "AI presentations", "ai-ads": "AI ad creatives", "ai-general": "AI productivity", "ai-agents": "AI agents & assistants", "meeting-notes": "AI meeting notes",
  "live-chat": "Website live chat", helpdesk: "Support helpdesk",
  "print-on-demand": "Print-on-demand", "dropshipping-suppliers": "Dropshipping suppliers", "multichannel-inventory": "Multi-channel inventory", "price-monitoring": "Competitor price monitoring",
  website: "Build a website", "landing-pages": "Landing pages", localization: "Translate your website", scheduling: "Online scheduling", "e-signature": "E-signatures", "project-management": "Project management", "password-manager": "Password management", travel: "Business travel",
  recruiting: "Recruiting & applicant tracking", abm: "Account-based marketing", "product-demos": "Interactive product demos", "ab-testing": "A/B testing & conversion optimisation", "time-tracking": "Time tracking & workforce analytics", "email-deliverability": "Email deliverability & list cleaning", "lead-quizzes": "Lead quizzes & assessments",
};

/** Keyword rules (EN + TR). Order inside a need matters only for readability. */
export const USECASE_PATTERNS: [RegExp, UseCase][] = [
  [/\b(us|usa|american|delaware|wyoming|abd)\b[^.]{0,30}\b(company|llc|corp|şirket)|\bllc\b|stripe atlas|incorporat/, "us-llc"],
  [/\b(uk|british|ingiltere|i̇ngiltere)\b[^.]{0,30}\b(company|ltd|limited|şirket)|\bltd\b|companies house/, "uk-ltd"],
  [/start (a |my )?(company|business)|company formation|form (a |an )?(company|business)|şirket kur|registered agent/, "registered-agent"],
  [/bank account|business account|banka|hesap aç|open an account/, "business-account"],
  [/multi[- ]?currency|currencies|çoklu döviz|döviz hesab|fx\b|exchange rate/, "multi-currency"],
  [/corporate cards?|company cards?|kurumsal kart/, "corporate-cards"],
  [/(accept|receive|collect|take)[^.]{0,25}payments?|get paid|payment solution|payment gateway|tahsilat|ödeme al|international payments?/, "receive-payments"],
  [/pay (my )?(suppliers|vendors|freelancers|contractors)|send money|supplier payments?|tedarikçi ödeme/, "payouts"],
  [/(amazon|etsy|marketplace)[^.]{0,20}(payout|payment)/, "marketplace-payouts"],
  [/applicant tracking|\bats\b|recruit(ing|ment|er)? (software|platform|tool|agency)|job (posts?|boards?) (software|distribution)|aday takip|işe alım yazılım/, "recruiting"],
  [/\beor\b|employer of record|hire (an? |my )?(first )?(employee|staff|team|people|developers?)|hiring|hire internationally|işe al|personel|remote team/, "eor"],
  [/payroll|bordro|maaş/, "payroll"],
  [/hire (a )?freelancers?|freelance marketplace|find freelancers?|freelancer bul/, "freelancers"],
  [/contractors?|freelancers to pay|serbest çalışan/, "contractors"],
  [/accounting|bookkeeping|muhasebe|books\b|ön muhasebe/, "bookkeeping"],
  [/invoic|fatura/, "invoicing"],
  [/receipts?|bills? capture|makbuz|fiş/, "receipts"],
  [/(shopify|amazon|stripe|paypal|store) (sales )?(to|into) (my )?(accounting|books|xero|quickbooks)|ecommerce accounting|e-commerce accounting/, "ecommerce-sync"],
  [/\bvat\b|sales tax|\bkdv\b|tax returns?/, "vat-tax"],
  [/consolidat|group (accounts|reporting)|multi[- ]entity|konsolide/, "consolidation"],
  [/warehouse|warehousing|depo|storage|stock in the|3pl|fulfil+ment centre|fulfil+ment center/, "warehousing"],
  [/fulfil|pick and pack|pick & pack|ship (my )?orders/, "fulfilment"],
  [/pallets?|palet|b2b (shipments|distribution)/, "b2b-pallets"],
  [/shipping (cost|label|rate)s?|reduce shipping|cheaper shipping|kargo|carrier|courier|shipping software/, "shipping-labels"],
  [/returns?\b|iade/, "returns"],
  [/find[^.]{0,20}(customers|buyers|clients|distributors|importers|wholesalers|leads|partners)|new customers|b2b customers|lead gen|prospect|müşteri bul|alıcı bul|distribütör bul|ithalatçı bul|yeni müşteri/, "find-buyers"],
  [/trade data|import data|export data|import\/export data|shipment data|customs data|ihracat verisi|ithalat verisi|who (is )?import/, "trade-data"],
  [/decision[- ]makers?|contact details|emails? of|purchasing managers?|satın alma müdür/, "contact-data"],
  [/deliverability|inbox warm ?up|email warm ?up|spam folder|land in spam|verify (my )?(email|list)|email (list )?verification|clean (my )?(email )?list|bounce rate|e-?posta doğrula/, "email-deliverability"],
  [/account[- ]based|\babm\b|intent data|target accounts?/, "abm"],
  [/cold email|outreach|email sequences?|soğuk e-?posta/, "email-outreach"],
  [/market research|research (the |my )?market|market size|pazar araştırma|export markets?|new markets?/, "market-research"],
  [/competitor (price|pricing)|price monitoring|repric|fiyat takibi|rakip fiyat/, "price-monitoring"],
  [/competitor|rakip/, "competitor-intel"],
  [/(who|which compan(y|ies)) (is |are )?visit|website visitors?|ziyaretçi/, "visitor-id"],
  [/\bcrm\b|sales pipeline|manage (my )?(deals|sales|leads|customers)|satış takibi|müşteri yönetimi|quotations?|teklif takibi/, "sales-crm"],
  [/follow[- ]?ups?|automate (my )?sales|sales automation|satış otomasyonu/, "pipeline-automation"],
  [/cold call|calling|dialer|phone sales/, "calling"],
  [/email marketing|newsletter|e-?posta pazarlama|email campaign|automate (my )?marketing|marketing automation|pazarlama otomasyonu/, "email-marketing"],
  [/\bsms\b/, "sms"],
  [/whatsapp/, "whatsapp"],
  [/instagram|facebook messenger|\bdms?\b/, "social-dm"],
  [/chat ?bot/, "chatbot"],
  [/\bseo\b|search engine|google ranking|rank (on|in) google|arama motoru/, "seo"],
  [/social media|schedule (my )?posts|sosyal medya|linkedin posts?|tiktok posts?/, "social-media"],
  [/voice ?over|ai voice|text to speech|seslendirme/, "ai-voice"],
  [/dubb|translate (my )?videos?/, "ai-dubbing"],
  [/presentation|pitch deck|sunum|\bdecks?\b/, "ai-presentations"],
  [/ad creatives?|ad banners?|ads? design|reklam görsel/, "ai-ads"],
  [/ai (agents?|assistants?|employees?)|virtual assistant|yapay zeka asistan/, "ai-agents"],
  [/meeting notes?|note[- ]?taker|transcri|toplantı not/, "meeting-notes"],
  [/\bai\b|yapay zeka|artificial intelligence/, "ai-general"],
  [/live chat|canlı destek|website chat/, "live-chat"],
  [/helpdesk|help desk|support tickets?|customer support|customer service|müşteri hizmet/, "helpdesk"],
  [/print[- ]on[- ]demand|\bpod\b|custom t-?shirts?/, "print-on-demand"],
  [/dropship/, "dropshipping-suppliers"],
  [/inventory|stok|multi[- ]channel|multiple marketplaces/, "multichannel-inventory"],
  [/a\/b test|split test|conversion rate|\bcro\b|dönüşüm oran/, "ab-testing"],
  [/(interactive|product) (demos?|tours?)|demo center|ürün demosu/, "product-demos"],
  [/quiz|assessments?|scorecards?|anket|değerlendirme test/, "lead-quizzes"],
  [/landing pages?|açılış sayfa/, "landing-pages"],
  [/translate (my |our )?(website|site|store)|website translation|multilingual (website|site|store)|site çeviri/, "localization"],
  [/website|web site|landing page|web sitesi/, "website"],
  [/time tracking|employee monitoring|workforce analytics|productivity (tracking|analytics)|zaman takibi|mesai takibi/, "time-tracking"],
  [/project management|proje yönetimi|tasks? management/, "project-management"],
  [/password/, "password-manager"],
  [/booking (page|system)|appointment|scheduling|randevu/, "scheduling"],
  [/e-?signatures?|sign (contracts?|documents?)|e-?imza|sözleşme imza/, "e-signature"],
  [/business travel|corporate travel|iş seyahati/, "travel"],
];

export const COUNTRY_PATTERNS: [RegExp, Region][] = [
  [/\b(uk|u\.k\.|united kingdom|britain|great britain|england|london|i̇ngiltere|ingiltere|londra|birleşik krallık)\b/, "UK"],
  [/\b(usa|u\.s\.a?\.?|united states|america|american|abd|amerika)\b|\bthe us\b|\bus (market|company|llc|customers|entity)\b/, "US"],
  [/\b(germany|german|deutschland|almanya)\b/, "DE"],
  [/\b(europe|european|eu|avrupa|france|netherlands|holland|spain|italy|poland|belgium|fransa|hollanda|ispanya|italya|polonya)\b/, "EU"],
  [/\b(uae|u\.a\.e|dubai|abu dhabi|emirates|bae|birleşik arap)\b/, "AE"],
  [/\b(turkey|türkiye|turkiye|turkish|istanbul|türk)\b/, "TR"],
  [/\b(global|worldwide|international(ly)?|globally|anywhere|dünya)\b/, "GLOBAL"],
];

export const BUSINESS_TYPE_PATTERNS: [RegExp, BusinessType][] = [
  [/manufactur|factory|producer|üretici|fabrika|imalat/, "manufacturing"],
  [/dropship/, "dropshipping"],
  [/e-?commerce|online store|online shop|shopify|amazon seller|etsy|e-?ticaret|web shop|my store/, "ecommerce"],
  [/\bsaas\b|software company|app startup|yazılım şirketi/, "saas"],
  [/agency|ajans/, "agency"],
  [/consult|danışman/, "consulting"],
  [/freelanc|serbest/, "freelancing"],
  [/digital products?|online course|e-?books?|templates/, "digital-products"],
  [/export|import|ihracat|ithalat|trading company|dış ticaret/, "import-export"],
  [/wholesale company|wholesaler|toptan|distributor company/, "wholesale"],
];

export const INTEGRATIONS = ["shopify", "amazon", "woocommerce", "etsy", "xero", "quickbooks", "stripe", "paypal", "hubspot", "salesforce", "gmail", "whatsapp", "netsuite", "slack"];

/** Use-cases treated as explicit feature requirements (scored in "Required features"). */
export const FEATURE_USECASES: UseCase[] = ["whatsapp", "multi-currency", "corporate-cards", "email-outreach", "contact-data", "returns", "ecommerce-sync", "b2b-pallets", "calling", "sms", "vat-tax"];

/** Needs where the answer depends on the market you sell into. */
export const MARKET_DEPENDENT: NeedId[] = ["formation", "banking", "logistics", "leads", "payments"];
/** Needs too broad to recommend without knowing the job to be done. */
export const BROAD_NEEDS: NeedId[] = ["crm", "marketing", "ai", "hiring", "logistics", "accounting"];

export const REGION_LABELS: Record<Region, string> = { TR: "Türkiye", UK: "the UK", US: "the US", DE: "Germany", EU: "Europe", AE: "the UAE", GLOBAL: "global markets" };
