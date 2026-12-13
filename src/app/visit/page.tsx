import type { Metadata } from "next"
import Image from "next/image"
import { MapPinIcon } from "lucide-react"

import { EnquiryForm } from "@/components/forms/enquiry-form"
import { PageIntro } from "@/components/site/page-intro"
import { Container, ExternalLink } from "@/components/site/primitives"
import { MapBlock, VenueDetails } from "@/components/site/venue-details"
import { Button } from "@/components/ui/button"
import { photo } from "@/content/gallery"
import { mapsLink } from "@/lib/links"

export const metadata: Metadata = {
  title: "Visit & Contact",
  alternates: { canonical: "/visit" },
  description: "Find Praktisan, the pickleball court in Calbayog, and get in touch.",
}

export default function VisitPage() {
  const maps = mapsLink()
  const sign = photo("entrance-sign")

  return (
    <>
      <PageIntro title="Visit & Contact">
        <p>Find the court in Calbayog and get in touch with Praktisan.</p>
      </PageIntro>

      <section aria-labelledby="find-us" className="py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="find-us" className="text-display-md">
              Find us
            </h2>
            <VenueDetails className="mt-8" />
            {maps && (
              <Button asChild size="lg" className="mt-8">
                <ExternalLink href={maps}>
                  <MapPinIcon aria-hidden="true" />
                  Get directions on Google Maps
                </ExternalLink>
              </Button>
            )}
          </div>
          <div className="grid gap-4 lg:col-span-7">
            <MapBlock className="min-h-80" />
            <figure className="overflow-hidden rounded-xl bg-lilac">
              <Image
                src={sign.src}
                alt={sign.alt}
                sizes="(min-width: 1024px) 680px, 100vw"
                className="aspect-[21/9] w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-sm font-semibold">
                Look for the purple Praktisan sign at the entrance.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section id="enquire" aria-labelledby="enquire-title" className="bg-lilac py-16 md:py-20">
        <Container>
          <h2 id="enquire-title" className="text-display-md">
            Send an enquiry
          </h2>
          <p className="mt-3 max-w-prose text-ink/80">
            Ask about open play, events, group sessions or anything else.
          </p>
          <div className="mt-10 max-w-3xl rounded-2xl bg-paper p-5 md:p-10">
            <EnquiryForm />
          </div>
        </Container>
      </section>
    </>
  )
}
