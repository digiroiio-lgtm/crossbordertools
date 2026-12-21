export const site = {
  name: "YourGrowthTools",
  domain: "www.yourgrowthtools.com",
  // Canonical URLs always use the live custom domain (the root domain 308-redirects to www).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.yourgrowthtools.com",
  /** Who runs the site — shown on every legal page. Fill entity + address before publishing. */
  legal: {
    entity: process.env.NEXT_PUBLIC_LEGAL_ENTITY ?? "WERRISE DIGITAL LTD",
    address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS ?? "",
    email: "hello@yourgrowthtools.com",
    law: "England and Wales",
    updated: "2026-12-19",
  },
  /** Official profiles, used in Organization sameAs and the footer. */
  social: { linkedin: "https://www.linkedin.com/company/yourgrowthtools/" },
  tagline: "Everything you need to grow your business.",
  description:
    "Discover, compare and connect the tools you need to launch, operate and scale your business — at home and across borders.",
};

/** Formspree form that delivers contact messages and plan requests to the owner's inbox. */
export const FORMSPREE_FORM_ID = "myejdjva";
