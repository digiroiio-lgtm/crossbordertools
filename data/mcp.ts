/**
 * Tools with an official MCP (Model Context Protocol) server: their AI-assistant connector.
 * Only listed when the vendor's own site documents an MCP server it builds and hosts (checked on `checkedAt`).
 * Never add an entry from a third-party or community server.
 */
export type McpJob = "automation" | "data" | "web-data" | "sales" | "marketing" | "finance" | "productivity";

export interface McpServer {
  slug: string;
  job: McpJob;
  /** Official setup or documentation page for the MCP server. */
  url: string;
  /** AI clients named on the official page. Empty = the page names none. */
  clients: string[];
  plan: { en: string; de: string };
  checkedAt: string;
}

export const MCP_JOBS: { id: McpJob; en: string; de: string; keywords: string[] }[] = [
  { id: "automation", en: "Automate workflows across apps", de: "Abläufe zwischen Apps automatisieren", keywords: ["automat", "workflow", "scenario", "integrat", "connect apps", "no-code", "zap", "trigger"] },
  { id: "data", en: "Reporting and business data", de: "Reporting und Geschäftsdaten", keywords: ["report", "dashboard", "analytic", "data", "sheet", "traffic", "kpi", "bi", "competitor", "market"] },
  { id: "web-data", en: "Web scraping and live web data", de: "Web-Scraping und aktuelle Webdaten", keywords: ["scrap", "crawl", "extract", "web data", "website data", "google maps", "lead list", "monitor"] },
  { id: "sales", en: "Sales calls, leads and email lists", de: "Vertrieb, Leads und E-Mail-Listen", keywords: ["lead", "sales", "call", "phone", "sms", "verify", "email list", "prospect", "crm"] },
  { id: "marketing", en: "Marketing, SEO and social content", de: "Marketing, SEO und Social-Content", keywords: ["marketing", "seo", "linkedin", "content", "social", "blog", "landing", "website", "page", "newsletter", "email campaign", "ecommerce", "shop"] },
  { id: "finance", en: "Spend, tax and finance", de: "Ausgaben, Steuern und Finanzen", keywords: ["spend", "expense", "tax", "bookkeep", "consolidat", "cfo", "vat", "finance", "accounting", "invoice", "budget"] },
  { id: "productivity", en: "Team productivity", de: "Team-Produktivität", keywords: ["snippet", "template", "whiteboard", "meeting", "notes", "sign", "contract", "time", "tracking", "productiv", "team", "workload"] },
];

