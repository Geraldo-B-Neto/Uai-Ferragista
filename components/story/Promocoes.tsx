import Link from 'next/link'
import { AddToCart } from '@/components/cart/AddToCart'
import { Preco } from '@/components/catalog/Preco'
import { SanityImage } from '@/components/ui/SanityImage'
import { whatsappLink } from '@/lib/brand'
import { paraCarrinho } from '@/lib/cart/pedido'
import type { Promocao } from '@/types/content'
import styles from './Promocoes.module.css'

const dataCurta = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Sao_Paulo' })

/**
 * Promoções cadastradas no Studio ("Destaque / Promoção"), só as que estão no ar.
 * Prateleira com scroll-snap nativo, sem JS; a única ilha é o botão de carrinho.
 */
export function Promocoes({ promocoes, whatsapp }: { promocoes: Promocao[]; whatsapp: string }) {
  if (promocoes.length === 0) return null
  return (
    <section id="promocoes" className={`section ${styles.promocoes}`} aria-labelledby="promocoes-title">
      <div className={`container ${styles.head}`}>
        <h2 id="promocoes-title">Promoções</h2>
        <p className="lead">Preço bom enquanto durar. Separa no carrinho e manda pra gente.</p>
      </div>
      <ul className={styles.rail}>
        {promocoes.map((promo) => (
          <li key={promo._id} className={styles.slide}>
            <CartaoPromo promo={promo} whatsapp={whatsapp} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function CartaoPromo({ promo, whatsapp }: { promo: Promocao; whatsapp: string }) {
  const { produto, categoria, servico } = promo
  const href = produto ? `/produtos/${produto.slug}` : categoria ? `/produtos?categoria=${categoria.slug}` : null
  const imagem = promo.imagem ?? produto?.imagem

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <SanityImage
          image={imagem ?? undefined}
          alt={promo.imagem?.alt ?? ''}
          fallbackLabel={produto?.categoria.titulo ?? categoria?.titulo ?? 'Promoção'}
          sizes="(min-width: 64rem) 24rem, 80vw"
          className={styles.img}
        />
      </div>
      <h3 className={styles.titulo}>{href ? <Link href={href}>{promo.titulo}</Link> : promo.titulo}</h3>
      {promo.subtitulo && <p className={styles.sub}>{promo.subtitulo}</p>}
      {produto && (
        <Preco
          produto={produto}
          classes={{ preco: styles.preco, etiqueta: styles.etiqueta, unidade: styles.unidade, de: styles.de, consulta: styles.consulta }}
        />
      )}
      {promo.fim && <p className={styles.validade}>Válido até {dataCurta(promo.fim)}</p>}

      <div className={styles.acao}>
        {produto ? (
          <AddToCart produto={paraCarrinho(produto)} />
        ) : categoria ? (
          <Link href={href!} className={`btn btn-ink ${styles.btn}`}>
            Ver {categoria.titulo.toLowerCase()}
          </Link>
        ) : (
          <a
            href={whatsappLink(whatsapp, `Olá! Vi no site a promoção: ${promo.titulo}`)}
            className={`btn btn-ghost ${styles.btn}`}
            target="_blank"
            rel="noopener"
            data-track={`whatsapp:promo-${promo._id}`}
          >
            {servico?.ctaTexto || 'Chamar no WhatsApp'}
          </a>
        )}
      </div>
    </article>
  )
}
