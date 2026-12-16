import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Fully static export to the `out/` directory. No SSR, no API routes.
    output: "export",
    // The monorepo root has its own package-lock.json (for the root dev script),
    // so pin the project root here instead of letting Next guess the parent.
    outputFileTracingRoot: path.join(__dirname),
    images: {
        // next/export cannot run the Image Optimization API at runtime.
        // We use plain <img> tags with pre-sized static assets under `public/`.
        unoptimized: true,
    },
    // Emit `out/about-us/index.html` style paths so the static host serves clean URLs.
    trailingSlash: true,
};

export default nextConfig;
