/**
 * "Featured partner" slots: one labelled card per page, shown above the neutral list.
 * Never changes scores or order. A slot only renders when the tool is in that category
 * and has an approved affiliate link. Clicks are tracked as src=featured-cat-<category>.
 * Trial started 2026-12-19; Insightful and Woodpecker moved with their tools to the new
 * employee-monitoring and cold-email categories the same day. RankBolt (SEO & Social) and
 * Orateur (AI tools) added 2026-12-21. Expandi (LinkedIn automation) and Alli AI
 * (AI search visibility) added 2026-12-22. Review click data after 4–6 weeks.
 */
export const featuredByCategory: Record<string, string> = {
  "website-no-code": "guideflow",
  "accounting-tax": "joiin",
  "customer-support": "algomo",
  "employee-monitoring": "insightful",
  "cold-email-deliverability": "woodpecker",
  productivity: "signeasy",
  "creator-digital-products": "audiorista",
  "seo-social": "rankbolt",
  "ai-tools": "orateur",
  "linkedin-automation": "expandi",
  "ai-search-visibility": "alli-ai",
};
