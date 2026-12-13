import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { EventInterestForm } from "@/components/forms/event-interest-form"
import { EventStatusBadge } from "@/components/site/event-card"
import { EventJsonLd } from "@/components/site/json-ld"
import { CourtLines } from "@/components/site/court-lines"
import { Container, FacebookButton, SampleTag } from "@/components/site/primitives"
import { ToVerify } from "@/components/site/to-verify"
import { Button } from "@/components/ui/button"
import { eventKindLabel } from "@/content/events"
import { formatEventDate } from "@/lib/dates"
import { eventOpenState, findEvent, visibleEvents } from "@/lib/events"

/**
 * Cache Components requires at least one param at build time.
 * With no events yet, a placeholder slug is generated and answers 404.
 */
const NO_EVENTS = "__no-events__"

export function generateStaticParams() {
  const slugs = visibleEvents().map((e) => ({ slug: e.slug }))
  return slugs.length > 0 ? slugs : [{ slug: NO_EVENTS }]
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const event = findEvent(slug)
  if (!event) return { title: "Event not found" }
  return {
    title: event.title,
    description: event.summary,
    alternates: { canonical: `/events/${event.slug}` },
    robots: event.sample ? { index: false } : undefined,
  }
}

/**
 * Blocking route on purpose: the slug decides between the event and a real
 * 404 status. Wrapping the read in Suspense would turn unknown slugs into
 * soft 404s (HTTP 200). Event pages are prebuilt, so navigation stays fast.
 */
export const instant = false

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params
  const event = findEvent(slug)
  if (!event) notFound()

  const { ended, open } = await eventOpenState(event)
  const when = formatEventDate(event)

  const details: { label: string; value: string }[] = [
    { label: "Date", value: when },
    ...(event.time ? [{ label: "Time", value: event.time }] : []),
    { label: "Type", value: eventKindLabel[event.kind] },
    ...(event.format ? [{ label: "Format", value: event.format }] : []),
    ...(event.divisions?.length ? [{ label: "Divisions", value: event.divisions.join(", ") }] : []),
    { label: "Venue", value: "Praktisan, Calbayog" },
  ]

  return (
    <article>
      <EventJsonLd event={event} />
      <div className="bg-lilac">
        <Container className="pt-8 pb-12 md:pt-10 md:pb-16">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple underline-offset-4 hover:underline"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            All events
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-purple">{eventKindLabel[event.kind]}</span>
            <EventStatusBadge status={ended ? "closed" : event.status} />
            {event.sample && <SampleTag />}
          </div>
          <h1 className="mt-3 max-w-3xl text-display-lg">
            <ToVerify show={event.verification !== "confirmed" && !event.sample}>{event.title}</ToVerify>
          </h1>
          <p className="mt-4 text-lg text-ink/80">
            {when}
            {event.time && <>, {event.time}</>}
          </p>
          {open && (
            <Button asChild size="lg" className="mt-6 lg:hidden">
              <a href="#interest">I&apos;m interested</a>
            </Button>
          )}
        </Container>
      </div>

      <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-court">
            {event.image ? (
              <Image
                src={event.image}
                alt={event.imageAlt ?? ""}
                fill
                preload
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover"
              />
            ) : (
              <CourtLines className="absolute inset-8 text-white/40" />
            )}
          </div>

          <dl className="mt-8 grid gap-x-8 gap-y-4 border-y py-6 sm:grid-cols-2">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="text-sm font-semibold text-purple">{d.label}</dt>
                <dd className="mt-0.5">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 max-w-prose space-y-4 text-lg">
            {event.description.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>

        <aside id="interest" aria-labelledby="interest-title" className="lg:col-span-5">
          <div className="surface-night rounded-2xl p-6 md:p-8">
            <h2 id="interest-title" className="text-display-md">
              {open ? "Interested in this event?" : ended ? "This event has ended" : "Interest is closed"}
            </h2>
            {open ? (
              <>
                <p className="mt-3 text-white/85">
                  Tell Praktisan you&apos;d like to join or want updates. Players from other communities are welcome.
                </p>
                <div className="mt-6">
                  <EventInterestForm
                    eventSlug={event.slug}
                    eventTitle={event.title}
                    divisions={event.divisions}
                    teamEvent={event.kind === "tournament"}
                  />
                </div>
              </>
            ) : (
              <>
                <p className="mt-3 text-white/85">
                  {ended
                    ? "See photos in the gallery, and follow Praktisan on Facebook for the next event."
                    : event.status === "full"
                      ? "All places are taken. Follow Praktisan on Facebook for the next event."
                      : "Praktisan is no longer taking interest for this event."}
                </p>
                <FacebookButton variant="outline-light" className="mt-6">
                  Praktisan on Facebook
                </FacebookButton>
              </>
            )}
          </div>
        </aside>
      </Container>
    </article>
  )
}
