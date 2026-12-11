import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ship the gated PDF with the API function (it is not in /public).
  outputFileTracingIncludes: { "/api/brochure": ["./private/**"] },
  async redirects() {
    // Old British spelling → Indian/US spelling used across the site
    return [{ source: "/academy/enrol", destination: "/academy/enroll", permanent: true }];
  },
};

export default nextConfig;
