import Link from 'next/link'
import { ProductCard } from '@/components/catalog/ProductCard'
import type { Produto } from '@/types/content'
import { MatheusSticker } from './MatheusSticker'
import { SectionIcon } from './SectionIcon'
import styles from './Destaques.module.css'

/** Prateleira horizontal com scroll-snap nativo: sem biblioteca, sem JS. */
export function Destaques({ produtos, whatsapp }: { produtos: Produto[]; whatsapp: string }) {
  return (
    <section id="produtos" className={`section ${styles.destaques}`} aria-labelledby="destaques-title">
      <div className={`container ${styles.head}`}>
        <div className={styles.headCopy}>
          <SectionIcon id="produtos" />
          <h2 id="destaques-title">Mais pedidos</h2>
          <p className="lead">O que mais sai do balcão nesta semana.</p>
        </div>
        <div className={styles.mascote} aria-hidden>
          <MatheusSticker pose="martelo" sizes="(min-width: 48rem) 168px, 26vw" />
        </div>
      </div>
      <ul className={styles.rail}>
        {produtos.map((p) => (
          <li key={p._id} className={styles.slide}>
            <ProductCard produto={p} whatsapp={whatsapp} />
          </li>
        ))}
      </ul>
      <div className="container">
        <Link href="/produtos" className="link-strong">
          Ver o catálogo completo
        </Link>
      </div>
    </section>
  )
}
