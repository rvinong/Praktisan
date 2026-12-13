import { contactMethods, enquiryTypes, interestIntents } from "@/content/forms"
import type { PraktisanEvent } from "@/content/events"
import { formatEventDate } from "@/lib/dates"
import type { Enquiry, EventInterest } from "@/lib/forms/schemas"

/*
 * The email body depends only on what the visitor sent (no timestamps), so a
 * resubmission matches its idempotency key exactly. The send time is in the email header.
 */

export type EmailContent = { subject: string; text: string; html: string; replyTo?: string }

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

const labelOf = (list: readonly { value: string; label: string }[], v: string) =>
  list.find((o) => o.value === v)?.label ?? v

/** Subject lines must not carry line breaks (header injection). */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 120)

function render(title: string, rows: [string, string | undefined][], message: string | undefined, footer: string) {
  const present = rows.filter((r): r is [string, string] => Boolean(r[1]))
  const text = [
    title,
    "",
    ...present.map(([k, v]) => `${k}: ${v}`),
    ...(message ? ["", "Message:", message] : []),
    "",
    "--",
    footer,
  ].join("\n")

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#fbf9fe;font-family:Arial,Helvetica,sans-serif;color:#2b0b57">
<table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2d6f3;border-radius:12px">
<tr><td style="padding:20px 24px;border-bottom:3px solid #6b3fb4"><h1 style="margin:0;font-size:20px">${esc(title)}</h1></td></tr>
<tr><td style="padding:16px 24px"><table role="presentation" width="100%" style="font-size:15px;line-height:1.5">
${present
  .map(
    ([k, v]) =>
      `<tr><td style="padding:4px 12px 4px 0;color:#5b4a75;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:4px 0">${esc(v)}</td></tr>`
  )
  .join("\n")}
</table>
${message ? `<h2 style="margin:20px 0 8px;font-size:15px">Message</h2><p style="margin:0;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(message)}</p>` : ""}
</td></tr>
<tr><td style="padding:14px 24px;border-top:1px solid #e2d6f3;font-size:12px;color:#5b4a75">${esc(footer)}</td></tr>
</table></body></html>`

  return { text, html }
}

const footer =
  "Sent from the Praktisan website. The sender agreed to be contacted about this message. The website does not keep a copy."

export function enquiryEmail(e: Enquiry): EmailContent {
  const type = labelOf(enquiryTypes, e.type)
  const { text, html } = render(
    `New enquiry: ${type}`,
    [
      ["Name", e.name],
      ["Mobile", e.mobile],
      ["Email", e.email],
      ["Contact by", labelOf(contactMethods, e.contactMethod)],
      ["Enquiry", type],
      ["Players", String(e.players)],
      ["Preferred date", e.preferredDate],
      ["Preferred time", e.preferredTime],
    ],
    e.message,
    footer
  )
  return {
    subject: oneLine(`Enquiry (${type}) from ${e.name}`),
    text,
    html,
    replyTo: e.email,
  }
}

export function eventInterestEmail(i: EventInterest, event: PraktisanEvent): EmailContent {
  const intent = labelOf(interestIntents, i.intent)
  const { text, html } = render(
    `Event interest: ${event.title}`,
    [
      ["Event", event.title],
      ["Event date", formatEventDate(event)],
      ["Intent", intent],
      ["Name", i.name],
      ["Mobile", i.mobile],
      ["Email", i.email],
      ["Players", String(i.players)],
      ["Partner / team", i.partner],
      ["Home club", i.homeClub],
      ["Division", i.division],
    ],
    i.message,
    `${footer} No payment was taken. The slot is not confirmed until Praktisan contacts the sender.`
  )
  return {
    subject: oneLine(`${i.intent === "join" ? "Wants to join" : "Interested"}: ${event.title} (${i.name})`),
    text,
    html,
    replyTo: i.email,
  }
}
