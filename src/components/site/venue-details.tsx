import { ClockIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from "lucide-react"

import { CourtLines } from "@/components/site/court-lines"
import { FacebookIcon } from "@/components/site/icons"
import { ExternalLink } from "@/components/site/primitives"
import { ToVerify } from "@/components/site/to-verify"
import { site } from "@/content/site"
import { needsReview, publishable } from "@/lib/facts"
import { mapsEmbedUrl, messengerLink } from "@/lib/links"
import { cn } from "@/lib/utils"

/** Venue address lines, or just the city while the full address is unconfirmed. */
export function AddressLines() {
  const address = publishable(site.address)
  if (!address) return <>Calbayog, Philippines</>
  return (
    <ToVerify show={needsReview(site.address)}>
      <span>
        {address.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
    </ToVerify>
  )
}

/** Playing hours, or a pointer to Facebook while they are unconfirmed. */
export function HoursText() {
  const hours = publishable(site.hours)
  if (!hours) return <>Check the Praktisan Facebook page for current playing times.</>
  return <ToVerify show={needsReview(site.hours)}>{hours}</ToVerify>
}

/** Address, hours and contact lines. Unconfirmed values are hidden in production. */
export function VenueDetails({ className }: { className?: string }) {
  const phone = publishable(site.phone)
  const email = publishable(site.email)
  const messenger = messengerLink()

  return (
    <dl className={cn("grid gap-6 [&_dd]:mt-1 [&_dt]:flex [&_dt]:items-center [&_dt]:gap-2 [&_dt]:text-sm [&_dt]:font-semibold [&_dt]:text-purple [&_svg]:size-4", className)}>
      <div>
        <dt>
          <MapPinIcon aria-hidden="true" /> Address
        </dt>
        <dd>
          <AddressLines />
        </dd>
      </div>
      <div>
        <dt>
          <ClockIcon aria-hidden="true" /> Playing times
        </dt>
        <dd>
          <HoursText />
        </dd>
      </div>
      {phone && (
        <div>
          <dt>
            <PhoneIcon aria-hidden="true" /> Phone
          </dt>
          <dd>
            <ToVerify show={needsReview(site.phone)}>
              <a href={phone.href} className="font-semibold underline-offset-4 hover:underline">
                {phone.display}
              </a>
            </ToVerify>
          </dd>
        </div>
      )}
      {email && (
        <div>
          <dt>
            <MailIcon aria-hidden="true" /> Email
          </dt>
          <dd>
            <ToVerify show={needsReview(site.email)}>
              <a href={`mailto:${email}`} className="font-semibold break-all underline-offset-4 hover:underline">
                {email}
              </a>
            </ToVerify>
          </dd>
        </div>
      )}
      {messenger && (
        <div>
          <dt>
            <MessageCircleIcon aria-hidden="true" /> Messenger
          </dt>
          <dd>
            <ToVerify show={needsReview(site.messengerUrl)}>
              <ExternalLink href={messenger} className="font-semibold underline-offset-4 hover:underline">
                Message Praktisan
              </ExternalLink>
            </ToVerify>
          </dd>
        </div>
      )}
      <div>
        <dt>
          <FacebookIcon aria-hidden="true" /> Facebook
        </dt>
        <dd>
          <ExternalLink href={site.facebookUrl} className="font-semibold underline-offset-4 hover:underline">
            Praktisan | Calbayog
          </ExternalLink>
        </dd>
      </div>
    </dl>
  )
}

/**
 * Google Map of the venue. Until Praktisan supplies the map pin, shows a
 * court-lines panel instead of guessing a location.
 */
export function MapBlock({ className }: { className?: string }) {
  const embed = mapsEmbedUrl()
  if (embed) {
    return (
      <div className={cn("overflow-hidden rounded-xl border bg-lilac", className)}>
        <iframe
          src={embed}
          title="Map showing the location of Praktisan in Calbayog"
          className="h-full min-h-80 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    )
  }
  return (
    <div
      className={cn(
        "surface-court relative flex min-h-72 flex-col justify-end overflow-hidden rounded-xl p-6",
        className
      )}
    >
      <CourtLines className="absolute inset-x-6 top-6 text-white/25" />
      <span aria-hidden="true" className="absolute top-[38%] left-[58%] size-4 rounded-full bg-ball ring-4 ring-ball/30" />
      <p className="relative font-display text-2xl font-extrabold">Map coming soon</p>
      <p className="relative mt-1 max-w-sm text-[0.9375rem] text-white/90">
        The map and directions will appear here once the venue pin is confirmed.
      </p>
    </div>
  )
}
