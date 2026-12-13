import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { PageIntro } from "@/components/site/page-intro"
import { Container, EmptyNote, FacebookButton } from "@/components/site/primitives"
import { Schedule } from "@/components/site/schedule"
import { ToVerify } from "@/components/site/to-verify"
import { Button } from "@/components/ui/button"
import { photo } from "@/content/gallery"
import { joinSteps, rates, whatToBring } from "@/content/play"
import { enquireHref } from "@/content/site"
import { needsReview, publishable } from "@/lib/facts"

export const metadata: Metadata = {
  title: "Play at Praktisan",
  alternates: { canonical: "/play" },
  description:
    "Open play at Praktisan, the pickleball court in Calbayog. Players from other pickleball communities are welcome.",
}

export default function PlayPage() {
  const steps = publishable(joinSteps)
  const rateList = publishable(rates)
  const bring = publishable(whatToBring)
  const night = photo("court-from-shelter-night")

  return (
    <>
      <PageIntro title="Play at Praktisan" tone="court">
        <p>Open play, court use and how to join, including for players from other pickleball communities.</p>
      </PageIntro>

      <section aria-labelledby="schedule" className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="schedule" className="text-display-md">
              Open-play schedule
            </h2>
            <p className="mt-3 text-muted-foreground">
              For same-day updates, check the Praktisan Facebook page.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Schedule />
          </div>
        </Container>
      </section>

      {/* Guests: the one confirmed policy, given the most visual weight */}
      <section aria-labelledby="guests" className="pb-16 md:pb-20">
        <Container>
          <div className="surface-night relative grid overflow-hidden rounded-2xl md:grid-cols-2">
            <div className="p-8 md:p-12">
              <h2 id="guests" className="text-display-md">
                Playing with another community?
              </h2>
              <p className="mt-4 max-w-md text-lg text-white/85">
                You&apos;re welcome at Praktisan. Players from other pickleball communities can join our open play, tournaments and events.
              </p>
              <p className="mt-3 max-w-md text-white/70">
                Send us a message before you come and we&apos;ll share the current schedule.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="ball" size="lg">
                  <Link href={enquireHref}>Send an enquiry</Link>
                </Button>
                <FacebookButton variant="outline-light">Message on Facebook</FacebookButton>
              </div>
            </div>
            <div className="relative min-h-64">
              <Image
                src={night.src}
                alt={night.alt}
                fill
                sizes="(min-width: 768px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {steps && (
        <section aria-labelledby="how-to-join" className="pb-16 md:pb-20">
          <Container>
            <h2 id="how-to-join" className="text-display-md">
              <ToVerify show={needsReview(joinSteps)}>How to join</ToVerify>
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step} className="rounded-xl border bg-white p-6">
                  <span className="font-display text-4xl font-extrabold text-purple tabular-nums">{i + 1}</span>
                  <p className="mt-2">{step}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}

      <section aria-labelledby="rates" className="bg-lilac py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="rates" className="text-display-md">
              Rates and court use
            </h2>
          </div>
          <div className="lg:col-span-8">
            {rateList ? (
              <ToVerify show={needsReview(rates)} className="block">
                <ul className="divide-y rounded-xl border bg-white">
                  {rateList.map((r) => (
                    <li key={r.item} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
                      <span className="font-semibold">{r.item}</span>
                      <span className="font-display text-2xl font-extrabold tabular-nums">{r.price}</span>
                      {r.notes && <span className="w-full text-sm text-muted-foreground">{r.notes}</span>}
                    </li>
                  ))}
                </ul>
              </ToVerify>
            ) : (
              <EmptyNote
                title="Ask us about rates"
                action={
                  <Button asChild>
                    <Link href={enquireHref}>Ask about rates</Link>
                  </Button>
                }
              >
                Rates and court-use details will be listed here once confirmed. Until then, send an enquiry to ask.
              </EmptyNote>
            )}
          </div>
        </Container>
      </section>

      {bring && (
        <section aria-labelledby="bring" className="py-16 md:py-20">
          <Container>
            <h2 id="bring" className="text-display-md">
              <ToVerify show={needsReview(whatToBring)}>What to bring</ToVerify>
            </h2>
            <ul className="mt-6 grid max-w-2xl gap-2 sm:grid-cols-2">
              {bring.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-purple" />
                  {item}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  )
}
