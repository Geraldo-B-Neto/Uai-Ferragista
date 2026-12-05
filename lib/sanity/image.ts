import { createImageUrlBuilder } from '@sanity/image-url'
import type { SanityImage } from '@/types/content'
import { dataset, isSanityConfigured, projectId } from './env'

const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null

/** URL da CDN do Sanity no formato ideal (AVIF/WebP) e na largura pedida. */
export function sanityImageUrl(image: SanityImage, width: number, quality = 75) {
  if (!builder || !image.asset?._id) return null
  return builder.image(image).width(width).quality(quality).auto('format').fit('max').url()
}
