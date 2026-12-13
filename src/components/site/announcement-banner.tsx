import Link from "next/link"

import { Container } from "@/components/site/primitives"
import { announcement } from "@/content/announcement"

/** Slim notice above the home hero. Renders nothing when no announcement is set. */
export function AnnouncementBanner() {
  if (!announcement) return null
  return (
    <div className="bg-lilac text-ink">
      <Container>
        <p className="py-2.5 text-center text-sm font-medium">
        {announcement.text}
        {announcement.href && (
          <>
            {" "}
            <Link href={announcement.href} className="font-semibold text-purple underline underline-offset-4">
              {announcement.linkLabel ?? "Details"}
            </Link>
          </>
        )}
        </p>
      </Container>
    </div>
  )
}
