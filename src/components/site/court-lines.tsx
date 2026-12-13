import { cn } from "@/lib/utils"

/**
 * Top-down pickleball court in regulation proportions (44 × 20 ft):
 * baselines, sidelines, the non-volley "kitchen" lines 7 ft from the net,
 * and centre lines from each kitchen line to its baseline.
 * Decorative only; hidden from assistive technology.
 */
export function CourtLines({
  className,
  orientation = "horizontal",
  strokeWidth = 1.5,
}: {
  className?: string
  orientation?: "horizontal" | "vertical"
  strokeWidth?: number
}) {
  const vertical = orientation === "vertical"
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={vertical ? "-1 -1 22 46" : "-1 -1 46 22"}
      preserveAspectRatio="xMidYMid meet"
      className={cn("pointer-events-none", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    >
      <g
        vectorEffect="non-scaling-stroke"
        transform={vertical ? "rotate(90 0 0) translate(0 -20)" : undefined}
      >
        <rect x="0" y="0" width="44" height="20" vectorEffect="non-scaling-stroke" />
        <line x1="15" y1="0" x2="15" y2="20" vectorEffect="non-scaling-stroke" />
        <line x1="29" y1="0" x2="29" y2="20" vectorEffect="non-scaling-stroke" />
        <line x1="0" y1="10" x2="15" y2="10" vectorEffect="non-scaling-stroke" />
        <line x1="29" y1="10" x2="44" y2="10" vectorEffect="non-scaling-stroke" />
        <line
          x1="22"
          y1="-0.75"
          x2="22"
          y2="20.75"
          strokeDasharray="6 5"
          vectorEffect="non-scaling-stroke"
          strokeWidth={strokeWidth * 1.5}
        />
      </g>
    </svg>
  )
}
