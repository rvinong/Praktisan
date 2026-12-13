import type { StaticImageData } from "next/image"

import { bare } from "@/lib/images"

import buildingNipaHut from "../../public/photos/building-nipa-hut.jpg"
import celebrationCake from "../../public/photos/celebration-cake.jpg"
import communityFood from "../../public/photos/community-food.jpg"
import communityTable1 from "../../public/photos/community-table-1.jpg"
import communityTable2 from "../../public/photos/community-table-2.jpg"
import courtDaylight from "../../public/photos/court-daylight.jpg"
import courtFromShelterNight from "../../public/photos/court-from-shelter-night.jpg"
import courtWordmark from "../../public/photos/court-wordmark.jpg"
import coveredSeating from "../../public/photos/covered-seating.jpg"
import entranceSign from "../../public/photos/entrance-sign.jpg"
import gateAndHut from "../../public/photos/gate-and-hut.jpg"
import nightCourtside from "../../public/photos/night-courtside.jpg"
import nightPlayFloodlights from "../../public/photos/night-play-floodlights.jpg"
import nightPlayLights from "../../public/photos/night-play-lights.jpg"
import nipaHut from "../../public/photos/nipa-hut.jpg"
import playersAtNetNight from "../../public/photos/players-at-net-night.jpg"
import playersCheerNight from "../../public/photos/players-cheer-night.jpg"
import playersGroupNight from "../../public/photos/players-group-night.jpg"

/**
 * Genuine Praktisan photos, taken from the official Facebook page (2026-12-13).
 * Excluded on purpose: a third-party quote graphic, the cover image,
 * and a photo of children (needs guardian consent).
 * Photos showing identifiable players still need Praktisan's confirmation
 * that the people pictured agree to appear on the website.
 */

export type Album = "court" | "play" | "community"

export const albums: { id: Album; label: string }[] = [
  { id: "court", label: "The court" },
  { id: "play", label: "Play" },
  { id: "community", label: "Community" },
]

export type Photo = {
  id: string
  src: StaticImageData
  alt: string
  album: Album
  /** Shows identifiable people: needs consent confirmation before launch. */
  people?: boolean
}

export const photos: Photo[] = [
  { id: "court-daylight", src: bare(courtDaylight), album: "court", alt: "The Praktisan court in daylight, painted purple with a teal non-volley zone, seen from one baseline" },
  { id: "players-cheer-night", src: bare(playersCheerNight), album: "community", people: true, alt: "Six players cheering at the net with their paddles raised, on the court at night" },
  { id: "covered-seating", src: bare(coveredSeating), album: "court", alt: "Covered seating area with a long table and chairs, looking out onto the court" },
  { id: "night-play-floodlights", src: bare(nightPlayFloodlights), album: "play", people: true, alt: "A player on court under the floodlights in the evening" },
  { id: "entrance-sign", src: bare(entranceSign), album: "court", alt: "Purple Praktisan sign on the bamboo fence at the entrance" },
  { id: "players-group-night", src: bare(playersGroupNight), album: "community", people: true, alt: "A group of players posing together at the net on the purple and blue court at night" },
  { id: "court-from-shelter-night", src: bare(courtFromShelterNight), album: "play", people: true, alt: "Evening game seen from under the covered shelter beside the court" },
  { id: "nipa-hut", src: bare(nipaHut), album: "court", alt: "Bamboo nipa hut with benches and a table near the court" },
  { id: "night-play-lights", src: bare(nightPlayLights), album: "play", people: true, alt: "A player on the baseline under the court lights in the evening" },
  { id: "community-table-1", src: bare(communityTable1), album: "community", people: true, alt: "Players sharing snacks at a table beside the court" },
  { id: "court-wordmark", src: bare(courtWordmark), album: "court", alt: "The Praktisan wordmark painted on the blue court surface" },
  { id: "players-at-net-night", src: bare(playersAtNetNight), album: "community", people: true, alt: "Players gathered along the net at night, paddles in hand" },
  { id: "night-courtside", src: bare(nightCourtside), album: "play", people: true, alt: "Watching a game from the grass beside the lit court" },
  { id: "community-table-2", src: bare(communityTable2), album: "community", people: true, alt: "Friends seated around a courtside table at night with food and drinks" },
  { id: "gate-and-hut", src: bare(gateAndHut), album: "court", alt: "Path past a nipa hut to the green gate at the side of the venue" },
  { id: "community-food", src: bare(communityFood), album: "community", people: true, alt: "Players serving food at a courtside table" },
  { id: "building-nipa-hut", src: bare(buildingNipaHut), album: "court", people: true, alt: "Building the bamboo seating inside a nipa hut at the venue" },
  { id: "celebration-cake", src: bare(celebrationCake), album: "community", alt: "Purple cake decorated with the words Praktisan Pickleball Court" },
]

export function photo(id: string): Photo {
  const found = photos.find((p) => p.id === id)
  if (!found) throw new Error(`Unknown photo: ${id}`)
  return found
}
