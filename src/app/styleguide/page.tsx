import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Button } from "@/components/ui/button"
import { CourtLines } from "@/components/site/court-lines"
import { Badge, Wordmark } from "@/components/site/logo"
import { ToVerify } from "@/components/site/to-verify"

export const metadata: Metadata = { title: "Styleguide", robots: { index: false } }

const swatches = [
  { name: "Night", token: "bg-night", hex: "#22083F", note: "Dark surfaces, footer, menu" },
  { name: "Ink", token: "bg-ink", hex: "#2B0B57", note: "Body text" },
  { name: "Purple", token: "bg-purple", hex: "#6B3FB4", note: "Primary actions, links" },
  { name: "Violet", token: "bg-violet", hex: "#9C45BF", note: "Wordmark gradient end" },
  { name: "Lilac", token: "bg-lilac", hex: "#EFE4FF", note: "Soft surfaces" },
  { name: "Paper", token: "bg-paper", hex: "#FBF9FE", note: "Page background" },
  { name: "Court", token: "bg-court", hex: "#0A6AA1", note: "Court blue, secondary bands" },
  { name: "Ball", token: "bg-ball", hex: "#CFFA77", note: "Lime accent, on dark only" },
]

/** Development-only reference for the Phase 1 design system. */
export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound()

  return (
    <div className="mx-auto max-w-[1200px] space-y-16 px-5 py-14 md:px-8">
      <section>
        <h1 className="text-display-lg">Design system</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Development reference. Not available in production builds.
        </p>
      </section>

      <section>
        <h2 className="text-display-md">Marks</h2>
        <div className="mt-6 flex flex-wrap items-center gap-10">
          <Wordmark />
          <Badge size={120} />
          <div className="surface-night rounded-xl p-6">
            <Badge size={96} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-display-md">Color</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {swatches.map((s) => (
            <li key={s.name} className="overflow-hidden rounded-lg border bg-white">
              <div className={`h-20 ${s.token}`} />
              <div className="p-3 text-sm">
                <p className="font-semibold">{s.name}</p>
                <p className="text-muted-foreground">{s.hex}</p>
                <p className="mt-1 text-muted-foreground">{s.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-display-md">Type</h2>
        <div className="mt-6 space-y-4">
          <p className="font-display text-display-xl font-extrabold">Practice · Play · People</p>
          <p className="font-display text-display-lg font-extrabold">Open play this week</p>
          <p className="font-display text-display-md font-extrabold">Upcoming events</p>
          <p className="max-w-prose">
            Body text is Figtree at 17 px with 1.6 line height. Lines stay under about 70 characters for comfortable reading on phones and desktops.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-display-md">Buttons</h2>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button>Send an enquiry</Button>
          <Button variant="outline">See schedule</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="link">Text link</Button>
        </div>
        <div className="surface-night mt-4 flex flex-wrap items-center gap-3 rounded-xl p-6">
          <Button variant="ball">I&apos;m interested</Button>
          <Button variant="outline-light">Visit us</Button>
        </div>
      </section>

      <section>
        <h2 className="text-display-md">Court lines</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-court p-8 text-white/70">
            <CourtLines />
          </div>
          <div className="rounded-xl bg-lilac p-8 text-purple/40">
            <CourtLines />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-display-md">Unconfirmed facts</h2>
        <p className="mt-4">
          Phone: <ToVerify show>0917 147 8010</ToVerify>
        </p>
      </section>
    </div>
  )
}
