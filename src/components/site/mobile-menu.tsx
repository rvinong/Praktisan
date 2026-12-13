"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { CourtLines } from "@/components/site/court-lines"
import { FacebookButton } from "@/components/site/primitives"
import { isActive } from "@/components/site/nav-links"
import { enquireHref, navigation } from "@/content/site"
import { cn } from "@/lib/utils"

export function MobileMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className={cn("-mr-2", className)}>
          <MenuIcon className="size-6" aria-hidden="true" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="surface-night w-full overflow-hidden border-none sm:max-w-sm"
      >
        <CourtLines
          orientation="vertical"
          className="absolute -right-24 bottom-[-6rem] h-[34rem] text-white/[0.07]"
        />

        <div className="flex items-center justify-between px-5 pt-4">
          <SheetTitle className="font-display text-lg font-bold text-white/70">
            Menu
          </SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" className="-mr-2 text-white hover:bg-white/10 hover:text-white">
              <XIcon className="size-6" aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </Button>
          </SheetClose>
        </div>
        <SheetDescription className="sr-only">Site pages and contact options</SheetDescription>

        <nav aria-label="Main" className="relative px-5 pt-6">
          <ul className="flex flex-col">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href} className="border-b border-white/10 last:border-none">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-4 font-display text-[2.125rem] leading-none font-extrabold text-white/80 transition-colors hover:text-white",
                      active && "text-white"
                    )}
                  >
                    {item.label}
                    {active && (
                      <span aria-hidden="true" className="size-3 rounded-full bg-ball" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="relative mt-auto flex flex-col gap-3 px-5 pb-8">
          <Button asChild variant="ball" size="lg" onClick={() => setOpen(false)}>
            <Link href={enquireHref}>Send an enquiry</Link>
          </Button>
          <FacebookButton variant="outline-light" size="lg">
            Praktisan on Facebook
          </FacebookButton>
        </div>
      </SheetContent>
    </Sheet>
  )
}
