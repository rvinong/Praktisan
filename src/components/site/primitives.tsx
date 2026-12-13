import { cn } from "@/lib/utils"
import { FacebookIcon } from "@/components/site/icons"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"

/** Page-width container used by every section. */
export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 md:px-8", className)} {...props} />
}

/** Marks layout-preview content in development. Never rendered in a build. */
export function SampleTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm bg-ball px-1.5 py-px text-[0.6875rem] leading-4 font-semibold text-night",
        className
      )}
    >
      Sample: dev only
    </span>
  )
}

/** Link to another site: opens in a new tab and says so to screen readers. */
export function ExternalLink({ children, ...props }: React.ComponentProps<"a"> & { href: string }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

/** Opens the official Facebook page in a new tab. */
export function FacebookButton({
  children = "Follow Praktisan on Facebook",
  variant = "outline",
  size,
  className,
}: {
  children?: React.ReactNode
  variant?: React.ComponentProps<typeof Button>["variant"]
  size?: React.ComponentProps<typeof Button>["size"]
  className?: string
}) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <ExternalLink href={site.facebookUrl}>
        <FacebookIcon className="size-4" />
        {children}
      </ExternalLink>
    </Button>
  )
}

/** Shown when a section has no confirmed content yet. Directs people to Facebook. */
export function EmptyNote({
  title,
  children,
  action,
  className,
}: {
  title: string
  children: React.ReactNode
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("rounded-xl border border-dashed border-purple/30 bg-white/70 p-6 md:p-8", className)}>
      <p className="font-display text-2xl leading-tight font-extrabold">{title}</p>
      <div className="mt-2 max-w-prose text-muted-foreground">{children}</div>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
