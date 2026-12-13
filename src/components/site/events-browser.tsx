"use client"

import { useState } from "react"

import { EventCard } from "@/components/site/event-card"
import { FilterChips } from "@/components/site/filter-chips"
import { eventKindPlural, type EventKind, type PraktisanEvent } from "@/content/events"

type Filter = EventKind | "all"

/** Upcoming events grid. Filter chips appear only when there is more than one kind of event. */
export function EventsBrowser({ events }: { events: PraktisanEvent[] }) {
  const [filter, setFilter] = useState<Filter>("all")
  const kinds = [...new Set(events.map((e) => e.kind))]
  const shown = filter === "all" ? events : events.filter((e) => e.kind === filter)

  return (
    <div>
      {kinds.length > 1 && (
        <FilterChips
          label="Filter events"
          className="mb-8"
          options={[{ id: "all" as Filter, label: "All" }, ...kinds.map((k) => ({ id: k as Filter, label: eventKindPlural[k] }))]}
          value={filter}
          onChange={setFilter}
        />
      )}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((e) => (
          <li key={e.slug} className="flex">
            <EventCard event={e} />
          </li>
        ))}
      </ul>
    </div>
  )
}
