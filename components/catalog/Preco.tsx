import { formatPreco, unidadeLabel } from '@/lib/brand'
import { precoAtual } from '@/lib/cart/pedido'
import type { Produto } from '@/types/content'

type Props = {
  produto: Pick<Produto, 'preco' | 'sobConsulta' | 'promo' | 'unidade'>
  /** Classes do módulo de quem usa: o tamanho da etiqueta muda entre cartão e página. */
  classes: { preco: string; etiqueta: string; unidade?: string; de: string; consulta: string }
  consultaTexto?: string
}

/** Etiqueta de preço, com o preço normal riscado quando há promoção no ar. */
export function Preco({ produto, classes, consultaTexto = 'Sob consulta' }: Props) {
  const { valor, de } = precoAtual(produto)
  if (valor === null) return <p className={classes.consulta}>{consultaTexto}</p>
  const unidade = unidadeLabel[produto.unidade] ?? produto.unidade
  return (
    <p className={classes.preco}>
      {de !== null && (
        <s className={classes.de}>
          <span className="visually-hidden">De </span>
          {formatPreco(de)}
        </s>
      )}
      <span className={classes.etiqueta}>
        {de !== null && <span className="visually-hidden">por </span>}
        {formatPreco(valor)}
      </span>
      <span className={classes.unidade}>/{unidade}</span>
    </p>
  )
}
