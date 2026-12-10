import Link from 'next/link'
import { SanityImage } from '@/components/ui/SanityImage'
import { AddToCart } from '@/components/cart/AddToCart'
import { paraCarrinho } from '@/lib/cart/pedido'
import type { Produto } from '@/types/content'
import { Preco } from './Preco'
import styles from './ProductCard.module.css'

type Props = { produto: Produto }

/** Foto, nome, preço e uma ação. Nada além disso. */
export function ProductCard({ produto }: Props) {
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
        <Preco
          produto={produto}
          classes={{ preco: styles.preco, etiqueta: styles.etiqueta, unidade: styles.unidade, de: styles.de, consulta: styles.consulta }}
        />
        {!produto.disponivel && <p className={styles.status}>Sob encomenda</p>}
      </div>
      {/* Única ilha de JS do cartão. */}
      <AddToCart produto={paraCarrinho(produto)} />
    </article>
  )
}
