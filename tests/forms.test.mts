import { strict as assert } from "node:assert"
import { enquirySchema, eventInterestSchema, fieldErrors } from "@/lib/forms/schemas"
import { manilaDate } from "@/lib/dates"
import { enquiryEmail } from "@/lib/forms/email-templates"
import { looksLikeBot, isRateLimited, recordSend, idempotencyKey } from "@/lib/forms/protection"
import { eventInterestEmail } from "@/lib/forms/email-templates"

let n = 0
const t = (name: string, fn: () => void | Promise<void>) => Promise.resolve(fn()).then(() => { n++; console.log("ok", name) })

const good = { type: "open-play", players: "4", preferredDate: manilaDate(1), preferredTime: "after 5 PM", name: "Juan dela Cruz", mobile: "0917 123 4567", email: "", contactMethod: "sms", message: "Can we join open play this week?", consent: "on" }

await t("valid enquiry parses + normalizes phone", () => {
  const r = enquirySchema.safeParse(good); assert.ok(r.success, JSON.stringify(r.error?.issues))
  assert.equal(r.data.mobile, "+63 917 123 4567"); assert.equal(r.data.players, 4); assert.equal(r.data.email, undefined)
})
await t("+63 format accepted", () => assert.ok(enquirySchema.safeParse({ ...good, mobile: "+63-917-123-4567" }).success))
await t("bad phone rejected", () => { const r = enquirySchema.safeParse({ ...good, mobile: "12345" }); assert.ok(!r.success); assert.match(fieldErrors(r.error).mobile, /Philippine mobile/) })
await t("landline rejected", () => assert.ok(!enquirySchema.safeParse({ ...good, mobile: "053 123 4567" }).success))
await t("past date rejected", () => { const r = enquirySchema.safeParse({ ...good, preferredDate: "2020-01-01" }); assert.ok(!r.success); assert.ok(fieldErrors(r.error).preferredDate) })
await t("email required when contact by email", () => { const r = enquirySchema.safeParse({ ...good, contactMethod: "email" }); assert.ok(!r.success); assert.ok(fieldErrors(r.error).email) })
await t("unknown type rejected", () => assert.ok(!enquirySchema.safeParse({ ...good, type: "hack" }).success))
await t("consent required", () => { const { consent, ...rest } = good; void consent; assert.ok(!enquirySchema.safeParse(rest).success) })
await t("players bounds", () => { assert.ok(!enquirySchema.safeParse({ ...good, players: "0" }).success); assert.ok(!enquirySchema.safeParse({ ...good, players: "2.5" }).success); assert.ok(!enquirySchema.safeParse({ ...good, players: "101" }).success) })
await t("link spam rejected", () => assert.ok(!enquirySchema.safeParse({ ...good, message: "buy http://a.com http://b.com http://c.com now" }).success))
await t("message too long rejected", () => assert.ok(!enquirySchema.safeParse({ ...good, message: "x".repeat(1001) }).success))
await t("control chars stripped from name", () => { const r = enquirySchema.safeParse({ ...good, name: "Juan\u0000\r\nBcc: x" }); assert.ok(r.success); assert.ok(!/[\r\n\u0000]/.test(r.data.name)) })
await t("email html escaped, subject single line", () => {
  const r = enquirySchema.parse({ ...good, name: "<script>x</script>", message: "Hi <b>there</b> & welcome" })
  const m = enquiryEmail(r)
  assert.ok(!m.html.includes("<script>x")); assert.ok(m.html.includes("&lt;script&gt;")); assert.ok(m.html.includes("&lt;b&gt;there&lt;/b&gt; &amp; welcome"))
  assert.ok(!/[\r\n]/.test(m.subject))
})
await t("event interest valid", () => { const r = eventInterestSchema.safeParse({ eventSlug: "x", intent: "join", name: "Ana Reyes", mobile: "09171234567", players: "2", homeClub: "Catbalogan Picklers", consent: "on" }); assert.ok(r.success, JSON.stringify(r.error?.issues)) })
await t("honeypot flags bot", () => { const f = new FormData(); f.set("website", "x"); assert.ok(looksLikeBot(f)) })
await t("fast submit flags bot", () => { const f = new FormData(); f.set("fillMs", "800"); assert.ok(looksLikeBot(f)) })
await t("normal submit not bot", () => { const f = new FormData(); f.set("fillMs", "20000"); assert.ok(!looksLikeBot(f)) })
await t("no-JS submit (no fill time) not bot", () => { const f = new FormData(); f.set("fillMs", ""); assert.ok(!looksLikeBot(f)); assert.ok(!looksLikeBot(new FormData())) })
await t("negative/garbage fill time not bot", () => { for (const v of ["-5000", "abc"]) { const f = new FormData(); f.set("fillMs", v); assert.ok(!looksLikeBot(f)) } })
await t("rate limit: 5 sends allowed then blocked, per form and IP", async () => {
  const h = new Headers({ "x-real-ip": "203.0.113.7" })
  for (let i = 0; i < 5; i++) { assert.equal(await isRateLimited(h, "enquiry"), false); recordSend(h, "enquiry") }
  assert.equal(await isRateLimited(h, "enquiry"), true)
  assert.equal(await isRateLimited(h, "event"), false)
  assert.equal(await isRateLimited(new Headers({ "x-real-ip": "203.0.113.8" }), "enquiry"), false)
})
await t("rate limit: checks without a recorded send never block (failed sends don't count)", async () => {
  const h = new Headers({ "x-real-ip": "203.0.113.9" })
  for (let i = 0; i < 10; i++) assert.equal(await isRateLimited(h, "enquiry"), false)
})
await t("off Vercel, spoofed x-forwarded-for is ignored", async () => {
  for (let i = 0; i < 5; i++) recordSend(new Headers({ "x-forwarded-for": `198.51.100.${i}` }), "event")
  assert.equal(await isRateLimited(new Headers({ "x-forwarded-for": "198.51.100.99" }), "event"), true)
})
await t("email to Praktisan has no timestamp (stable for idempotency)", () => {
  const a = enquiryEmail(enquirySchema.parse(good)); assert.ok(!/Sent:/.test(a.text))
  const ev = { slug: "x", title: "T", kind: "tournament", date: "2027-01-01", summary: "", description: [], status: "open", verification: "confirmed" } as const
  const b = eventInterestEmail(eventInterestSchema.parse({ eventSlug: "x", intent: "join", name: "Ana Reyes", mobile: "09171234567", players: "2", consent: "on" }), ev as never)
  assert.ok(!/Sent:/.test(b.text))
})
await t("email-method error reported together with other field errors", () => {
  const r = enquirySchema.safeParse({ ...good, contactMethod: "email", message: "short" }); assert.ok(!r.success)
  const e = fieldErrors(r.error); assert.ok(e.email, "email error missing"); assert.ok(e.message)
})
await t("idempotency key stable", () => { assert.equal(idempotencyKey("e", { a: 1 }), idempotencyKey("e", { a: 1 })); assert.notEqual(idempotencyKey("e", { a: 1 }), idempotencyKey("e", { a: 2 })) })
console.log(`\n${n} passed`)
