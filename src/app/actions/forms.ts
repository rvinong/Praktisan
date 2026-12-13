"use server"

import { headers } from "next/headers"

import { site } from "@/content/site"
import { eventOpenState, findEvent } from "@/lib/events"
import { publishable } from "@/lib/facts"
import { enquiryEmail, eventInterestEmail } from "@/lib/forms/email-templates"
import { sendToPraktisan } from "@/lib/forms/mailer"
import { FILL_TIME_FIELD, HONEYPOT_FIELD } from "@/lib/forms/fields"
import { idempotencyKey, isRateLimited, looksLikeBot, recordSend } from "@/lib/forms/protection"
import { enquirySchema, eventInterestSchema, fieldErrors } from "@/lib/forms/schemas"
import type { FormState } from "@/lib/forms/state"

/*
 * Server actions run on the server only. Next.js checks the Origin header on
 * every action call, so other sites cannot post to them (CSRF).
 * Nothing here stores or logs visitor details.
 */

const MAX_FIELD = 2_000
const CHECK_FIELDS = "Check the highlighted fields and send again."
const EVENT_CLOSED = "This event is no longer taking interest."

/** Text fields echoed back so the form keeps its values after an error. */
function echo(form: FormData): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [k, v] of form.entries()) {
    if (k.startsWith("$") || k === HONEYPOT_FIELD || k === FILL_TIME_FIELD) continue
    if (typeof v === "string") out[k] = v.slice(0, MAX_FIELD)
  }
  return out
}

function fallbackContact(): string {
  const phone = publishable(site.phone)
  return phone
    ? `Please try again later, call ${phone.display}, or message Praktisan on Facebook.`
    : "Please try again later or message Praktisan on Facebook."
}

const tooMany: FormState = {
  status: "error",
  message: "Too many messages from this connection. Wait a few minutes, then try again.",
}

/** Bots get the same success response as people, so they learn nothing. */
const silentSuccess: FormState = { status: "success" }

export async function sendEnquiry(_prev: FormState, form: FormData): Promise<FormState> {
  const values = echo(form)
  const parsed = enquirySchema.safeParse(values)
  if (!parsed.success) {
    return {
      status: "error",
      message: CHECK_FIELDS,
      fieldErrors: fieldErrors(parsed.error),
      values,
    }
  }

  // Bot checks run only on otherwise-valid forms, so a person who clicks too early sees real errors.
  if (looksLikeBot(form)) return silentSuccess
  const requestHeaders = await headers()
  if (await isRateLimited(requestHeaders, "enquiry")) return { ...tooMany, values }

  const result = await sendToPraktisan(enquiryEmail(parsed.data), idempotencyKey("enquiry", parsed.data))
  if (!result.ok) {
    return { status: "error", message: `Your enquiry could not be sent. ${fallbackContact()}`, values }
  }
  recordSend(requestHeaders, "enquiry")
  return { status: "success" }
}

export async function sendEventInterest(_prev: FormState, form: FormData): Promise<FormState> {
  const values = echo(form)
  const parsed = eventInterestSchema.safeParse(values)
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error)
    // The event field is hidden: if it is wrong, the visitor can't fix it, so say what happened.
    if (errors.eventSlug) return { status: "error", message: EVENT_CLOSED, values }
    return { status: "error", message: CHECK_FIELDS, fieldErrors: errors, values }
  }
  const data = parsed.data

  const event = findEvent(data.eventSlug)
  if (!event || !(await eventOpenState(event)).open) return { status: "error", message: EVENT_CLOSED, values }

  if (event.divisions?.length) {
    if (!data.division || !event.divisions.includes(data.division)) {
      return {
        status: "error",
        message: CHECK_FIELDS,
        fieldErrors: { division: "Choose a division." },
        values,
      }
    }
  } else {
    data.division = undefined
  }

  if (looksLikeBot(form)) return silentSuccess
  const requestHeaders = await headers()
  if (await isRateLimited(requestHeaders, "event")) return { ...tooMany, values }

  const result = await sendToPraktisan(eventInterestEmail(data, event), idempotencyKey("event", data))
  if (!result.ok) {
    return { status: "error", message: `Your form could not be sent. ${fallbackContact()}`, values }
  }
  recordSend(requestHeaders, "event")
  return { status: "success" }
}
