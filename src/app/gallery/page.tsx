import type { Metadata } from "next"

import { GalleryGrid } from "@/components/site/gallery-grid"
import { PageIntro } from "@/components/site/page-intro"
import { Container, FacebookButton } from "@/components/site/primitives"
import { albums, photos } from "@/content/gallery"

export const metadata: Metadata = {
  title: "Gallery",
  alternates: { canonical: "/gallery" },
  description: "Photos of the Praktisan pickleball court in Calbayog, evening games and the community.",
}

export default function GalleryPage() {
  return (
    <>
      <PageIntro title="Gallery">
        <p>The court, the games and the people of Praktisan.</p>
      </PageIntro>
      <section aria-label="Photos" className="py-12 md:py-16">
        <Container>
          <GalleryGrid photos={photos} albums={albums} />
          <div className="mt-12 flex flex-col items-start gap-3 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground">More photos and updates are posted on Facebook.</p>
            <FacebookButton>See more on Facebook</FacebookButton>
          </div>
        </Container>
      </section>
    </>
  )
}
