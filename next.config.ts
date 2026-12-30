import type { NextConfig } from "next"

const config: NextConfig = {
  poweredByHeader: false,
  // one 404 page for the whole site, because each language has its own root layout
  experimental: { globalNotFound: true },
  // English lives at / and /about. The files for it are in app/[lang], like the other languages.
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/:page(about|photos)", destination: "/en/:page" },
    ]
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:page", destination: "/:page", permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ]
  },
}

export default config
