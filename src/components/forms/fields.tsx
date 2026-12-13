"use client"

import { useEffect, useId, useRef } from "react"
import { ChevronDownIcon, LoaderCircleIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FILL_TIME_FIELD, HONEYPOT_FIELD } from "@/lib/forms/fields"
import { cn } from "@/lib/utils"

/** 44 px controls and 16 px text (stops iOS zooming into fields). */
const control =
  "h-11 rounded-lg border-input bg-white px-3.5 text-base text-ink shadow-none placeholder:text-ink/45 md:text-base aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15"

type Base = {
  name: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  className?: string
}

function FieldShell({
  id,
  label,
  required,
  hint,
  error,
  className,
  children,
}: Omit<Base, "name"> & { id: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id} className="text-[0.9375rem] font-semibold text-foreground">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-mark">
            *
          </span>
        ) : (
          <span className="font-normal text-muted-foreground">(optional)</span>
        )}
      </Label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function describedBy(id: string, hint?: string, error?: string) {
  return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined
}

export function TextField({
  name,
  label,
  required,
  hint,
  error,
  className,
  defaultValue,
  ...input
}: Base & Omit<React.ComponentProps<"input">, "name"> & { defaultValue?: string }) {
  const id = useId()
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <Input
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={control}
        {...input}
      />
    </FieldShell>
  )
}

export function TextareaField({
  name,
  label,
  required,
  hint,
  error,
  className,
  defaultValue,
  ...textarea
}: Base & Omit<React.ComponentProps<"textarea">, "name"> & { defaultValue?: string }) {
  const id = useId()
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <Textarea
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "h-auto min-h-32 py-2.5")}
        {...textarea}
      />
    </FieldShell>
  )
}

export function SelectField({
  name,
  label,
  required,
  hint,
  error,
  className,
  defaultValue,
  placeholder = "Choose one",
  options,
}: Base & {
  defaultValue?: string
  placeholder?: string
  options: readonly { value: string; label: string }[]
}) {
  const id = useId()
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          // Remount when the echoed value changes: React's post-action form reset
          // would otherwise restore the select's first default ("Choose one").
          key={defaultValue ?? ""}
          id={id}
          name={name}
          required={required}
          defaultValue={defaultValue ?? ""}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={cn(
            control,
            "w-full appearance-none border pr-10 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          )}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink/50"
        />
      </div>
    </FieldShell>
  )
}

/** Radio group shown as large tappable cards. */
export function ChoiceField({
  name,
  legend,
  required,
  error,
  defaultValue,
  options,
  className,
}: {
  name: string
  legend: string
  required?: boolean
  error?: string
  defaultValue?: string
  options: readonly { value: string; label: string }[]
  className?: string
}) {
  const id = useId()
  return (
    <fieldset
      className={cn("flex flex-col gap-2", className)}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend className="mb-1.5 text-[0.9375rem] font-semibold text-foreground">
        {legend}
        {required && (
          <span aria-hidden="true" className="text-mark">
            *
          </span>
        )}
      </legend>
      {options.map((o) => (
        <label
          key={o.value}
          className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-input bg-white px-3.5 py-2.5 has-[:checked]:border-purple has-[:checked]:bg-lilac has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50"
        >
          <input
            type="radio"
            name={name}
            value={o.value}
            required={required}
            defaultChecked={defaultValue === o.value}
            className="size-4 accent-purple focus-visible:outline-none"
          />
          <span>{o.label}</span>
        </label>
      ))}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  )
}

export function ConsentField({ error, note, defaultChecked }: { error?: string; note: string; defaultChecked?: boolean }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          type="checkbox"
          name="consent"
          required
          defaultChecked={defaultChecked}
          aria-invalid={error ? true : undefined}
          aria-describedby={[`${id}-note`, error && `${id}-error`].filter(Boolean).join(" ")}
          className="mt-1 size-5 shrink-0 accent-purple"
        />
        <span className="text-[0.9375rem]">
          I agree that Praktisan may contact me about this message.
          <span aria-hidden="true" className="text-mark">
            *
          </span>
        </span>
      </label>
      <p id={`${id}-note`} className="pl-8 text-sm text-muted-foreground">
        {note}{" "}
        <a href="/privacy" target="_blank" className="font-semibold underline underline-offset-2">
          Privacy notice
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
      {error && (
        <p id={`${id}-error`} className="pl-8 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Honeypot field (hidden from people and assistive technology) plus the time
 * the form was open, measured with the browser's monotonic clock at submit.
 */
export function SpamTrap() {
  const fillTime = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const input = fillTime.current
    const form = input?.form
    if (!input || !form) return
    const openedAt = performance.now()
    const stamp = () => {
      input.value = String(Math.round(performance.now() - openedAt))
    }
    // Capture phase: runs before React reads the form data for the action
    form.addEventListener("submit", stamp, true)
    return () => form.removeEventListener("submit", stamp, true)
  }, [])
  return (
    <>
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={fillTime} type="hidden" name={FILL_TIME_FIELD} defaultValue="" />
    </>
  )
}

/** Submit button that shows a spinner and "Sending…" while the action runs. */
export function SubmitButton({
  pending,
  children,
  ...button
}: { pending: boolean; children: React.ReactNode } & Omit<React.ComponentProps<typeof Button>, "type" | "disabled">) {
  return (
    <Button type="submit" size="lg" disabled={pending} {...button}>
      {pending && <LoaderCircleIcon className="animate-spin" aria-hidden="true" />}
      {pending ? "Sending…" : children}
    </Button>
  )
}
