import type { Metadata, Viewport } from "next"
import { Big_Shoulders, Figtree } from "next/font/google"

import { QuickContactBar } from "@/components/site/quick-contact-bar"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { site } from "@/content/site"
import { isIndexable, siteUrl } from "@/lib/site-url"
import "./globals.css"

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
})

/* Condensed display face, echoing the heavy lettering of the Praktisan badge */
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
  // No metric overrides exist for this family; use a condensed system fallback instead
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "Roboto Condensed", "sans-serif"],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Praktisan | Pickleball court in Calbayog",
    template: "%s | Praktisan",
  },
  description: site.description,
  applicationName: "Praktisan",
  openGraph: {
    siteName: "Praktisan",
    locale: "en_PH",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: isIndexable ? undefined : { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#22083f",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} ${bigShoulders.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-night px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <QuickContactBar />
      </body>
    </html>
  )
}
