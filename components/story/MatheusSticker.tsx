import Image from 'next/image'
import { poses, type PoseId } from '@/lib/brand'
import styles from './MatheusSticker.module.css'

type MatheusStickerProps = {
  sizes: string
  /** Qual pose do Matheus mostrar. Padrão: a principal (joinha com chave inglesa). */
  pose?: PoseId
  alt?: string
  preload?: boolean
  outline?: boolean
  quality?: number
  className?: string
}

/**
 * Mascote Matheus recortado em PNG transparente.
 * Usa as dimensões reais de cada pose para evitar layout shift e mantém lazy por padrão,
 * exceto na imagem LCP do hero (`preload`). O next/image entrega AVIF/WebP no tamanho de `sizes`.
 */
export function MatheusSticker({ sizes, pose = 'principal', alt = '', preload = false, outline = false, quality, className }: MatheusStickerProps) {
  const p = poses[pose]
  const classes = [styles.sticker, outline ? styles.outline : '', className ?? ''].filter(Boolean).join(' ')

  return (
    <Image
      src={p.src}
      width={p.width}
      height={p.height}
      alt={alt}
      sizes={sizes}
      quality={quality}
      className={classes}
      {...(preload ? { preload: true } : { loading: 'lazy', decoding: 'async' })}
    />
  )
}
