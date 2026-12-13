import type { Metadata } from "next"
import Link from "next/link"

import { PageIntro } from "@/components/site/page-intro"
import { Container, ExternalLink } from "@/components/site/primitives"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Privacy",
  description: "How the Praktisan website handles the details you send through its forms.",
  alternates: { canonical: "/privacy" },
}

/**
 * Describes what this website actually does with form data (Version 1).
 * Praktisan should review the wording before launch; update it if the site
 * starts storing submissions (Version 2) or adds analytics.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy">
        <p>How this website handles the details you send through its forms.</p>
      </PageIntro>
      <Container className="py-14 md:py-20">
        <div className="max-w-prose space-y-8 text-[1.0625rem] [&_h2]:text-display-md [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
          <section>
            <h2>What we collect</h2>
            <p>
              Only what you type into the enquiry or event interest form: your name, mobile number, optional email,
              number of players, preferred date and time, and your message. For events, also your interest, division,
              partner or team, and home club if you give them.
            </p>
          </section>
          <section>
            <h2>How we use it</h2>
            <p>
              Your details are used only to reply to your message or to arrange your place at an event. They are not
              sold, shared for marketing, or added to a mailing list.
            </p>
          </section>
          <section>
            <h2>Where it goes</h2>
            <ul>
              <li>The website does not keep a copy. Each form is sent once, by email, to Praktisan.</li>
              <li>
                Emails are delivered by Resend, an email service. It processes the message to deliver it, under its own
                privacy terms.
              </li>
              <li>
                The site is hosted on Vercel. Like any web host, it handles technical request data such as IP addresses to
                serve pages and block abuse.
              </li>
              <li>
                To stop spam, the website briefly remembers a scrambled form of your connection address. It is not stored
                and is cleared within minutes.
              </li>
            </ul>
          </section>
          <section>
            <h2>Your choices</h2>
            <p>
              Under the Data Privacy Act of 2012 (Republic Act No. 10173), you can ask Praktisan what personal data it
              holds about you, and ask for it to be corrected or deleted. Contact Praktisan through{" "}
              <ExternalLink href={site.facebookUrl} className="font-semibold text-purple underline underline-offset-4">
                its Facebook page
              </ExternalLink>
              .
            </p>
          </section>
          <section>
            <h2>Cookies</h2>
            <p>This website does not use advertising or tracking cookies.</p>
          </section>
          <p className="text-muted-foreground">
            Questions about this notice? <Link href="/visit#enquire" className="font-semibold text-purple underline underline-offset-4">Send an enquiry</Link>.
          </p>
        </div>
      </Container>
    </>
  )
}
