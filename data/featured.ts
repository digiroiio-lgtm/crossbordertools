/**
 * "Featured partner" slots: one labelled card per page, shown above the neutral list.
 * Never changes scores or order. A slot only renders when the tool is in that category
 * and has an approved affiliate link. Clicks are tracked as src=featured-cat-<category>.
 * Trial started 2026-12-19 on 5 category pages; review click data after 4–6 weeks.
 */
export const featuredByCategory: Record<string, string> = {
  "website-no-code": "guideflow",
  "accounting-tax": "joiin",
  "customer-support": "algomo",
  productivity: "insightful",
  "crm-sales": "woodpecker",
  "creator-digital-products": "audiorista",
};
