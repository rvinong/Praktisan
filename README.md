# Praktisan website

Public website for Praktisan, a pickleball court in Calbayog. Version 1: five informational pages, enquiry and event-interest forms. No database.

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Radix base), Vercel. Email delivery via Resend arrives in Phase 3.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

Design reference (development only): `/styleguide`.

## Structure

```
src/
  app/                 routes: / /play /events /gallery /visit, icons, global styles
  components/ui/       shadcn/ui primitives (button, sheet, separator)
  components/site/     header, nav, mobile menu, footer, quick-contact bar,
                       logo, court-lines motif, page intro, ToVerify marker
  content/site.ts      venue facts with verification status
  lib/facts.ts         publishable() guard for unconfirmed facts
public/brand/          official Praktisan badge and wordmark (background removed)
public/photos/         genuine Praktisan photos
```

## Unconfirmed information

Every venue fact in `src/content/site.ts` has a `status`. Facts marked `"to-verify"` show in development with a "To verify" tag and are hidden in production builds, unless `NEXT_PUBLIC_SHOW_UNVERIFIED=true` (for review previews only). Change a fact to `"confirmed"` once Praktisan approves it.

## Editing content (Version 1)

All content lives in `src/content/`. Edit, then redeploy.

| What | File | Notes |
| --- | --- | --- |
| Venue facts (address, phone, hours, map) | `site.ts` | Set `status: "confirmed"` once approved |
| Open-play schedule, rates, how to join, what to bring | `play.ts` | Sections stay hidden or show a "coming soon" note while empty |
| Events | `events.ts` | Add to `events`. Past/upcoming split by Manila date, refreshed hourly |
| Gallery | `gallery.ts` | Photos in `public/photos/`. `people: true` marks photos needing consent |
| Home banner | `announcement.ts` | `null` hides it |

`sampleEvents` and `sampleSessions` exist only to preview layouts and render only in `next dev`.

## Forms

Two forms, both server actions in `src/app/actions/forms.ts`. They work without JavaScript.

| Form | Where | Sends |
| --- | --- | --- |
| General enquiry | `/visit#enquire` | Email to `ENQUIRY_TO_EMAIL` |
| Event interest / registration | `/events/[slug]` (events with status `open` that have not ended) | Email to `ENQUIRY_TO_EMAIL`. No payment; slot not confirmed |

Handling, in order:
1. **Validation** (zod, server-side): PH mobile numbers normalised to `+63 9XX XXX XXXX`, dates today to +1 year, 1,000-character messages, max 2 links, control characters stripped, consent required.
2. **Spam**: hidden honeypot field and a 3-second time trap (measured in the browser). Bots receive a fake success.
3. **Rate limit**: 5 successful sends per 10 minutes per IP per form, in memory per server instance, plus a Vercel WAF rule shared across instances when deployed. Failed sends do not count.
4. **Email** via Resend, with an idempotency key so a double submit sends once. Reply-To is the visitor's email when given.

Privacy: submissions are not stored or logged. IPs are only held in memory, hashed with a random per-process salt. Privacy notice: `/privacy`. Next.js rejects server-action calls from other origins.

Without Resend settings, `next dev` prints the email to the terminal. A production build without them shows the visitor an error with other ways to get in touch.

### Setup before launch

1. **Resend**: verify the sending domain, create an API key with sending access only, then set `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL` in Vercel (Production and Preview).
2. **Vercel WAF rule**: Project → Firewall → New Rule. Condition: `@vercel/firewall`, Rate limit ID `praktisan-forms`. Suggested: fixed window 10 minutes, 10 requests, action Deny. Publish. Without the rule, only the per-instance limit applies, and a warning is logged once.

## Brand assets

Logo files are derived from the supplied badge (`../brand/image.png`) and the Facebook cover image. Replace them with original vector or high-resolution files when available. Brand notes: `../brand/BRAND.md`.
