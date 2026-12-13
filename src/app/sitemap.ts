import type { MetadataRoute } from "next"

import { navigation } from "@/content/site"
import { visibleEvents } from "@/lib/events"
import { siteUrl } from "@/lib/site-url"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navigation.map((item) => ({
    url: `${siteUrl}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "weekly" as const,
    priority: item.href === "/" ? 1 : 0.7,
  }))
  const events = visibleEvents()
    .filter((e) => !e.sample)
    .map((e) => ({ url: `${siteUrl}/events/${e.slug}`, changeFrequency: "weekly" as const, priority: 0.6 }))
  return [...pages, ...events, { url: `${siteUrl}/privacy`, changeFrequency: "yearly" as const, priority: 0.2 }]
}
