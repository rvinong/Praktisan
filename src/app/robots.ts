import type { MetadataRoute } from "next"

import { isIndexable, siteUrl } from "@/lib/site-url"

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: { userAgent: "*", disallow: "/" } }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/styleguide"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
