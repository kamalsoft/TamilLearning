import path from "node:path";
import type { NextConfig } from "next";

// GitHub Pages build: PAGES_BUILD=1 PAGES_BASE_PATH=/TamilLearning (see .github/workflows/pages.yml).
// Local development and tests are unaffected.
const pages = process.env.PAGES_BUILD === "1";
const basePath = pages ? process.env.PAGES_BASE_PATH ?? "" : "";

const nextConfig: NextConfig = {
  // Static export does not support cacheComponents yet; the pages are static either way.
  cacheComponents: !pages,
  partialPrefetching: !pages,
  turbopack: { root: path.join(__dirname) },
  ...(pages
    ? { output: "export", basePath, trailingSlash: true, images: { unoptimized: true } }
    : {}),
};

export default nextConfig;
