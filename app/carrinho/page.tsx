import type { Metadata } from 'next'
import Link from 'next/link'
import { Checkout } from '@/components/cart/Checkout'
import { FORMAS_PAGAMENTO_PADRAO } from '@/lib/cart/pedido'
import { getConfigLoja } from '@/lib/sanity/data'
import styles from './carrinho.module.css'

export const metadata: Metadata = {
  title: 'Carrinho',
  description: 'Monte seu pedido e mande pelo WhatsApp. O pagamento é combinado direto com a loja.',
  robots: { index: false },
}

export default async function CarrinhoPage() {
  const config = await getConfigLoja()
  const formas = config.formasPagamento?.length ? config.formasPagamento : FORMAS_PAGAMENTO_PADRAO

  return (
    <div className={`container ${styles.page}`}>
      <Link href="/produtos" className={styles.voltar}>
        Continuar comprando
      </Link>
      <header className={styles.head}>
        <h1>Seu pedido</h1>
        <p className="lead">Confere os itens, escolhe como vai pagar e manda pra gente no WhatsApp.</p>
      </header>
      <Checkout whatsapp={config.whatsapp} formas={formas} taxaEntrega={config.entrega?.taxa} />
    </div>
  )
}
