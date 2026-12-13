import type { StaticImageData } from "next/image"

/**
 * Keeps only src and size from a static image import. No page uses blur
 * placeholders, and the full import data (blurDataURL) would otherwise be
 * sent to the browser with every image.
 */
export const bare = ({ src, width, height }: StaticImageData): StaticImageData => ({ src, width, height })
