import Link from 'next/link'
import type { Categoria } from '@/types/content'
import styles from './FilterChips.module.css'

type Props = { categorias: Categoria[]; ativa: string; busca: string }

function href(categoria: string, busca: string) {
  const params = new URLSearchParams()
  if (categoria) params.set('categoria', categoria)
  if (busca) params.set('q', busca)
  const qs = params.toString()
  return qs ? `/produtos?${qs}` : '/produtos'
}

/** Filtros como links: zero JS, estado na URL, botão voltar funciona. */
export function FilterChips({ categorias, ativa, busca }: Props) {
  const itens = [{ slug: '', titulo: 'Tudo' }, ...categorias]
  return (
    <nav aria-label="Categorias" className={styles.wrap}>
      <ul className={styles.list}>
        {itens.map((c) => (
          <li key={c.slug || 'tudo'}>
            <Link
              href={href(c.slug, busca)}
              scroll={false}
              className={styles.chip}
              aria-current={ativa === c.slug ? 'page' : undefined}
            >
              {c.titulo}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
