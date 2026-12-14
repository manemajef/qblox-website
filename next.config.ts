import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Short links printed on booklets (as QR codes), so a `source` can never be
  // renamed or removed. Change the `destination` freely, and keep
  // `permanent: false`: phones remember permanent redirects.
  async redirects() {
    return [
      {
        source: "/go/rebuild",
        destination: "/guides/rebuild",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
