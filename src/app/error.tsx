"use client"

import Link from "next/link"

import { Container } from "@/components/site/primitives"
import { Button } from "@/components/ui/button"

/** Shown when a page fails to render. Header and footer stay in place. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-24 md:py-32">
      <h1 className="max-w-xl text-display-lg">Something went wrong on this page</h1>
      <p className="mt-4 max-w-md text-lg text-ink/80">
        Try again. If it keeps happening, message Praktisan on Facebook.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={reset}>
          Try again
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/">Go to the home page</Link>
        </Button>
      </div>
    </Container>
  )
}
