import Link from 'next/link'
import type { Categoria } from '@/types/content'
import { MatheusSticker } from './MatheusSticker'
import styles from './Etapas.module.css'

// Uma textura por capítulo, na ordem da obra. Categorias extras reaproveitam em ciclo.
const MATERIAIS = ['concreto', 'tijolo', 'cano', 'eletrica', 'pincel'] as const

/**
 * Capítulos da obra em tela cheia que se empilham (position: sticky, sem JS).
 * A trena à esquerda se preenche com o scroll: um único scaleY no compositor.
 */
export function Etapas({ categorias }: { categorias: Categoria[] }) {
  const total = categorias.length
  return (
    <section id="etapas" className={styles.etapas} aria-labelledby="etapas-title">
      <div className={`container ${styles.intro}`}>
        <h2 id="etapas-title">Cinco etapas. Uma loja.</h2>
        <p className="lead">Do buraco da fundação à última demão de tinta, o material sai daqui.</p>
      </div>

      <div className={`container ${styles.track}`}>
        <div className={styles.trenaCol} aria-hidden>
          <div className={styles.trena}>
            <span className={styles.marcas} />
            <span className={styles.fill} />
          </div>
        </div>

        <ol className={styles.capitulos}>
          {categorias.map((c, i) => (
            <li key={c._id} className={styles.cap} data-alt={i % 2 === 1 || undefined}>
              <p className={styles.passo}>
                Etapa {i + 1} de {total}
              </p>
              <h3>{c.titulo}</h3>
              {c.etapa && <p className={styles.texto}>{c.etapa}</p>}

              {c.itens && c.itens.length > 0 && (
                <ul className={styles.prateleira} aria-label={`Alguns itens de ${c.titulo}`}>
                  {c.itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <Link href={`/produtos?categoria=${c.slug}`} className={`btn btn-primary ${styles.cta}`}>
                Ver {c.titulo.toLowerCase()}
              </Link>

              <div className={styles.amostra} data-m={MATERIAIS[i % MATERIAIS.length]} aria-hidden />
            </li>
          ))}
        </ol>
      </div>

      <div className={`container ${styles.fecho}`}>
        <div className={styles.fechoMascote} aria-hidden>
          <MatheusSticker pose="nivel" outline sizes="(min-width: 48rem) 144px, 28vw" />
        </div>
        <p className="lead">
          Do alicerce ao acabamento, se bater dúvida na lista da obra, a gente te orienta no balcão.
        </p>
      </div>
    </section>
  )
}
