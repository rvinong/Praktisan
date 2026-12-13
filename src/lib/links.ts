import { site } from "@/content/site"
import { publishable } from "@/lib/facts"

/**
 * External links that come from content files are checked before use, so a
 * typo or pasted tracking link can never point visitors somewhere unexpected.
 */

function parse(url: string): URL | null {
  try {
    const u = new URL(url)
    return u.protocol === "https:" ? u : null
  } catch {
    return null
  }
}

/** Google Maps "Embed a map" iframe src: https://www.google.com/maps/embed?pb=... */
export function mapsEmbedUrl(): string | null {
  const raw = publishable(site.mapsEmbedUrl)
  const u = raw ? parse(raw) : null
  return u && u.hostname === "www.google.com" && u.pathname.startsWith("/maps/embed") ? u.toString() : null
}

/** Google Maps share or directions link. */
export function mapsLink(): string | null {
  const raw = publishable(site.mapsUrl)
  const u = raw ? parse(raw) : null
  if (!u) return null
  const ok =
    u.hostname === "maps.app.goo.gl" ||
    u.hostname === "goo.gl" ||
    ((u.hostname === "www.google.com" || u.hostname === "maps.google.com") && u.pathname.startsWith("/maps"))
  return ok ? u.toString() : null
}

/** Messenger link for the Praktisan page: https://m.me/<page> */
export function messengerLink(): string | null {
  const raw = publishable(site.messengerUrl)
  const u = raw ? parse(raw) : null
  return u && u.hostname === "m.me" && u.pathname.length > 1 ? u.toString() : null
}
