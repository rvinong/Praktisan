import type { Fact } from "@/content/site"

/**
 * Open play and court-use details.
 * Nothing here is confirmed yet: every field is empty until Praktisan supplies it.
 * Sample values exist only to preview layouts in local development.
 */

export type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday"

export type Session = {
  day: Weekday
  /** Display time range, e.g. "5:00 PM – 9:00 PM" */
  time: string
  label: string
  notes?: string
}

export const openPlay: Fact<Session[] | null> = {
  value: null,
  status: "to-verify",
  source: "Not provided",
}

export const joinSteps: Fact<string[] | null> = {
  value: null,
  status: "to-verify",
  source: "Not provided",
}

export const rates: Fact<{ item: string; price: string; notes?: string }[] | null> = {
  value: null,
  status: "to-verify",
  source: "Not provided",
}

export const whatToBring: Fact<string[] | null> = {
  value: null,
  status: "to-verify",
  source: "Not provided",
}

/** Layout preview only. Rendered in `next dev`, never in a build. */
export const sampleSessions: Session[] = [
  { day: "Tuesday", time: "5:00 PM – 9:00 PM", label: "Sample session", notes: "Placeholder for layout only" },
  { day: "Thursday", time: "5:00 PM – 9:00 PM", label: "Sample session" },
  { day: "Saturday", time: "7:00 AM – 11:00 AM", label: "Sample session" },
]
