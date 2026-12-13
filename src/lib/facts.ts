import type { Fact } from "@/content/site"

/**
 * Unconfirmed facts are visible in development and in previews that set
 * NEXT_PUBLIC_SHOW_UNVERIFIED=true. A normal production build hides them.
 */
export const showUnverified =
  process.env.NODE_ENV !== "production" ||
  process.env.NEXT_PUBLIC_SHOW_UNVERIFIED === "true"

/** Sample content for previewing layouts. Only ever shown by `next dev`. */
export const showSamples = process.env.NODE_ENV === "development"

/** The fact's value if it may be shown, otherwise null. */
export function publishable<T>(fact: Fact<T | null>): T | null {
  if (fact.value === null) return null
  if (fact.status === "confirmed" || showUnverified) return fact.value
  return null
}

export function needsReview(fact: Fact<unknown>): boolean {
  return fact.status !== "confirmed"
}
