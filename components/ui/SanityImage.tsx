import { sanityImageUrl } from '@/lib/sanity/image'
import type { SanityImage as SanityImageType } from '@/types/content'
import styles from './SanityImage.module.css'

type Props = {
  image?: SanityImageType
  alt?: string
  sizes: string
  /** Imagem LCP: carrega cedo, sem lazy. */
  preload?: boolean
  className?: string
  /** Texto exibido no placeholder quando não há imagem. */
  fallbackLabel?: string
}

const WIDTHS = [320, 480, 640, 828, 1080, 1280, 1600]

/**
 * Server Component: gera o srcset da CDN do Sanity (AVIF/WebP via auto=format)
 * e manda um <img> nativo. Zero JavaScript no cliente.
 * O LQIP vira fundo borrado até a imagem chegar, e width/height evitam layout shift.
 */
export function SanityImage({ image, alt, sizes, preload, className, fallbackLabel }: Props) {
  const src = image ? sanityImageUrl(image, 828) : null
  if (!image || !src) {
    return (
      <div className={`${styles.placeholder} ${className ?? ''}`} role="img" aria-label={alt ?? fallbackLabel ?? ''}>
        <span aria-hidden>{fallbackLabel ?? alt}</span>
      </div>
    )
  }
  const dims = image.asset?.metadata?.dimensions
  const lqip = image.asset?.metadata?.lqip
  const srcSet = WIDTHS.filter((w) => !dims || w <= dims.width * 1.1)
    .map((w) => `${sanityImageUrl(image, w)} ${w}w`)
    .join(', ')

  return (
    <img
      className={`${styles.img} ${className ?? ''}`}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={image.alt ?? alt ?? ''}
      width={dims?.width ?? 1200}
      height={dims?.height ?? 900}
      loading={preload ? 'eager' : 'lazy'}
      fetchPriority={preload ? 'high' : 'auto'}
      decoding="async"
      style={lqip ? { backgroundImage: `url(${lqip})` } : undefined}
    />
  )
}
