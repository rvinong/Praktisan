import { MapPinIcon, MessageCircleIcon, PhoneIcon } from "lucide-react"

import { FacebookIcon } from "@/components/site/icons"
import { site } from "@/content/site"
import { publishable } from "@/lib/facts"
import { mapsLink, messengerLink } from "@/lib/links"

type Action = { label: string; href: string; icon: React.ReactNode; external?: boolean }

/**
 * Mobile-only sticky contact actions. Each action appears only when its
 * underlying fact is publishable, so production never links to unconfirmed details.
 */
export function QuickContactBar() {
  const phone = publishable(site.phone)
  const messenger = messengerLink()
  const maps = mapsLink()

  const actions: Action[] = [
    phone && { label: "Call", href: phone.href, icon: <PhoneIcon /> },
    messenger && { label: "Message", href: messenger, icon: <MessageCircleIcon />, external: true },
    maps && { label: "Directions", href: maps, icon: <MapPinIcon />, external: true },
    { label: "Facebook", href: site.facebookUrl, icon: <FacebookIcon />, external: true },
  ].filter(Boolean) as Action[]

  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid" style={{ gridTemplateColumns: `repeat(${actions.length}, minmax(0, 1fr))` }}>
        {actions.map((action) => (
          <li key={action.label}>
            <a
              href={action.href}
              {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-ink [&_svg]:size-5 [&_svg]:text-purple"
            >
              {action.icon}
              {action.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
