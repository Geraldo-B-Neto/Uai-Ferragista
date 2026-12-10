'use client'

import { adicionar, definirQtd, useCarrinho } from '@/lib/cart/store'
import { QTD_MAX, type ProdutoCarrinho } from '@/lib/cart/pedido'
import { track } from '@/lib/track'
import styles from './AddToCart.module.css'

type Props = {
  produto: ProdutoCarrinho
  /** card: botão compacto do catálogo. pagina: CTA principal da página do produto. */
  variante?: 'card' | 'pagina'
}

/** Ilha mínima: "Adicionar" vira um seletor de quantidade quando o item já está no carrinho. */
export function AddToCart({ produto, variante = 'card' }: Props) {
  const item = useCarrinho().find((i) => i.id === produto.id)
  const pagina = variante === 'pagina'

  if (!item) {
    return (
      <button
        type="button"
        className={pagina ? `btn btn-primary ${styles.cheio}` : styles.add}
        onClick={() => {
          adicionar(produto)
          track('cta', `carrinho:${produto.slug}`)
        }}
      >
        {pagina ? 'Adicionar ao carrinho' : 'Adicionar'}
        <span className="visually-hidden"> {produto.nome}</span>
      </button>
    )
  }

  // O "Ver carrinho" fica na faixa presa acima dos atalhos.
  return <Stepper nome={produto.nome} qtd={item.qtd} onChange={(n) => definirQtd(produto.id, n)} grande={pagina} />
}

type StepperProps = { nome: string; qtd: number; onChange: (n: number) => void; grande?: boolean }

export function Stepper({ nome, qtd, onChange, grande }: StepperProps) {
  return (
    <div className={`${styles.stepper} ${grande ? styles.grande : ''}`} role="group" aria-label={`Quantidade de ${nome}`}>
      <button type="button" onClick={() => onChange(qtd - 1)} aria-label={qtd === 1 ? `Tirar ${nome} do carrinho` : 'Diminuir'}>
        {qtd === 1 ? <Lixeira /> : '−'}
      </button>
      <output aria-live="polite" aria-label={`${qtd} no carrinho`}>
        {qtd}
      </output>
      <button type="button" onClick={() => onChange(qtd + 1)} aria-label="Aumentar" disabled={qtd >= QTD_MAX}>
        +
      </button>
    </div>
  )
}

function Lixeira() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M4 7h16M10 7V4h4v3M6.5 7l1 13h9l1-13" />
    </svg>
  )
}
