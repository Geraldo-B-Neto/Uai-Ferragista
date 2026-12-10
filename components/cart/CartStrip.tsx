'use client'

import Link from 'next/link'
import { formatPreco } from '@/lib/brand'
import { resumo } from '@/lib/cart/pedido'
import { useCarrinho } from '@/lib/cart/store'
import styles from './CartStrip.module.css'

/** Faixa "Ver carrinho" presa acima dos atalhos. Só existe quando há item no carrinho. */
export function CartStrip() {
  const itens = useCarrinho()
  if (itens.length === 0) return null
  const { volumes, total, semPreco } = resumo(itens)
  const valor = total > 0 ? `${formatPreco(total)}${semPreco ? ' +' : ''}` : 'a consultar'

  return (
    <Link href="/carrinho" className={styles.strip} data-cart-strip>
      <span className={styles.qtd} aria-hidden>
        {volumes > 99 ? '99+' : volumes}
      </span>
      <span className={styles.texto}>
        Ver carrinho
        <span className="visually-hidden">
          , {volumes} {volumes === 1 ? 'item' : 'itens'}, total {valor}
        </span>
      </span>
      <span className={styles.valor} aria-hidden>
        {valor}
      </span>
    </Link>
  )
}
