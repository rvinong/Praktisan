/**
 * Absolute site URL for metadata, sitemap and structured data.
 * Order: NEXT_PUBLIC_SITE_URL (custom domain) > Vercel production URL > localhost.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/$/, "")

/** Search engines should index only the live production site. */
export const isIndexable = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production"
