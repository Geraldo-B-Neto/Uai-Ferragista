import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from 'next-sanity'
import { AddToCart } from '@/components/cart/AddToCart'
import { CatalogGrid } from '@/components/catalog/CatalogGrid'
import { ProductGallery } from '@/components/catalog/ProductGallery'
import { Preco } from '@/components/catalog/Preco'
import { whatsappLink } from '@/lib/brand'
import { paraCarrinho } from '@/lib/cart/pedido'
import { sanityImageUrl } from '@/lib/sanity/image'
import { getConfigLoja, getProdutoDetalhe, getProdutoSlugs } from '@/lib/sanity/data'
import styles from './produto.module.css'

type Props = { params: Promise<{ slug: string }> }

// Produtos publicados depois do build são gerados na primeira visita e ficam em cache.
export const dynamicParams = true

export async function generateStaticParams() {
  const slugs = await getProdutoSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const produto = await getProdutoDetalhe((await params).slug)
  if (!produto) return {}
  const og = produto.imagem ? sanityImageUrl(produto.imagem, 1200) : null
  return {
    title: produto.nome,
    description: produto.descricaoCurta,
    openGraph: og ? { images: [og] } : undefined,
  }
}

export default async function ProdutoPage({ params }: Props) {
  const { slug } = await params
  const [produto, config] = await Promise.all([getProdutoDetalhe(slug), getConfigLoja()])
  if (!produto) notFound()

  const validade = produto.promo?.fim
    ? new Date(produto.promo.fim).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Sao_Paulo' })
    : null

  return (
    <article className={`container ${styles.page}`}>
      <nav aria-label="Trilha" className={styles.crumbs}>
        <Link href="/produtos">Produtos</Link> /{' '}
        <Link href={`/produtos?categoria=${produto.categoria.slug}`}>{produto.categoria.titulo}</Link>
      </nav>

      <ProductGallery imagens={produto.imagens} nome={produto.nome} categoria={produto.categoria.titulo} />

      <div className={styles.info}>
        <h1>{produto.nome}</h1>
        {produto.marca && <p className={styles.marca}>{produto.marca}</p>}
        {produto.descricaoCurta && <p>{produto.descricaoCurta}</p>}
        <Preco
          produto={produto}
          classes={{ preco: styles.price, etiqueta: styles.etiqueta, de: styles.de, consulta: styles.consulta }}
          consultaTexto="Preço sob consulta"
        />
        {produto.promo && <p className={styles.promo}>Preço de promoção{validade ? ` até ${validade}` : ''}.</p>}
        <p className={styles.status}>{produto.disponivel ? 'Disponível na loja' : 'Sob encomenda'}</p>
        <a
          className={styles.duvida}
          href={whatsappLink(config.whatsapp, `Olá! Tenho uma dúvida sobre: ${produto.nome}`)}
          target="_blank"
          rel="noopener"
          data-track={`whatsapp:${produto.slug}`}
        >
          Tirar dúvida no WhatsApp
        </a>
      </div>

      {Boolean(produto.descricao?.length || produto.especificacoes?.length) && (
        <div className={styles.detalhes}>
          {produto.descricao && produto.descricao.length > 0 && (
            <section aria-labelledby="sobre-produto" className={styles.texto}>
              <h2 id="sobre-produto" className={styles.subtitulo}>
                Sobre o produto
              </h2>
              <PortableText value={produto.descricao} />
            </section>
          )}
          {produto.especificacoes && produto.especificacoes.length > 0 && (
            <section aria-labelledby="specs">
              <h2 id="specs" className={styles.subtitulo}>
                Especificações
              </h2>
              <dl className={styles.specs}>
                {produto.especificacoes.map((e, i) => (
                  <div key={e._key ?? i}>
                    <dt>{e.rotulo}</dt>
                    <dd>{e.valor}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      )}

      {/* CTA preso acima da barra de atalhos: zona do polegar. */}
      <div className={styles.sticky}>
        <AddToCart produto={paraCarrinho(produto)} variante="pagina" />
      </div>

      {produto.relacionados.length > 0 && (
        <section aria-labelledby="relacionados" className={styles.relacionados}>
          <h2 id="relacionados" className={styles.relTitulo}>
            Mais de {produto.categoria.titulo.toLowerCase()}
          </h2>
          <CatalogGrid produtos={produto.relacionados} />
        </section>
      )}
    </article>
  )
}
