// Regras do carrinho que valem no servidor e no cliente: tipos, totais e o texto do WhatsApp.
// O site NÃO cobra nada. A forma de pagamento só é informada na mensagem.
import { formatPreco, unidadeLabel } from '@/lib/brand'
import type { Produto, Unidade } from '@/types/content'

export const FORMAS_PAGAMENTO_PADRAO = ['Pix', 'Dinheiro', 'Cartão de débito', 'Cartão de crédito']
export const QTD_MAX = 999

export type ItemCarrinho = {
  id: string
  slug: string
  nome: string
  unidade: Unidade
  /** null = preço sob consulta, combinado no WhatsApp. */
  preco: number | null
  /** Preço com promoção do Studio aplicada. */
  promo?: boolean
  disponivel: boolean
  qtd: number
}

/** O que o botão "Adicionar" precisa saber do produto. */
export type ProdutoCarrinho = Omit<ItemCarrinho, 'qtd'>

type ProdutoBase = Pick<Produto, '_id' | 'slug' | 'nome' | 'unidade' | 'preco' | 'sobConsulta' | 'disponivel' | 'promo'>

/**
 * Preço que vale agora. Promoção no ar ganha do preço normal (mesmo de item "sob consulta");
 * `de` é o preço normal, só quando dá pra mostrar riscado.
 */
export function precoAtual(p: Pick<Produto, 'preco' | 'sobConsulta' | 'promo'>) {
  const normal = !p.sobConsulta && typeof p.preco === 'number' ? p.preco : null
  if (p.promo && typeof p.promo.preco === 'number') {
    return { valor: p.promo.preco, de: normal !== null && normal > p.promo.preco ? normal : null, promo: true }
  }
  return { valor: normal, de: null, promo: false }
}

export function paraCarrinho(p: ProdutoBase): ProdutoCarrinho {
  const { valor, promo } = precoAtual(p)
  return { id: p._id, slug: p.slug, nome: p.nome, unidade: p.unidade, preco: valor, promo, disponivel: p.disponivel }
}

export function resumo(itens: ItemCarrinho[]) {
  let total = 0
  let volumes = 0
  let semPreco = 0
  for (const i of itens) {
    volumes += i.qtd
    if (i.preco === null) semPreco++
    else total += i.preco * i.qtd
  }
  return { linhas: itens.length, volumes, total, semPreco }
}

export type DadosPedido = {
  nome: string
  recebimento: 'retirada' | 'entrega'
  endereco?: string
  bairro?: string
  pagamento: string
  troco?: string
  obs?: string
}

export const ehDinheiro = (forma: string) => /dinheiro/i.test(forma)

export function mensagemPedido(itens: ItemCarrinho[], d: DadosPedido) {
  const { total, semPreco } = resumo(itens)
  const linhas = itens.map((i) => {
    const un = i.unidade === 'un' ? '' : ` (${unidadeLabel[i.unidade] ?? i.unidade})`
    const valor = i.preco === null ? 'preço a consultar' : formatPreco(i.preco * i.qtd)
    const encomenda = i.disponivel ? '' : ', sob encomenda'
    const promo = i.promo && i.preco !== null ? ' (promoção)' : ''
    return `• ${i.qtd}× ${i.nome}${un}${encomenda} — ${valor}${promo}`
  })

  const totalTxt =
    total > 0
      ? `*Total estimado:* ${formatPreco(total)}${semPreco ? ` + ${semPreco === 1 ? '1 item' : `${semPreco} itens`} a consultar` : ''}`
      : '*Total:* a consultar'

  const recebimento =
    d.recebimento === 'entrega'
      ? `Entrega na obra: ${[d.endereco, d.bairro].filter(Boolean).join(', ')}`
      : 'Retiro na loja'

  return [
    'Olá, Uai Ferragista! Quero fazer este pedido:',
    '',
    ...linhas,
    '',
    totalTxt,
    '',
    `*Nome:* ${d.nome}`,
    `*Recebimento:* ${recebimento}`,
    `*Pagamento:* ${d.pagamento}${d.troco && ehDinheiro(d.pagamento) ? ` (troco para ${d.troco})` : ''}`,
    d.obs ? `*Obs.:* ${d.obs}` : null,
    '',
    'Pedido montado pelo site. Aguardo a confirmação dos valores e do pagamento por aqui.',
  ]
    .filter((l) => l !== null)
    .join('\n')
}
