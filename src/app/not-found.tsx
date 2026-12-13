import Link from "next/link"

import { CourtLines } from "@/components/site/court-lines"
import { Container } from "@/components/site/primitives"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-lilac">
      <CourtLines className="absolute top-1/2 -right-40 w-[720px] -translate-y-1/2 text-purple/15" />
      <Container className="relative py-24 md:py-32">
        <p className="font-display text-6xl font-extrabold text-purple">Out of bounds</p>
        <h1 className="mt-4 max-w-xl text-display-lg">This page could not be found</h1>
        <p className="mt-4 max-w-md text-lg text-ink/80">The link may be old, or the event may have been removed.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">Go to the home page</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/events">See events</Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
