import type { NextConfig } from "next";
import { comparisons } from "./data/comparisons";

/** "b-vs-a" sends people to the existing "a-vs-b" page (both languages). */
const reversedComparisons = () => {
  const own = new Set(comparisons.map((c) => c.slug));
  return comparisons.flatMap((c) => {
    const [x, y] = c.slug.split("-vs-");
    const rev = y && `${y}-vs-${x}`;
    if (!rev || own.has(rev)) return [];
    return [
      { source: `/compare/${rev}`, destination: `/compare/${c.slug}`, permanent: true },
      { source: `/de/vergleich/${rev}`, destination: `/de/vergleich/${c.slug}`, permanent: true },
    ];
  });
};

const nextConfig: NextConfig = {
  // The old Vercel address forwards to the real domain so search engines index one copy.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "yourgrowthtools.vercel.app" }],
        destination: "https://www.yourgrowthtools.com/:path*",
        permanent: true,
      },
      ...reversedComparisons(),
    ];
  },
};
export default nextConfig;
