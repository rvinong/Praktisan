import type { Metadata } from "next"
import Link from "next/link"

import { DateTile } from "@/components/site/event-card"
import { EventsBrowser } from "@/components/site/events-browser"
import { PageIntro } from "@/components/site/page-intro"
import { Container, EmptyNote, FacebookButton, SampleTag } from "@/components/site/primitives"
import { eventKindLabel } from "@/content/events"
import { eventLists } from "@/lib/events"

export const metadata: Metadata = {
  title: "Events",
  alternates: { canonical: "/events" },
  description:
    "Pickleball tournaments and community events at Praktisan in Calbayog. Players from every pickleball community are welcome.",
}

export default async function EventsPage() {
  const { upcoming, past } = await eventLists()

  return (
    <>
      <PageIntro title="Events">
        <p>Tournaments and community events at Praktisan. Players from every pickleball community are welcome to join.</p>
      </PageIntro>

      <section aria-labelledby="upcoming" className="py-16 md:py-20">
        <Container>
          <h2 id="upcoming" className="text-display-md">
            Upcoming
          </h2>
          <div className="mt-8">
            {upcoming.length > 0 ? (
              <EventsBrowser events={upcoming} />
            ) : (
              <EmptyNote
                title="No upcoming events listed yet"
                action={<FacebookButton>Event news on Facebook</FacebookButton>}
              >
                New tournaments and community events will appear here. Praktisan also announces them on Facebook.
              </EmptyNote>
            )}
          </div>
          <p className="mt-8 max-w-prose text-muted-foreground">
            Joining an event never requires online payment. Send your interest from the event page and Praktisan confirms your place directly.
          </p>
        </Container>
      </section>

      {past.length > 0 && (
        <section aria-labelledby="past" className="bg-lilac py-16 md:py-20">
          <Container>
            <h2 id="past" className="text-display-md">
              Past events
            </h2>
            <ul className="mt-8 divide-y divide-purple/15">
              {past.map((e) => (
                <li key={e.slug}>
                  <Link
                    href={`/events/${e.slug}`}
                    className="flex items-center gap-5 py-4 underline-offset-4 hover:underline"
                  >
                    <DateTile iso={e.date} className="shrink-0" />
                    <span>
                      <span className="block font-display text-2xl leading-tight font-extrabold">{e.title}</span>
                      <span className="text-sm text-muted-foreground">{eventKindLabel[e.kind]}</span>
                      {e.sample && <SampleTag className="ml-2" />}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/gallery" className="mt-6 inline-block font-semibold text-purple underline-offset-4 hover:underline">
              Photos in the gallery
            </Link>
          </Container>
        </section>
      )}
    </>
  )
}
