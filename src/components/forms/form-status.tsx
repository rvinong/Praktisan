"use client"

import { useEffect, useRef } from "react"
import { CircleCheckIcon } from "lucide-react"

import type { FormState } from "@/lib/forms/state"
import { cn } from "@/lib/utils"

/** Error summary. Receives focus after a failed send so screen readers announce it. */
export function ErrorSummary({ state, labels }: { state: FormState; labels: Record<string, string> }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (state.status === "error") ref.current?.focus()
  }, [state])

  if (state.status !== "error") return null
  const errors = Object.entries(state.fieldErrors ?? {}).filter(([k]) => labels[k])

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="rounded-lg border-2 border-destructive/50 bg-white p-4 text-ink focus-visible:outline-destructive"
    >
      <p className="font-semibold">{state.message}</p>
      {errors.length > 0 && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {errors.map(([key, msg]) => (
            <li key={key}>
              <span className="font-semibold">{labels[key]}:</span> {msg}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Shown in place of the form after a successful send. */
export function SuccessPanel({
  title,
  children,
  action,
  tone = "light",
}: {
  title: string
  children: React.ReactNode
  action?: React.ReactNode
  tone?: "light" | "dark"
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className={cn(
        "rounded-xl p-6 md:p-8",
        tone === "light" ? "border bg-white text-ink" : "bg-white/10 text-white"
      )}
    >
      <CircleCheckIcon aria-hidden="true" className={cn("size-8", tone === "light" ? "text-purple" : "text-ball")} />
      <p className="mt-3 font-display text-3xl leading-tight font-extrabold">{title}</p>
      <div className={cn("mt-2 max-w-prose", tone === "light" ? "text-ink/80" : "text-white/85")}>{children}</div>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
