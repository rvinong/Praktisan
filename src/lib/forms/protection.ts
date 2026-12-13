import { createHash, randomBytes } from "node:crypto"
import { checkRateLimit } from "@vercel/firewall"

import { FILL_TIME_FIELD, HONEYPOT_FIELD } from "@/lib/forms/fields"

/**
 * Spam and abuse protection for the public forms. Server-only.
 *
 * Layers:
 * 1. Honeypot: a hidden "website" field that people never fill in.
 * 2. Time trap: the browser measures how long the form was open (its own clock,
 *    so device clock errors don't matter). Under 3 seconds means a bot.
 *    Without JavaScript the value is absent and the check is skipped.
 * 3. Rate limit, per visitor IP, counting successful sends only:
 *    - In-memory sliding window on each server instance (resets on cold start).
 *    - Vercel WAF rule "praktisan-forms" via @vercel/firewall, shared across instances.
 *    The IP comes from Vercel's own headers, which visitors cannot spoof. Elsewhere,
 *    put the site behind a proxy that sets x-real-ip.
 * IP addresses are only held in memory, hashed with a random per-process salt,
 * and never logged or stored.
 */

const MIN_FILL_MS = 3_000

export function looksLikeBot(form: FormData): boolean {
  const honeypot = form.get(HONEYPOT_FIELD)
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true

  const raw = form.get(FILL_TIME_FIELD)
  if (typeof raw === "string" && raw !== "") {
    const fillMs = Number(raw)
    if (Number.isFinite(fillMs) && fillMs >= 0 && fillMs < MIN_FILL_MS) return true
  }
  return false
}

/** Visitor IP from headers set by Vercel's edge (overwritten, not client-controlled). */
export function clientIp(headers: Headers): string {
  return (
    headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    (process.env.VERCEL ? headers.get("x-forwarded-for")?.split(",")[0]?.trim() : undefined) ||
    "unknown"
  )
}

/** Random for each server process: the hashes only ever need to match within it. */
const SALT = randomBytes(16).toString("hex")
const hashKey = (value: string) => createHash("sha256").update(`${SALT}:${value}`).digest("hex").slice(0, 32)

/* ---------- in-memory sliding window ---------- */

const WINDOW_MS = 10 * 60_000
const MAX_PER_WINDOW = 5
const MAX_KEYS = 5_000
const sends = new Map<string, number[]>()

const recent = (key: string, now: number) => (sends.get(key) ?? []).filter((t) => now - t < WINDOW_MS)

/* ---------- Vercel WAF ---------- */

const WAF_RULE_ID = "praktisan-forms"
let wafMissingWarned = false

async function wafLimited(headers: Headers): Promise<boolean> {
  if (!process.env.VERCEL) return false
  try {
    const { rateLimited, error } = await checkRateLimit(WAF_RULE_ID, { headers, timeout: 1_500 })
    if (error === "blocked") return true
    if (error === "not-found" && !wafMissingWarned) {
      wafMissingWarned = true
      console.warn(`[forms] Vercel WAF rate-limit rule "${WAF_RULE_ID}" not found; using per-instance limit only.`)
    }
    return rateLimited
  } catch {
    // Firewall unreachable: rely on the in-memory limit rather than blocking real visitors.
    return false
  }
}

type FormKind = "enquiry" | "event"

/** True when this visitor has already sent the maximum number of forms recently. */
export async function isRateLimited(headers: Headers, form: FormKind): Promise<boolean> {
  const key = hashKey(`${form}:${clientIp(headers)}`)
  if (recent(key, Date.now()).length >= MAX_PER_WINDOW) return true
  return wafLimited(headers)
}

/** Counts a successful send. Failed sends don't count, so visitors can retry. */
export function recordSend(headers: Headers, form: FormKind): void {
  const key = hashKey(`${form}:${clientIp(headers)}`)
  const now = Date.now()
  const list = recent(key, now)
  list.push(now)
  sends.delete(key) // re-insert so Map order tracks recency
  sends.set(key, list)
  if (sends.size > MAX_KEYS) {
    const oldest = sends.keys().next().value
    if (oldest) sends.delete(oldest)
  }
}

/** Stable key so a double-submitted form sends one email (Resend idempotency, 24 h). */
export function idempotencyKey(form: string, payload: unknown): string {
  return `${form}/${createHash("sha256").update(JSON.stringify(payload)).digest("hex").slice(0, 40)}`
}
