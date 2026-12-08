/** @type {import('next').NextConfig} */

// Meetdiensten (laden pas na cookietoestemming, zie CookieConsent.js).
const googleAnalytics =
  "https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com";
const contentsquare = "https://*.contentsquare.net https://*.contentsquare.com";

// React gebruikt eval() alleen in dev (foutmeldingen); in productie niet toestaan.
const devEval = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

// Content Security Policy: eigen bestanden, profielfoto's van Google en de meetdiensten.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${devEval} https://*.googletagmanager.com https://*.contentsquare.net`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: https://*.googleusercontent.com ${googleAnalytics} ${contentsquare}`,
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self' ${googleAnalytics} ${contentsquare}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

// Bestanden uit public/ hebben geen hash in de naam: een maand cachen.
const publicAssetCache = {
  key: "Cache-Control",
  value: "public, max-age=2592000",
};

const nextConfig = {
  images: {
    // AVIF is nog kleiner dan WebP; browsers zonder AVIF krijgen WebP.
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: [publicAssetCache] },
      { source: "/videos/:path*", headers: [publicAssetCache] },
    ];
  },
};

export default nextConfig;
