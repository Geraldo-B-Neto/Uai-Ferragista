import { SanityImage } from '@/components/ui/SanityImage'
import type { CapituloHistoria } from '@/types/content'
import { MatheusSticker } from './MatheusSticker'
import { SectionIcon } from './SectionIcon'
import styles from './Sobre.module.css'

export function Sobre({ capitulos }: { capitulos: CapituloHistoria[] }) {
  return (
    <section id="sobre" className={`section ${styles.sobre}`} aria-labelledby="sobre-title">
      <div className="container">
        <div className={styles.head}>
          <div className={styles.headCopy}>
            <SectionIcon id="sobre" />
            <h2 id="sobre-title" className={styles.title}>
              Tijolo por tijolo.
            </h2>
          </div>
          <div className={styles.mascote} aria-hidden>
            <MatheusSticker pose="trena" sizes="(min-width: 56rem) 176px, 28vw" />
          </div>
        </div>
        <ol className={styles.linha}>
          {capitulos.map((c) => (
            <li key={c._id} className={styles.cap}>
              {c.ano && c.ano !== '—' && <span className={styles.ano}>{c.ano}</span>}
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
              {c.midia?.asset && (
                <SanityImage
                  image={c.midia}
                  alt={c.titulo}
                  sizes="(min-width: 56rem) 40rem, 92vw"
                  className={styles.midia}
                />
              )}
              {c.fraseMatheus && (
                <div className={styles.fraseWrap}>
                  <span className={styles.fraseAvatar} aria-hidden>
                    <MatheusSticker sizes="44px" />
                  </span>
                  <p className={styles.frase}>“{c.fraseMatheus}” — Matheus</p>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
