import { site } from "@/content/site"
import type { PraktisanEvent } from "@/content/events"
import { needsReview } from "@/lib/facts"
import { siteUrl } from "@/lib/site-url"

/** Serialises structured data safely inside a script tag. */
function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    // "<" is written as the six characters \u003c, so text can never close the script tag early
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

/**
 * Venue structured data. Only facts confirmed for the website are included:
 * the street address and phone are added automatically once their status in
 * content/site.ts becomes "confirmed".
 */
export function VenueJsonLd() {
  // Stricter than publishable(): unconfirmed facts never go into search data, even on previews
  const street = needsReview(site.address) ? null : site.address.value
  const phone = needsReview(site.phone) ? null : site.phone.value
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SportsActivityLocation",
        name: site.name,
        description: site.description,
        url: siteUrl,
        logo: `${siteUrl}/brand/praktisan-badge.png`,
        image: `${siteUrl}/opengraph-image.jpg`,
        sameAs: [site.facebookUrl],
        slogan: site.tagline,
        address: {
          "@type": "PostalAddress",
          ...(street ? { streetAddress: street.slice(0, 2).join(", ") } : {}),
          addressLocality: "Calbayog",
          addressCountry: "PH",
        },
        ...(phone ? { telephone: phone.href.replace("tel:", "") } : {}),
      }}
    />
  )
}

export function EventJsonLd({ event }: { event: PraktisanEvent }) {
  if (event.sample || event.verification !== "confirmed") return null
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SportsEvent",
        name: event.title,
        description: event.summary,
        startDate: event.date,
        ...(event.endDate ? { endDate: event.endDate } : {}),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        sport: "Pickleball",
        url: `${siteUrl}/events/${event.slug}`,
        location: {
          "@type": "SportsActivityLocation",
          name: site.name,
          address: { "@type": "PostalAddress", addressLocality: "Calbayog", addressCountry: "PH" },
        },
        organizer: { "@type": "Organization", name: site.name, url: siteUrl },
      }}
    />
  )
}
