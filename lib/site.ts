export const site = {
  name: "YourGrowthTools",
  domain: "yourgrowthtools.com",
  // Canonical URLs follow the live domain: explicit env → Vercel production domain → brand domain.
  url: process.env.NEXT_PUBLIC_SITE_URL
    ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://yourgrowthtools.com"),
  tagline: "Everything you need to grow your business.",
  description:
    "Discover, compare and connect the tools you need to launch, operate and scale your business — at home and across borders.",
};
