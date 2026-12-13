import { cacheLife } from "next/cache"

import { events, type PraktisanEvent } from "@/content/events"
import { photo } from "@/content/gallery"
import { manilaDate } from "@/lib/dates"
import { showSamples, showUnverified } from "@/lib/facts"

const sampleImage = photo("players-cheer-night")
const sampleImage2 = photo("community-table-2")

/** Clearly labelled samples for checking layouts in development. */
const sampleEvents: PraktisanEvent[] = [
  {
    slug: "sample-tournament",
    title: "Sample tournament",
    kind: "tournament",
    date: "2027-01-23",
    time: "Time to be announced",
    summary: "Placeholder event for layout only. Not a real Praktisan event.",
    description: [
      "This is sample text used to preview the event page. Real event details will come from Praktisan.",
    ],
    format: "Sample format",
    divisions: ["Sample division A", "Sample division B"],
    status: "open",
    image: sampleImage.src,
    imageAlt: sampleImage.alt,
    verification: "to-verify",
    sample: true,
  },
  {
    slug: "sample-community-night",
    title: "Sample community night",
    kind: "community",
    date: "2027-02-06",
    summary: "Placeholder event for layout only. Not a real Praktisan event.",
    description: ["Sample description."],
    status: "full",
    image: sampleImage2.src,
    imageAlt: sampleImage2.alt,
    verification: "to-verify",
    sample: true,
  },
  {
    slug: "sample-past-event",
    title: "Sample past event",
    kind: "community",
    date: "2026-11-29",
    summary: "Placeholder past event for layout only.",
    description: ["Sample description."],
    status: "closed",
    verification: "to-verify",
    sample: true,
  },
]

/** Events that may appear on this build of the site. */
export function visibleEvents(): PraktisanEvent[] {
  const real = events.filter((e) => e.verification === "confirmed" || showUnverified)
  return showSamples ? [...real, ...sampleEvents] : real
}

export function findEvent(slug: string): PraktisanEvent | undefined {
  return visibleEvents().find((e) => e.slug === slug)
}

/**
 * Upcoming and past events, split on today's date in Manila.
 * Cached for hours so an event moves to "past" without a redeploy.
 */
export async function eventLists() {
  "use cache"
  cacheLife("hours")

  const today = manilaDate()
  const all = visibleEvents()
  const upcoming = all
    .filter((e) => (e.endDate ?? e.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
  const past = all
    .filter((e) => (e.endDate ?? e.date) < today)
    .sort((a, b) => b.date.localeCompare(a.date))
  return { upcoming, past }
}

/** Whether an event has ended (by Manila date) and can still take interest. Shared by the page and the form action. */
export async function eventOpenState(event: PraktisanEvent): Promise<{ ended: boolean; open: boolean }> {
  const { past } = await eventLists()
  const ended = past.some((e) => e.slug === event.slug)
  return { ended, open: event.status === "open" && !ended }
}
