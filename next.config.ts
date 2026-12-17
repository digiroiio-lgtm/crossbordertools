import type { NextConfig } from "next";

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
    ];
  },
};
export default nextConfig;
