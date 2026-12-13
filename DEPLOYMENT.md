# Deploying the Praktisan website

Hosting: Vercel. Framework: Next.js 16. Functions region: Singapore (`sin1`, set in `vercel.json`).

## Current setup

| Item | Value |
| --- | --- |
| Repository | https://github.com/rvinong/Praktisan (branch `main`) |
| Vercel project | `praktisan` (account `rvinong`, Hobby plan) |
| Production URL | https://praktisan.vercel.app (public) |
| Deploys | Every push to `main` deploys to production; other branches get preview URLs (preview URLs require a Vercel login) |
| Not yet configured | Resend variables, firewall rule, custom domain (sections 2 to 5) |

## 1. Choose the account and plan

Vercel's **Hobby plan is for personal, non-commercial use only**. A website for a business such as Praktisan needs either:

- a **Pro** plan on the account that owns the project, or
- the project created under **Praktisan's own Vercel account** (recommended: Praktisan keeps control of its site, domain and billing).

A Hobby account is fine for private preview deployments used to review the site before launch.

## 2. Environment variables

Set these in Vercel → Project → Settings → Environment Variables.

| Name | Environments | Value | Secret |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Production, Preview | Resend API key with **Sending access** only | Yes (mark Sensitive) |
| `ENQUIRY_FROM_EMAIL` | Production, Preview | `Praktisan Website <website@YOUR-DOMAIN>` on a domain verified in Resend | No |
| `ENQUIRY_TO_EMAIL` | Production, Preview | Inbox that receives enquiries (comma-separated for several) | No |
| `NEXT_PUBLIC_SITE_URL` | Production | `https://YOUR-DOMAIN` once the custom domain is live | No |
| `NEXT_PUBLIC_SHOW_UNVERIFIED` | Preview only, optional | `true` to show "To verify" facts on review previews | No |

Never set `NEXT_PUBLIC_SHOW_UNVERIFIED` on Production.
Without `NEXT_PUBLIC_SITE_URL`, the site uses the Vercel production URL automatically.
Without the three Resend variables, the forms show visitors an error and point them to Facebook.

## 3. Resend (form email)

1. Create a Resend account (owned by Praktisan).
2. Domains → Add domain → use a subdomain such as `mail.YOUR-DOMAIN`. Add the DNS records Resend shows (SPF, DKIM, and optionally DMARC) at the domain's DNS host. Wait for "Verified".
3. API Keys → Create → permission **Sending access**, domain: the verified one.
4. Put the key and addresses into Vercel (table above), then redeploy.
5. Test: send an enquiry from the live site and confirm it arrives (check spam the first time).

Resend is also available through the Vercel Marketplace, which can create the account and set `RESEND_API_KEY` automatically.

## 4. Rate-limit rule (Vercel Firewall)

Project → Firewall → Configure → New Rule:

- Name: `Praktisan forms`
- If: `@vercel/firewall`, Rate limit ID `praktisan-forms`
- Rate limit: fixed window, 10 minutes, 10 requests, per IP
- Then: Deny

Save, Review Changes, Publish. Without it, each server instance still limits to 5 sends per 10 minutes, and a warning appears once in the logs.

## 5. Custom domain

1. Buy or choose the domain (for example `praktisan.ph` or `praktisan.com`). Vercel Domains can register it, or keep it with an existing registrar.
2. Vercel → Project → Settings → Domains → Add `YOUR-DOMAIN` and `www.YOUR-DOMAIN`. Choose which one redirects to the other (apex as primary is recommended).
3. At the registrar, add exactly the DNS records Vercel shows for each name (an A record for the apex and a CNAME for `www`), or switch the nameservers to Vercel.
4. Wait for both domains to show "Valid Configuration". Vercel issues HTTPS certificates automatically.
5. Set `NEXT_PUBLIC_SITE_URL=https://YOUR-DOMAIN` for Production and redeploy, so canonical links, the sitemap and share images use the real domain.

## 6. Go-live checklist

- [ ] Praktisan confirms facts in `src/content/site.ts` (address, phone, email, hours) and sets them to `"confirmed"`
- [ ] Map pin and Messenger link added (`mapsEmbedUrl`, `mapsUrl`, `messengerUrl`)
- [ ] Original logo files swapped into `public/brand/`
- [ ] Consent confirmed for photos showing people (`people: true` in `src/content/gallery.ts`)
- [ ] Privacy notice wording approved (`/privacy`)
- [ ] Resend verified and a test enquiry received
- [ ] Firewall rule `praktisan-forms` published
- [ ] Custom domain valid, `NEXT_PUBLIC_SITE_URL` set
- [ ] Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console

## Redeploying

With the CLI, from `praktisan-web/`:

```bash
npx vercel           # preview deployment
npx vercel --prod    # production deployment
```

Connecting a GitHub repository instead makes every push deploy automatically (preview for branches, production for `main`).
