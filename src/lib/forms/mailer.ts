import { Resend } from "resend"

import type { EmailContent } from "@/lib/forms/email-templates"

/**
 * Delivers form submissions to Praktisan by email through Resend. Server-only.
 *
 * Environment:
 *   RESEND_API_KEY      Resend API key
 *   ENQUIRY_FROM_EMAIL  Sender on a domain verified in Resend, e.g. "Praktisan Website <website@praktisan.ph>"
 *   ENQUIRY_TO_EMAIL    Inbox that receives enquiries (comma-separated for several)
 *
 * In development without these, the email is printed to the server console instead.
 * In production without them, sending fails and the visitor is shown other ways to get in touch.
 */

export type SendResult = { ok: true; id: string } | { ok: false; reason: "not-configured" | "send-failed" }

let client: Resend | null = null

function config() {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.ENQUIRY_FROM_EMAIL
  const to = process.env.ENQUIRY_TO_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean)
  if (!apiKey || !from || !to?.length) return null
  return { apiKey, from, to }
}

export async function sendToPraktisan(email: EmailContent, idempotencyKey: string): Promise<SendResult> {
  const cfg = config()

  if (!cfg) {
    if (process.env.NODE_ENV === "development") {
      console.info(`\n[forms] Email not sent (Resend not configured). Preview:\nSubject: ${email.subject}\n${email.text}\n`)
      return { ok: true, id: "dev-preview" }
    }
    console.error("[forms] Resend is not configured: set RESEND_API_KEY, ENQUIRY_FROM_EMAIL and ENQUIRY_TO_EMAIL.")
    return { ok: false, reason: "not-configured" }
  }

  client ??= new Resend(cfg.apiKey)
  try {
    const { data, error } = await client.emails.send(
      {
        from: cfg.from,
        to: cfg.to,
        subject: email.subject,
        text: email.text,
        html: email.html,
        ...(email.replyTo ? { replyTo: email.replyTo } : {}),
        tags: [{ name: "source", value: "website" }],
      },
      { idempotencyKey }
    )
    // Same form already sent (double click, back button): Resend kept the first email, so this is a success.
    if (error && /idempotent/i.test(error.name)) return { ok: true, id: "duplicate" }
    if (error || !data) {
      // Log the provider's error only: never the visitor's details.
      console.error(`[forms] Resend error: ${error?.name ?? "unknown"}: ${error?.message ?? "no data"}`)
      return { ok: false, reason: "send-failed" }
    }
    return { ok: true, id: data.id }
  } catch (err) {
    console.error(`[forms] Resend request failed: ${err instanceof Error ? err.name : "unknown"}`)
    return { ok: false, reason: "send-failed" }
  }
}
