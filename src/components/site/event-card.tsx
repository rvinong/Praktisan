import Image from "next/image"
import Link from "next/link"

import { SampleTag } from "@/components/site/primitives"
import { CourtLines } from "@/components/site/court-lines"
import {
  eventKindLabel,
  eventStatusLabel,
  type EventStatus,
  type PraktisanEvent,
} from "@/content/events"
import { dateTile, formatEventDate } from "@/lib/dates"
import { cn } from "@/lib/utils"

export function EventStatusBadge({ status, className }: { status: EventStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        status === "open" && "bg-ball text-night",
        status === "full" && "bg-lilac text-ink",
        status === "closed" && "bg-muted text-muted-foreground",
        className
      )}
    >
      {status === "open" && <span aria-hidden="true" className="size-1.5 rounded-full bg-night" />}
      {eventStatusLabel[status]}
    </span>
  )
}

/** Calendar-style date block: month over day, like a scorecard. */
export function DateTile({ iso, className }: { iso: string; className?: string }) {
  const { month, day } = dateTile(iso)
  return (
    <div
      className={cn(
        "flex w-16 flex-col items-center rounded-lg bg-white py-2 text-ink shadow-[0_1px_0_0_var(--border)]",
        className
      )}
    >
      <span className="text-xs font-semibold text-purple">{month}</span>
      <span className="font-display text-3xl leading-none font-extrabold tabular-nums">{day}</span>
    </div>
  )
}

export function EventCard({ event }: { event: PraktisanEvent }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-court">
        {event.image ? (
          <Image
            src={event.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <CourtLines className="absolute inset-6 text-white/40" />
        )}
        <DateTile iso={event.date} className="absolute top-3 left-3" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-purple">{eventKindLabel[event.kind]}</span>
          <EventStatusBadge status={event.status} />
          {event.sample && <SampleTag />}
        </div>
        <h3 className="text-2xl leading-tight">
          <Link
            href={`/events/${event.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {event.title}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">
          {formatEventDate(event)}
          {event.time && <>, {event.time}</>}
        </p>
        <p className="text-[0.9375rem]">{event.summary}</p>
      </div>
      {/* Visible focus for the whole card when its link is focused */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl ring-purple group-has-[a:focus-visible]:ring-2"
      />
    </article>
  )
}
