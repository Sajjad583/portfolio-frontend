import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  /* The résumé PDF route runs headless Chromium, whose compressed binary file tracing can't discover. */
  outputFileTracingIncludes: {
    "/Sajjad_Ahmad_Resume.pdf": ["./node_modules/@sparticuz/chromium/bin/**/*"],
  },
};

export default nextConfig;
