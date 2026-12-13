import { CourtLines } from "@/components/site/court-lines"
import { Container } from "@/components/site/primitives"
import { cn } from "@/lib/utils"

/**
 * Page header band. The court lines sit at the right edge like the
 * corner of the painted court.
 */
export function PageIntro({
  title,
  children,
  tone = "lilac",
}: {
  title: string
  children?: React.ReactNode
  tone?: "lilac" | "court"
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        tone === "lilac" ? "bg-lilac text-ink" : "surface-court"
      )}
    >
      <CourtLines
        className={cn(
          "absolute top-1/2 -right-64 w-[640px] -translate-y-1/2 md:-right-40 lg:-right-16 lg:w-[720px]",
          tone === "lilac" ? "text-purple/15" : "text-white/20"
        )}
      />
      <Container className="relative py-14 md:py-20">
        <h1 className="max-w-3xl text-display-lg">{title}</h1>
        {children && (
          <div className={cn("mt-5 max-w-2xl text-lg", tone === "lilac" ? "text-ink/80" : "text-white/90")}>
            {children}
          </div>
        )}
      </Container>
    </section>
  )
}
