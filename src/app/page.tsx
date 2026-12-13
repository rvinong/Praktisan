import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { AnnouncementBanner } from "@/components/site/announcement-banner"
import { VenueJsonLd } from "@/components/site/json-ld"
import { EventCard } from "@/components/site/event-card"
import { Container, EmptyNote, FacebookButton } from "@/components/site/primitives"
import { Schedule } from "@/components/site/schedule"
import { MapBlock, VenueDetails } from "@/components/site/venue-details"
import { Button } from "@/components/ui/button"
import { photo } from "@/content/gallery"
import { enquireHref } from "@/content/site"
import { eventLists } from "@/lib/events"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const hero = photo("players-group-night")
const people = photo("community-table-2")

const venuePhotos = [
  { p: photo("court-daylight"), caption: "The court, in Praktisan purple and blue" },
  { p: photo("covered-seating"), caption: "Covered seating beside the court" },
  { p: photo("night-play-floodlights"), caption: "Floodlights for evening play" },
  { p: photo("nipa-hut"), caption: "Bamboo nipa hut near the court" },
  { p: photo("entrance-sign"), caption: "The sign at the entrance" },
]

export default async function HomePage() {
  const { upcoming } = await eventLists()
  const next = upcoming[0]

  return (
    <>
      <VenueJsonLd />
      <AnnouncementBanner />

      {/* Hero: real players on the Praktisan court at night.
          Phones: photo on top, words below. Desktop: words on the left, photo fills the right. */}
      <section className="surface-night relative isolate overflow-hidden">
        <div className="relative aspect-[4/3] md:absolute md:inset-y-0 md:right-0 md:left-[34%] md:aspect-auto">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 768px) 66vw, 100vw"
            className="object-cover object-[45%_75%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-night via-night/0 to-night/0 md:bg-gradient-to-r md:from-night md:via-night/20 md:to-night/0"
          />
        </div>
        <Container className="relative flex flex-col pt-2 pb-14 md:min-h-[min(88svh,820px)] md:justify-center md:py-24">
          <h1 className="text-display-xl tracking-[-0.015em]">
            <span className="block">Practice.</span>
            <span className="block">Play.</span>
            <span className="block">
              People
              <span aria-hidden="true" className="ml-[0.06em] inline-block size-[0.2em] rounded-full bg-ball align-baseline" />
              <span className="sr-only">.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-sm text-lg text-white/90 md:text-xl">
            Praktisan is a pickleball court in Calbayog. Players from other pickleball communities are welcome to join our open play and events.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="ball" size="lg">
              <Link href="/play">See open play</Link>
            </Button>
            <Button asChild variant="outline-light" size="lg">
              <Link href="/visit">Plan your visit</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* What's on */}
      <section aria-labelledby="whats-on" className="py-16 md:py-24">
        <Container>
          <h2 id="whats-on" className="sr-only">
            What&apos;s on
          </h2>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h3 className="text-display-md">Open play</h3>
              <p className="mt-3 max-w-prose text-muted-foreground">
                Regulars and visiting players share the court during open play.
              </p>
              <div className="mt-6">
                <Schedule compact />
              </div>
              <Link href="/play" className="mt-5 inline-block font-semibold text-purple underline-offset-4 hover:underline">
                How to join open play
              </Link>
            </div>

            <div className="lg:col-span-5">
              <h3 className="text-display-md">Next event</h3>
              <div className="mt-6">
                {next ? (
                  <EventCard event={next} />
                ) : (
                  <EmptyNote
                    title="No events listed yet"
                    action={<FacebookButton>Event news on Facebook</FacebookButton>}
                  >
                    Tournaments and community events will be listed here. Until then, Praktisan announces them on Facebook.
                  </EmptyNote>
                )}
              </div>
              <Link href="/events" className="mt-5 inline-block font-semibold text-purple underline-offset-4 hover:underline">
                All events
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* The court */}
      <section aria-labelledby="the-court" className="bg-lilac py-16 md:py-24">
        <Container>
          <div className="max-w-2xl">
            <h2 id="the-court" className="text-display-lg">
              The court
            </h2>
            <p className="mt-4 text-lg text-ink/80">
              A purple-and-blue court with floodlights for evening games, covered seating alongside, and nipa huts close by.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
            {venuePhotos.map(({ p, caption }, i) => (
              <li
                key={p.id}
                className={i === 0 ? "col-span-2 md:row-span-2" : undefined}
              >
                <figure className="group relative h-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className={cn("aspect-[4/3] h-full w-full object-cover", i === 0 && "md:aspect-auto")}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/85 to-transparent px-4 pt-10 pb-3 text-sm font-semibold text-white">
                    {caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* People */}
      <section aria-labelledby="people" className="surface-court py-16 md:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-12">
          <div className="relative overflow-hidden rounded-xl md:col-span-5">
            <Image
              src={people.src}
              alt={people.alt}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h2 id="people" className="text-display-lg">
              People
            </h2>
            <figure className="mt-6">
              <blockquote className="font-display text-3xl leading-[1.1] font-bold md:text-4xl">
                “Ending November with these pickleball lovers. Nothing beats the love for the game, even when it&apos;s raining!”
              </blockquote>
              <figcaption className="mt-4 text-white/90">Praktisan on Facebook, 1 December 2026</figcaption>
            </figure>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="ball" size="lg">
                <Link href="/gallery">See the gallery</Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <Link href="/events">Upcoming events</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Visit */}
      <section aria-labelledby="visit" className="py-16 md:py-24">
        <Container className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="visit" className="text-display-lg">
              Visit Praktisan
            </h2>
            <VenueDetails className="mt-8" />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={enquireHref}>Send an enquiry</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/visit">Visit & Contact</Link>
              </Button>
            </div>
          </div>
          <MapBlock className="md:col-span-7" />
        </Container>
      </section>
    </>
  )
}
