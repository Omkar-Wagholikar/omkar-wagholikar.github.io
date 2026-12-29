import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // /labs/ is both a page and a folder of pages, so export each page as its own index.html.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

// Locally, labs.localhost:3000 opens the labs. GitHub Pages can't serve a subdomain
// of github.io, so in production the labs live at /labs only.
const labsHost = {
  // A static export must never clean or overwrite the running dev server's chunks.
  distDir: ".next-dev",
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "labs.localhost" }],
        destination: `http://localhost:${process.env.PORT ?? 3000}/labs/`,
        permanent: false,
      },
    ];
  },
};

// The dev server rejects dynamic routes such as /labs/[slug] when output is "export", so only builds set it.
export default (phase) =>
  phase === PHASE_DEVELOPMENT_SERVER ? { ...nextConfig, ...labsHost } : { ...nextConfig, output: "export" };
