import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Old British spelling → Indian/US spelling used across the site
    return [{ source: "/academy/enrol", destination: "/academy/enroll", permanent: true }];
  },
};

export default nextConfig;
