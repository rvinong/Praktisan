import { cn } from "@/lib/utils"

/** Single-choice filter as a row of toggle chips. Scrolls sideways on narrow screens. */
export function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string
  options: { id: T; label: string; count?: number }[]
  value: T
  onChange: (id: T) => void
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0", className)}
    >
      {options.map((o) => {
        const active = value === o.id
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors",
              active ? "border-ink bg-ink text-white" : "border-border bg-white text-ink hover:border-purple"
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className={cn("ml-1 tabular-nums", active ? "text-white/60" : "text-muted-foreground")}>
                {o.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
