import { SanityImage } from '@/components/ui/SanityImage'
import type { SanityImage as SanityImageType } from '@/types/content'
import styles from './ProductGallery.module.css'

type Props = { imagens: SanityImageType[]; nome: string; categoria: string }

/**
 * Galeria com scroll-snap nativo: deslizar com o dedo, sem biblioteca e sem JS.
 * Só a primeira foto carrega cedo; as outras são lazy.
 */
export function ProductGallery({ imagens, nome, categoria }: Props) {
  if (imagens.length <= 1) {
    return (
      <SanityImage
        image={imagens[0]}
        alt={nome}
        fallbackLabel={categoria}
        sizes="(min-width: 56rem) 50vw, 100vw"
        preload
        className={styles.foto}
      />
    )
  }
  return (
    <div className={styles.wrap}>
      <ul className={styles.trilho} aria-label={`Fotos de ${nome}`}>
        {imagens.map((img, i) => (
          <li key={img.asset?._id ?? i} className={styles.slide}>
            <SanityImage
              image={img}
              alt={img.alt ?? `${nome}, foto ${i + 1}`}
              sizes="(min-width: 56rem) 50vw, 100vw"
              preload={i === 0}
              className={styles.foto}
            />
          </li>
        ))}
      </ul>
      <p className={styles.dica} aria-hidden>
        {imagens.length} fotos. Deslize para ver.
      </p>
    </div>
  )
}
