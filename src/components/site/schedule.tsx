import { EmptyNote, FacebookButton, SampleTag } from "@/components/site/primitives"
import { ToVerify } from "@/components/site/to-verify"
import { openPlay, sampleSessions, type Session } from "@/content/play"
import { needsReview, publishable, showSamples } from "@/lib/facts"

/** Confirmed sessions, or development samples, or null when there is nothing to show. */
function scheduleToShow(): { sessions: Session[]; sample: boolean; review: boolean } | null {
  const real = publishable(openPlay)
  if (real && real.length > 0) return { sessions: real, sample: false, review: needsReview(openPlay) }
  if (showSamples) return { sessions: sampleSessions, sample: true, review: false }
  return null
}

/**
 * Open-play schedule: a table on wider screens, one row card per day on phones.
 * With no confirmed schedule, points visitors to Facebook instead of guessing.
 */
export function Schedule({ compact = false }: { compact?: boolean }) {
  const data = scheduleToShow()

  if (!data) {
    return (
      <EmptyNote
        title="Schedule coming soon"
        action={<FacebookButton>Check times on Facebook</FacebookButton>}
      >
        Open-play times are posted on the Praktisan Facebook page until the schedule is added here.
      </EmptyNote>
    )
  }

  const { sessions, sample, review } = data
  return (
    <div className="overflow-hidden rounded-xl border bg-white">
      {(sample || review) && (
        <div className="border-b px-5 py-2">
          {sample ? <SampleTag /> : <ToVerify show>Schedule</ToVerify>}
        </div>
      )}
      <table className="w-full text-left">
        <caption className="sr-only">Open-play schedule</caption>
        <thead className={compact ? "sr-only" : "hidden bg-muted/60 text-sm text-muted-foreground md:table-header-group"}>
          <tr>
            <th scope="col" className="px-5 py-3 font-semibold">Day</th>
            <th scope="col" className="px-5 py-3 font-semibold">Time</th>
            <th scope="col" className="px-5 py-3 font-semibold">Session</th>
            {!compact && <th scope="col" className="px-5 py-3 font-semibold">Notes</th>}
          </tr>
        </thead>
        <tbody className="divide-y">
          {sessions.map((s) => (
            <tr key={`${s.day}-${s.time}`} className="grid grid-cols-[6.5rem_1fr] gap-x-4 px-5 py-4 md:table-row md:px-0 md:py-0">
              <th scope="row" className="row-span-3 font-display text-xl leading-tight font-extrabold md:px-5 md:py-4">
                {s.day}
              </th>
              <td className="font-semibold tabular-nums md:px-5 md:py-4">{s.time}</td>
              <td className="text-muted-foreground md:px-5 md:py-4 md:text-ink">{s.label}</td>
              {!compact && (
                <td className="text-sm text-muted-foreground empty:hidden md:px-5 md:py-4 md:empty:table-cell">
                  {s.notes}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
