import { cn } from "@/lib/utils"

/**
 * Marks content that Praktisan has not yet confirmed.
 * Only ever rendered where `publishable()` allowed the value through,
 * so in production it appears only on previews with NEXT_PUBLIC_SHOW_UNVERIFIED=true.
 */
export function ToVerify({
  show,
  children,
  className,
}: {
  show: boolean
  children: React.ReactNode
  className?: string
}) {
  if (!show) return <>{children}</>
  return (
    <span
      className={cn(
        "relative inline-block rounded-sm outline-1 outline-offset-2 outline-current/40 outline-dashed",
        className
      )}
    >
      {children}
      <span className="ml-2 inline-block translate-y-[-0.1em] rounded-sm bg-ball px-1.5 py-px align-middle text-[0.6875rem] leading-4 font-semibold text-night">
        To verify
      </span>
    </span>
  )
}