export const mcpServers: McpServer[] = [
  { slug: "make", job: "automation", url: "https://www.make.com/en/mcp", clients: ["Claude", "ChatGPT", "Cursor", "Gemini"], plan: { en: "Every plan, Free included; you pay only for the credits your scenarios use", de: "Jeder Tarif, auch Gratis; Sie zahlen nur die Credits Ihrer Szenarien" }, checkedAt: "2026-12-22" },
  { slug: "apify", job: "web-data", url: "https://docs.apify.com/platform/integrations/mcp", clients: ["Claude", "ChatGPT", "Claude Code", "VS Code", "GitHub Copilot", "Codex"], plan: { en: "A free account works; Actor runs use your plan's usage", de: "Ein Gratis-Konto reicht; Actor-Läufe verbrauchen die Nutzung Ihres Tarifs" }, checkedAt: "2026-12-22" },
  { slug: "context-dev", job: "web-data", url: "https://docs.context.dev/install-mcp", clients: ["Claude", "ChatGPT", "Claude Code", "Cursor", "Codex", "Gemini CLI", "VS Code"], plan: { en: "Basic search and scraping work without an account in most clients; Claude and ChatGPT need a sign-in", de: "Einfache Suche und Scraping gehen in den meisten Clients ohne Konto; Claude und ChatGPT brauchen eine Anmeldung" }, checkedAt: "2026-12-25" },
  { slug: "coupler", job: "data", url: "https://docs.coupler.io/ai/mcp", clients: ["Claude", "ChatGPT", "Cursor", "Gemini CLI", "Perplexity"], plan: { en: "Each AI tool counts as one destination; its pages differ on the plan needed", de: "Jedes KI-Tool zählt als ein Ziel; die Seiten nennen unterschiedliche Tarife" }, checkedAt: "2026-12-22" },
  { slug: "similarweb", job: "data", url: "https://docs.similarweb.com/api-v5/mcp/getting-started-2/overview", clients: ["Claude", "ChatGPT", "Cursor", "Microsoft Copilot"], plan: { en: "Needs API access (API, Business or Enterprise plan) and uses data credits", de: "Braucht API-Zugang (API-, Business- oder Enterprise-Tarif) und verbraucht Daten-Credits" }, checkedAt: "2026-12-22" },
  { slug: "insightful", job: "productivity", url: "https://help.insightful.io/en/articles/16097733-how-to-set-up-insightful-mcp-server", clients: ["Claude", "ChatGPT", "Cursor", "Claude Code", "Codex"], plan: { en: "Every plan; read-only, and an admin turns it on", de: "Jeder Tarif; nur lesend, ein Admin schaltet es frei" }, checkedAt: "2026-12-22" },
  { slug: "emaillistverify", job: "sales", url: "https://emaillistverify.com/mcp-server", clients: [], plan: { en: "Uses your API key and pay-as-you-go credits", de: "Nutzt Ihren API-Schlüssel und Credits nach Verbrauch" }, checkedAt: "2026-12-22" },
  { slug: "textexpander", job: "productivity", url: "https://textexpander.com/learn/textexpander-ai-feature-overview-and-faqs/textexpander-mcp-server-getting-started-guide", clients: ["Claude", "ChatGPT", "Microsoft Copilot Studio"], plan: { en: "Every plan during early access", de: "Jeder Tarif während des Early Access" }, checkedAt: "2026-12-22" },
  { slug: "rankbolt", job: "marketing", url: "https://rankbolt.ai/mcp", clients: ["ChatGPT", "Claude", "Claude Code", "Cursor", "VS Code"], plan: { en: "Every plan or trial", de: "Jeder Tarif oder Test" }, checkedAt: "2026-12-22" },
  { slug: "authoredup", job: "marketing", url: "https://help.authoredup.com/articles/how-to-connect-and-use-mcp", clients: ["Claude", "ChatGPT", "Claude Code", "Cursor", "Gemini CLI"], plan: { en: "Every plan, free trial included", de: "Jeder Tarif, inklusive Gratis-Test" }, checkedAt: "2026-12-22" },
  { slug: "taplio", job: "marketing", url: "https://taplio.com/taplio-linkedin-mcp", clients: ["Claude", "ChatGPT", "Claude Code", "Cursor"], plan: { en: "50 free calls, then a trial or paid plan", de: "50 Gratis-Aufrufe, danach Test oder bezahlter Tarif" }, checkedAt: "2026-12-22" },
  { slug: "omnisend", job: "marketing", url: "https://support.omnisend.com/en/articles/15096086-connect-omnisend-mcp-to-ai-tools", clients: ["Claude", "ChatGPT", "Claude Code", "Codex"], plan: { en: "Any active account (Owner, Admin, Manager or Partner role)", de: "Jedes aktive Konto (Rolle Owner, Admin, Manager oder Partner)" }, checkedAt: "2026-12-22" },
  { slug: "quo", job: "sales", url: "https://www.quo.com/docs/mcp/overview", clients: ["Claude", "ChatGPT"], plan: { en: "Every plan (Starter, Business, Scale)", de: "Jeder Tarif (Starter, Business, Scale)" }, checkedAt: "2026-12-22" },
  { slug: "spendesk", job: "finance", url: "https://developer.spendesk.com/reference/connect-an-ai-assistant-mcp", clients: ["Claude", "ChatGPT", "GitHub Copilot", "Microsoft Copilot Studio"], plan: { en: "Included in paid Spendesk plans; an admin sets it up", de: "In bezahlten Spendesk-Tarifen enthalten; ein Admin richtet es ein" }, checkedAt: "2026-12-22" },
  { slug: "anrok", job: "finance", url: "https://apidocs.anrok.com/mcp/", clients: ["Claude", "ChatGPT", "Claude Code", "Codex", "Cursor"], plan: { en: "Plans with MCP access; ask your Anrok account team", de: "Tarife mit MCP-Zugang; fragen Sie Ihr Anrok-Team" }, checkedAt: "2026-12-22" },
  { slug: "joiin", job: "finance", url: "https://support.joiin.co/support/solutions/articles/42000116746-joiin-intelligence-mcp-server", clients: ["Claude", "ChatGPT", "Cursor", "Codex", "Microsoft Copilot Studio"], plan: { en: "Its MCP page does not state a plan; you sign in with your account", de: "Die MCP-Seite nennt keinen Tarif; Sie melden sich mit Ihrem Konto an" }, checkedAt: "2026-12-22" },
  { slug: "zoho-books", job: "finance", url: "https://www.zoho.com/us/books/help/mcp/zoho-books-mcp.html", clients: ["Claude"], plan: { en: "Its MCP page does not state a plan; you sign in with your account", de: "Die MCP-Seite nennt keinen Tarif; Sie melden sich mit Ihrem Konto an" }, checkedAt: "2026-12-22" },
  { slug: "kick", job: "finance", url: "https://docs.kick.co/ai/mcp/mcp-quickstart", clients: ["Claude", "ChatGPT", "Codex", "Gemini", "Cursor", "Perplexity"], plan: { en: "Read-only by default, with confirmation before any change; plan not stated", de: "Standardmäßig nur lesend, Änderungen nur nach Bestätigung; Tarif nicht genannt" }, checkedAt: "2026-12-22" },
  { slug: "nocrm", job: "sales", url: "https://www.nocrm.io/en/solutions/nocrm-mcp", clients: ["ChatGPT", "Claude", "Gemini", "Perplexity"], plan: { en: "Every plan, at no extra cost", de: "Jeder Tarif, ohne Aufpreis" }, checkedAt: "2026-12-22" },
  { slug: "hunter", job: "sales", url: "https://hunter.io/mcp", clients: ["Claude", "Claude Code", "ChatGPT", "Gemini", "Perplexity", "Cursor", "Codex"], plan: { en: "Works with a free Hunter account", de: "Funktioniert mit einem kostenlosen Hunter-Konto" }, checkedAt: "2026-12-22" },
  { slug: "leadpages", job: "marketing", url: "https://leadpages.com/developers/docs/mcp-server", clients: ["Claude", "ChatGPT", "Claude Code", "Cursor", "VS Code"], plan: { en: "Its MCP page does not state a plan; you sign in with your account", de: "Die MCP-Seite nennt keinen Tarif; Sie melden sich mit Ihrem Konto an" }, checkedAt: "2026-12-22" },
  { slug: "framer", job: "marketing", url: "https://www.framer.com/help/articles/getting-started-with-framer-mcp/", clients: ["ChatGPT", "Codex", "Claude", "Claude Code", "Cursor"], plan: { en: "Its MCP page does not state a plan; you sign in with your account", de: "Die MCP-Seite nennt keinen Tarif; Sie melden sich mit Ihrem Konto an" }, checkedAt: "2026-12-22" },
  { slug: "lindy", job: "automation", url: "https://docs.lindy.ai/integrations/lindy-mcp-server", clients: ["Claude", "ChatGPT", "Claude Code", "Cursor", "Codex", "VS Code"], plan: { en: "Its MCP page does not state a plan; you sign in with your account", de: "Die MCP-Seite nennt keinen Tarif; Sie melden sich mit Ihrem Konto an" }, checkedAt: "2026-12-22" },
  { slug: "miro", job: "productivity", url: "https://developers.miro.com/docs/miro-mcp", clients: ["Claude", "Claude Code", "Cursor", "VS Code"], plan: { en: "Every plan, Free included", de: "Jeder Tarif, auch Gratis" }, checkedAt: "2026-12-22" },
  { slug: "granola", job: "productivity", url: "https://docs.granola.ai/help-center/sharing/integrations/mcp", clients: ["Claude", "ChatGPT", "Cursor", "Claude Code"], plan: { en: "Every plan", de: "Jeder Tarif" }, checkedAt: "2026-12-22" },
  { slug: "signeasy", job: "productivity", url: "https://docs.signeasy.com/docs/signeasy-mcp", clients: ["Claude", "ChatGPT"], plan: { en: "Needs an active Signeasy plan", de: "Braucht einen aktiven Signeasy-Tarif" }, checkedAt: "2026-12-22" },
];

export const mcpFor = (slug: string) => mcpServers.find((m) => m.slug === slug);
