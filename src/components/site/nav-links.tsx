"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { navigation } from "@/content/site"
import { cn } from "@/lib/utils"

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
}

/** Desktop navigation. The active page sits on a purple "court line". */
export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname()
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-1">
        {navigation.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative block rounded-md px-3 py-2 text-[0.9375rem] font-medium text-ink/75 transition-colors hover:text-ink",
                  "after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:bg-purple after:opacity-0 after:transition-opacity",
                  active && "text-ink after:opacity-100"
                )}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
