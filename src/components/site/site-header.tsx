import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Wordmark } from "@/components/site/logo"
import { MobileMenu } from "@/components/site/mobile-menu"
import { NavLinks } from "@/components/site/nav-links"
import { Container } from "@/components/site/primitives"
import { enquireHref } from "@/content/site"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-paper/[0.97]">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link href="/" className="shrink-0 rounded-md" aria-label="Praktisan home">
          <Wordmark />
        </Link>

        <NavLinks className="hidden lg:block" />

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link href={enquireHref}>Enquire</Link>
          </Button>
          <MobileMenu className="lg:hidden" />
        </div>
      </Container>
    </header>
  )
}
