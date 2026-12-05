import Link from 'next/link'
import { SanityImage } from '@/components/ui/SanityImage'
import { formatPreco, unidadeLabel, whatsappLink } from '@/lib/brand'
import type { Produto } from '@/types/content'
import styles from './ProductCard.module.css'

type Props = { produto: Produto; whatsapp: string }

/** Foto, nome, preço e uma ação. Nada além disso. */
export function ProductCard({ produto, whatsapp }: Props) {
  const temPreco = !produto.sobConsulta && typeof produto.preco === 'number'
  const unidade = unidadeLabel[produto.unidade] ?? produto.unidade
  return (
    <article className={styles.card}>
      <Link href={`/produtos/${produto.slug}`} className={styles.media} data-track={`produto:${produto.slug}`} tabIndex={-1} aria-hidden>
        <SanityImage
          image={produto.imagem}
          alt=""
          fallbackLabel={produto.categoria.titulo}
          sizes="(min-width: 64rem) 22vw, (min-width: 40rem) 30vw, 46vw"
          className={styles.img}
        />
      </Link>
      <h3 className={styles.nome}>
        <Link href={`/produtos/${produto.slug}`}>{produto.nome}</Link>
      </h3>
      <div className={styles.rodape}>
        {temPreco ? (
          <p className={styles.preco}>
            <span className={styles.etiqueta}>{formatPreco(produto.preco!)}</span>
            <span className={styles.unidade}>/{unidade}</span>
          </p>
        ) : (
          <p className={styles.consulta}>Sob consulta</p>
        )}
        <a
          className={styles.orcar}
          href={whatsappLink(whatsapp, `Olá! Quero um orçamento de: ${produto.nome}`)}
          target="_blank"
          rel="noopener"
          aria-label={`Pedir orçamento de ${produto.nome} no WhatsApp`}
          data-track={`whatsapp:${produto.slug}`}
        >
          Orçar
        </a>
      </div>
      {!produto.disponivel && <p className={styles.status}>Sob encomenda</p>}
    </article>
  )
}
