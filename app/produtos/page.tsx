import type { Metadata } from 'next'
import Link from 'next/link'
import { CatalogGrid } from '@/components/catalog/CatalogGrid'
import { FilterChips } from '@/components/catalog/FilterChips'
import { getCategorias, getConfigLoja, getProdutos } from '@/lib/sanity/data'
import styles from './produtos.module.css'

export const metadata: Metadata = {
  title: 'Produtos',
  description: 'Catálogo de material de construção, ferragens, hidráulica, elétrica e acabamento.',
}

type Props = { searchParams: Promise<{ categoria?: string; q?: string }> }

export default async function ProdutosPage({ searchParams }: Props) {
  const { categoria = '', q = '' } = await searchParams
  const busca = q.slice(0, 60)
  const [categorias, produtos, config] = await Promise.all([getCategorias(), getProdutos(categoria, busca), getConfigLoja()])
  const ativa = categorias.find((c) => c.slug === categoria)

  return (
    <div className={`container ${styles.page}`}>
      <Link href="/" className={styles.voltar}>
        Uai Ferragista
      </Link>
      <header className={styles.head}>
        <h1>{ativa ? ativa.titulo : 'Catálogo'}</h1>
      </header>

      {/* Busca por GET: funciona sem JS e mantém o estado na URL. */}
      <form action="/produtos" role="search" className={styles.search}>
        {categoria && <input type="hidden" name="categoria" value={categoria} />}
        <label htmlFor="busca" className="visually-hidden">
          Buscar produto
        </label>
        <input id="busca" name="q" type="search" defaultValue={busca} placeholder="Buscar: cimento, tubo, tinta…" enterKeyHint="search" />
        <button type="submit" className="btn btn-ink">
          Buscar
        </button>
      </form>

      <FilterChips categorias={categorias} ativa={categoria} busca={busca} />

      <p className={styles.count} aria-live="polite">
        {produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}
      </p>
      <CatalogGrid produtos={produtos} whatsapp={config.whatsapp} />
    </div>
  )
}
