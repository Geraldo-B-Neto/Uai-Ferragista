import type { Produto } from '@/types/content'
import { ProductCard } from './ProductCard'
import styles from './CatalogGrid.module.css'

type Props = { produtos: Produto[]; whatsapp: string }

export function CatalogGrid({ produtos, whatsapp }: Props) {
  if (produtos.length === 0) {
    return (
      <p className={styles.empty}>
        Não achamos esse item no catálogo. Chama a gente no WhatsApp que a gente procura pra você.
      </p>
    )
  }
  return (
    <ul className={styles.grid}>
      {produtos.map((p) => (
        <li key={p._id} className={styles.item}>
          <ProductCard produto={p} whatsapp={whatsapp} />
        </li>
      ))}
    </ul>
  )
}
