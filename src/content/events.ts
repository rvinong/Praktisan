import type { StaticImageData } from "next/image"

import type { FactStatus } from "@/content/site"

export type EventKind = "tournament" | "community"
/** Set by Praktisan. "Open" means visitors can send an interest form. */
export type EventStatus = "open" | "full" | "closed"

export type PraktisanEvent = {
  slug: string
  title: string
  kind: EventKind
  /** ISO date in Philippine time, YYYY-MM-DD */
  date: string
  endDate?: string
  /** Display time, e.g. "8:00 AM – 5:00 PM" */
  time?: string
  summary: string
  description: string[]
  format?: string
  divisions?: string[]
  status: EventStatus
  image?: StaticImageData
  imageAlt?: string
  verification: FactStatus
  /** Layout preview only: rendered in `next dev`, never in a build. */
  sample?: boolean
}

export const eventKindLabel: Record<EventKind, string> = {
  tournament: "Tournament",
  community: "Community",
}

export const eventKindPlural: Record<EventKind, string> = {
  tournament: "Tournaments",
  community: "Community events",
}

export const eventStatusLabel: Record<EventStatus, string> = {
  open: "Open for interest",
  full: "Full",
  closed: "Closed",
}

/**
 * Real events confirmed by Praktisan. None supplied yet.
 * Add entries here; the event pages and home page update on the next deploy.
 */
export const events: PraktisanEvent[] = []
