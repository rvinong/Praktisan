/**
 * Praktisan venue facts.
 *
 * Every fact carries a verification status:
 * - "confirmed": approved by Praktisan for the website.
 * - "to-verify": seen on the official Facebook page (or still unknown) but
 *   not yet approved. These render only in development, or when
 *   NEXT_PUBLIC_SHOW_UNVERIFIED=true, and never in a normal production build.
 *
 * Source for current values: https://www.facebook.com/people/Praktisan/61594892099211/
 * (read 2026-12-13). See ../../../brand/BRAND.md.
 */

export type FactStatus = "confirmed" | "to-verify"

export type Fact<T> = {
  value: T
  status: FactStatus
  /** Where the value came from, for reviewers. */
  source?: string
}

const FB = "Facebook page, 2026-12-13"

export const site = {
  name: "Praktisan",
  tagline: "Practice · Play · People",
  description:
    "Praktisan is a pickleball court in Calbayog. Practice, play and meet the community, with visiting players from other pickleball communities welcome.",

  facebookUrl: "https://www.facebook.com/people/Praktisan/61594892099211/",

  address: {
    value: ["UTC Compound, Remegio St.", "Hamorawon, Calbayog", "Philippines"],
    status: "to-verify",
    source: `${FB} (intro + cover image)`,
  } satisfies Fact<string[]>,

  phone: {
    value: { display: "0917 147 8010", href: "tel:+639171478010" },
    status: "to-verify",
    source: FB,
  } satisfies Fact<{ display: string; href: string }>,

  email: {
    value: "mdsobreviga@gmail.com",
    status: "to-verify",
    source: `${FB}; confirm which address should receive enquiries`,
  } satisfies Fact<string>,

  /** Facebook lists "Always open"; actual hours unknown. */
  hours: {
    value: null,
    status: "to-verify",
    source: "Not provided",
  } satisfies Fact<string | null>,

  /** Google Maps link for directions. Pin not yet supplied. */
  mapsUrl: {
    value: null,
    status: "to-verify",
    source: "Not provided",
  } satisfies Fact<string | null>,

  /** Google Maps embed URL (Share > Embed a map > src). Not yet supplied. */
  mapsEmbedUrl: {
    value: null,
    status: "to-verify",
    source: "Not provided",
  } satisfies Fact<string | null>,

  /** m.me link for the Facebook page. Page username not yet supplied. */
  messengerUrl: {
    value: null,
    status: "to-verify",
    source: "Not provided",
  } satisfies Fact<string | null>,
} as const

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/play", label: "Play at Praktisan" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit & Contact" },
] as const

export const enquireHref = "/visit#enquire"
