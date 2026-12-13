"use client"

import { useCallback, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react"

import { FilterChips } from "@/components/site/filter-chips"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Album, Photo } from "@/content/gallery"

type Filter = Album | "all"

/**
 * Album filter, masonry grid and a full-screen viewer.
 * Viewer: arrow keys and on-screen buttons move between photos; swipe on touch screens.
 */
export function GalleryGrid({
  photos,
  albums,
}: {
  photos: Photo[]
  albums: { id: Album; label: string }[]
}) {
  const [filter, setFilter] = useState<Filter>("all")
  const [index, setIndex] = useState<number | null>(null)
  const touchX = useRef<number | null>(null)
  /** The thumbnail that opened the viewer, so focus can return to it on close. */
  const opener = useRef<HTMLButtonElement | null>(null)

  const shown = filter === "all" ? photos : photos.filter((p) => p.album === filter)
  const current = index === null ? null : shown[index]

  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + shown.length) % shown.length)),
    [shown.length]
  )

  const filters = [
    { id: "all" as Filter, label: "All", count: photos.length },
    ...albums.map((a) => ({ id: a.id as Filter, label: a.label, count: photos.filter((p) => p.album === a.id).length })),
  ]

  return (
    <div>
      <FilterChips label="Filter photos" options={filters} value={filter} onChange={setFilter} />

      <ul className="mt-6 columns-2 gap-3 md:mt-8 md:columns-3 md:gap-4 lg:columns-4">
        {shown.map((p, i) => (
          <li key={p.id} className="mb-3 break-inside-avoid md:mb-4">
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget
                setIndex(i)
              }}
              className="group block w-full overflow-hidden rounded-lg bg-lilac"
            >
              <Image
                src={p.src}
                alt={p.alt}
                // First row is above the fold: load it straight away (largest paint on this page)
                loading={i < 4 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                sizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="sr-only">Open larger view</span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={current !== null} onOpenChange={(open) => !open && setIndex(null)}>
        <DialogContent
          showCloseButton={false}
          className="surface-night grid h-[100dvh] w-screen max-w-none grid-rows-[auto_1fr_auto] gap-0 rounded-none border-none p-0 sm:max-w-none"
          onCloseAutoFocus={(e) => {
            e.preventDefault()
            opener.current?.focus()
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1)
            if (e.key === "ArrowLeft") step(-1)
          }}
        >
          {current && (
            <>
              <div className="flex items-center justify-between px-4 py-3 md:px-6">
                <DialogTitle className="font-sans text-sm font-semibold text-white/70 tabular-nums">
                  {index! + 1} of {shown.length}
                </DialogTitle>
                <DialogClose asChild>
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white">
                    <XIcon className="size-6" aria-hidden="true" />
                    <span className="sr-only">Close viewer</span>
                  </Button>
                </DialogClose>
              </div>

              <div
                className="relative min-h-0"
                onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                onTouchEnd={(e) => {
                  if (touchX.current === null) return
                  const dx = e.changedTouches[0].clientX - touchX.current
                  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
                  touchX.current = null
                }}
              >
                <Image
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
                {shown.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => step(-1)}
                      className="absolute top-1/2 left-2 hidden -translate-y-1/2 bg-night/60 text-white hover:bg-night hover:text-white md:inline-flex"
                    >
                      <ChevronLeftIcon className="size-7" aria-hidden="true" />
                      <span className="sr-only">Previous photo</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => step(1)}
                      className="absolute top-1/2 right-2 hidden -translate-y-1/2 bg-night/60 text-white hover:bg-night hover:text-white md:inline-flex"
                    >
                      <ChevronRightIcon className="size-7" aria-hidden="true" />
                      <span className="sr-only">Next photo</span>
                    </Button>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3 px-4 py-4 md:px-6">
                <DialogDescription className="flex-1 text-[0.9375rem] text-white/85">{current.alt}</DialogDescription>
                {shown.length > 1 && (
                  <div className="flex gap-2 md:hidden">
                    <Button variant="outline-light" size="icon" onClick={() => step(-1)}>
                      <ChevronLeftIcon className="size-5" aria-hidden="true" />
                      <span className="sr-only">Previous photo</span>
                    </Button>
                    <Button variant="outline-light" size="icon" onClick={() => step(1)}>
                      <ChevronRightIcon className="size-5" aria-hidden="true" />
                      <span className="sr-only">Next photo</span>
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
