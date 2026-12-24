/**
 * "Featured partner" slots: one labelled card per page, shown above the neutral list.
 * Never changes scores or order. A slot only renders when the tool is in that category
 * and has an approved affiliate link. Clicks are tracked as src=featured-cat-<category>.
 * Trial started 2026-12-19; Insightful and Woodpecker moved with their tools to the new
 * employee-monitoring and cold-email categories the same day. RankBolt (SEO & Social) and
 * Orateur (AI tools) added 2026-12-21. Expandi (LinkedIn automation) and Alli AI
 * (AI search visibility) added 2026-12-22. Firstbase, Leavo (moved from global-hiring to
 * payroll-hr: it is leave management, not EOR), Reditus, Grape Leads and Geo Targetly added the same day,
 * so every category with an approved link has one slot. Review click data after 4–6 weeks.
 */
export const featuredByCategory: Record<string, string> = {
  "website-no-code": "guideflow",
  "accounting-tax": "joiin",
  "customer-support": "algomo",
  // Mera Work until 15 Jan 2027: Reditus Demo Drive Bounty ($25 per completed demo) + 30% lifetime. Then review vs Insightful.
  "employee-monitoring": "mera-work",
  "cold-email-deliverability": "woodpecker",
  productivity: "signeasy",
  "creator-digital-products": "audiorista",
  "seo-social": "rankbolt",
  "ai-tools": "orateur",
  "linkedin-automation": "expandi",
  "ai-search-visibility": "alli-ai",
  "company-formation": "firstbase",
  "payroll-hr": "leavo",
  "marketing-automation": "reditus",
  "lead-data": "grape-leads",
  "website-translation": "geo-targetly",
};
