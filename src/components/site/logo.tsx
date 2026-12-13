import Image from "next/image"

import badgeImport from "../../../public/brand/praktisan-badge.png"
import wordmarkImport from "../../../public/brand/praktisan-wordmark.png"
import { bare } from "@/lib/images"
import { cn } from "@/lib/utils"

/**
 * Official Praktisan marks, unaltered apart from background removal.
 * Source files: ../brand/image.png (badge) and the Facebook cover (wordmark).
 * Swap in original vector files when Praktisan supplies them.
 */

const badge = bare(badgeImport)
const wordmark = bare(wordmarkImport)

/** In the header on every page: loads straight away, without competing with each page's main image. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Image
      src={wordmark}
      alt="Praktisan"
      loading="eager"
      sizes="(min-width: 768px) 180px, 140px"
      className={cn("h-auto w-[140px] md:w-[172px]", className)}
    />
  )
}

export function Badge({
  className,
  size = 120,
}: {
  className?: string
  size?: number
}) {
  return (
    <Image
      src={badge}
      alt="Praktisan Pickleball Court badge: Practice, Play, People"
      width={size}
      height={size}
      sizes={`${size}px`}
      className={cn("h-auto", className)}
    />
  )
}
