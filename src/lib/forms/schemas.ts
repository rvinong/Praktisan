import { z } from "zod"

import { contactMethods, enquiryTypes, interestIntents } from "@/content/forms"
import { manilaDate } from "@/lib/dates"

/** Removes control characters (keeps line breaks in multi-line fields) and trims. */
const clean = (multiline = false) =>
  z
    .string()
    .transform((s) =>
      s
        .replace(multiline ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "")
        .replace(/\r\n?/g, "\n")
        .trim()
    )

const optionalText = (max: number, label: string) =>
  clean()
    .pipe(z.string().max(max, `${label} must be ${max} characters or fewer.`))
    .optional()
    .transform((v) => (v ? v : undefined))

/** Philippine mobile numbers: 09XX XXX XXXX or +63 9XX XXX XXXX, spaces and dashes allowed. */
export const phMobile = clean().pipe(
  z
    .string()
    .min(1, "Enter your mobile number.")
    .transform((s) => s.replace(/[\s\-().]/g, ""))
    .refine((s) => /^(?:\+?63|0)9\d{9}$/.test(s), "Enter a Philippine mobile number, like 0917 123 4567.")
    .transform((s) => {
      const local = s.replace(/^(?:\+?63|0)/, "")
      return `+63 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`
    })
)

const name = clean().pipe(
  z
    .string()
    .min(2, "Enter your full name.")
    .max(80, "Name must be 80 characters or fewer.")
)

const email = clean()
  .pipe(z.union([z.literal(""), z.email("Enter a valid email address, like name@example.com.").max(254)]))
  .optional()
  .transform((v) => (v ? v.toLowerCase() : undefined))

const players = z.coerce
  .number({ error: "Enter the number of players." })
  .int("Enter a whole number.")
  .min(1, "At least 1 player.")
  .max(100, "For more than 100 players, mention it in your message.")

const consent = z.literal("on", { error: "Tick the box so Praktisan can contact you." })

const withinLinkLimit = (s: string) => (s.match(/https?:\/\/|www\./gi)?.length ?? 0) <= 2

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]]

export const enquirySchema = z
  .object({
    type: z.enum(values(enquiryTypes), { error: "Choose what your enquiry is about." }),
    players,
    preferredDate: clean()
      .optional()
      .transform((v) => (v ? v : undefined))
      .refine((v) => v === undefined || /^\d{4}-\d{2}-\d{2}$/.test(v), "Enter a valid date.")
      .refine((v) => v === undefined || v >= manilaDate(), "Choose today or a later date.")
      .refine((v) => v === undefined || v <= manilaDate(366), "Choose a date within the next year."),
    preferredTime: optionalText(40, "Preferred time"),
    name,
    mobile: phMobile,
    email,
    contactMethod: z.enum(values(contactMethods), { error: "Choose how Praktisan should contact you." }),
    message: clean(true).pipe(
      z
        .string()
        .min(10, "Tell Praktisan a little more (at least 10 characters).")
        .max(1000, "Message must be 1,000 characters or fewer.")
        .refine(withinLinkLimit, "Remove some links from your message.")
    ),
    consent,
  })
  .refine((d) => d.contactMethod !== "email" || d.email, {
    path: ["email"],
    message: "Enter your email address, or choose another way to be contacted.",
    // Report alongside other field errors, not only once everything else is valid
    when: (payload) => !payload.issues.some((i) => i.path?.[0] === "email" || i.path?.[0] === "contactMethod"),
  })

export type Enquiry = z.output<typeof enquirySchema>

export const eventInterestSchema = z.object({
  eventSlug: clean().pipe(z.string().min(1).max(120)),
  intent: z.enum(values(interestIntents), { error: "Choose whether you're interested or want to join." }),
  name,
  mobile: phMobile,
  email,
  players,
  partner: optionalText(100, "Partner or team name"),
  homeClub: optionalText(100, "Home club or community"),
  division: optionalText(60, "Division"),
  message: clean(true)
    .pipe(
      z
        .string()
        .max(1000, "Message must be 1,000 characters or fewer.")
        .refine(withinLinkLimit, "Remove some links from your message.")
    )
    .optional()
    .transform((v) => (v ? v : undefined)),
  consent,
})

export type EventInterest = z.output<typeof eventInterestSchema>

/** First error per field, keyed by field name. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form")
    if (!out[key]) out[key] = issue.message
  }
  return out
}
