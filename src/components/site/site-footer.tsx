import Link from "next/link"

import { Badge } from "@/components/site/logo"
import { CourtLines } from "@/components/site/court-lines"
import { Container, ExternalLink } from "@/components/site/primitives"
import { AddressLines, HoursText } from "@/components/site/venue-details"
import { ToVerify } from "@/components/site/to-verify"
import { navigation, site } from "@/content/site"
import { needsReview, publishable } from "@/lib/facts"

export function SiteFooter() {
  const phone = publishable(site.phone)
  const email = publishable(site.email)

  return (
    <footer className="surface-night relative overflow-hidden">
      <CourtLines className="absolute top-1/2 left-1/2 w-[min(1400px,140%)] -translate-x-1/2 -translate-y-1/2 text-white/[0.06]" />

      <Container className="relative pt-16 pb-28 md:pt-20 md:pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Badge size={112} className="w-24 md:w-28" />
            <p className="mt-6 font-display text-3xl leading-none font-extrabold">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-white/70">
              Players from other pickleball communities are welcome to join Praktisan open play and events.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-ball">Visit</h2>
            <address className="mt-3 text-[0.9375rem] leading-relaxed not-italic text-white/85">
              <AddressLines />
            </address>
            <p className="mt-4 text-[0.9375rem] text-white/70">
              <HoursText />
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-sm font-semibold text-ball">Contact</h2>
            <ul className="mt-3 space-y-2 text-[0.9375rem] text-white/85">
              {phone && (
                <li>
                  <ToVerify show={needsReview(site.phone)}>
                    <a href={phone.href} className="underline-offset-4 hover:underline">
                      {phone.display}
                    </a>
                  </ToVerify>
                </li>
              )}
              {email && (
                <li>
                  <ToVerify show={needsReview(site.email)}>
                    <a href={`mailto:${email}`} className="break-all underline-offset-4 hover:underline">
                      {email}
                    </a>
                  </ToVerify>
                </li>
              )}
              <li>
                <ExternalLink href={site.facebookUrl} className="underline-offset-4 hover:underline">
                  Facebook
                </ExternalLink>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="font-sans text-sm font-semibold text-ball">Pages</h2>
            <ul className="mt-3 space-y-2 text-[0.9375rem] text-white/85">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="underline-offset-4 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-white/15 pt-6 text-sm text-white/55">
          <span>© Praktisan Pickleball Court, Calbayog</span>
          <Link href="/privacy" className="underline-offset-4 hover:text-white hover:underline">
            Privacy
          </Link>
        </div>
      </Container>
    </footer>
  )
}
