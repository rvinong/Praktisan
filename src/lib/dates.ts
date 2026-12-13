import type { PraktisanEvent } from "@/content/events"

const manilaFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" })

/** Today in Manila as YYYY-MM-DD, optionally shifted by whole days. */
export function manilaDate(offsetDays = 0): string {
  return manilaFormat.format(new Date(Date.now() + offsetDays * 86_400_000))
}

const dateFormat = new Intl.DateTimeFormat("en-PH", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

const shortFormat = new Intl.DateTimeFormat("en-PH", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

const parts = (iso: string) => new Date(`${iso}T00:00:00Z`)

export function formatEventDate(event: Pick<PraktisanEvent, "date" | "endDate">): string {
  if (!event.endDate || event.endDate === event.date) return dateFormat.format(parts(event.date))
  return `${dateFormat.format(parts(event.date))} to ${dateFormat.format(parts(event.endDate))}`
}

/** Month and day for the calendar tile, e.g. { month: "Jan", day: "23" } */
export function dateTile(iso: string) {
  const [month, day] = shortFormat.format(parts(iso)).split(" ")
  return { month, day }
}
