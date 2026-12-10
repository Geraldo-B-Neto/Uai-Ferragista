import 'server-only'
import type { CapituloHistoria, Categoria, ConfigLoja, Produto, ProdutoDetalhe, ProdutoPreco, Promocao } from '@/types/content'
import { fetchContent } from './client'
import { isSanityConfigured } from './env'
import * as q from './queries'
import * as demo from './fallback'

export const getCategorias = () =>
  fetchContent<Categoria[]>({ query: q.categoriasQuery, tags: ['sanity:categoria'], fallback: () => demo.categoriasDemo })

export const getEtapas = () =>
  fetchContent<Categoria[]>({
    query: q.etapasQuery,
    tags: ['sanity:categoria', 'sanity:produto'],
    fallback: () =>
      demo.categoriasDemo.map((c) => ({
        ...c,
        itens: demo.produtosDemo.filter((p) => p.categoria.slug === c.slug).slice(0, 3).map((p) => p.nome),
      })),
  })

export const getProdutos = (categoria = '', busca = '') =>
  fetchContent<Produto[]>({
    query: q.produtosQuery,
    params: { categoria, q: busca },
    tags: ['sanity:produto', 'sanity:categoria', 'sanity:destaque'],
    fallback: () => demo.filtrarProdutosDemo(categoria, busca),
  })

export const getDestaques = () =>
  fetchContent<Produto[]>({
    query: q.destaquesQuery,
    tags: ['sanity:produto', 'sanity:destaque'],
    fallback: () => demo.produtosDemo.filter((p) => p.destaque),
  })

export const getProduto = (slug: string) =>
  fetchContent<Produto | null>({
    query: q.produtoPorSlugQuery,
    params: { slug },
    tags: ['sanity:produto', 'sanity:destaque'],
    fallback: () => demo.produtosDemo.find((p) => p.slug === slug) ?? null,
  })

export const getProdutoDetalhe = (slug: string) =>
  fetchContent<ProdutoDetalhe | null>({
    query: q.produtoDetalheQuery,
    params: { slug },
    tags: ['sanity:produto', 'sanity:categoria', 'sanity:destaque'],
    fallback: () => demo.produtoDetalheDemo(slug),
  })

export const getProdutoSlugs = () =>
  fetchContent<string[]>({
    query: q.produtoSlugsQuery,
    tags: ['sanity:produto'],
    fallback: () => demo.produtosDemo.map((p) => p.slug),
  })

export const getPromocoes = () =>
  fetchContent<Promocao[]>({
    query: q.promocoesQuery,
    tags: ['sanity:destaque', 'sanity:produto', 'sanity:categoria', 'sanity:servico'],
    fallback: () => demo.promocoesDemo,
  })

export const getCapitulos = () =>
  fetchContent<CapituloHistoria[]>({ query: q.capitulosQuery, tags: ['sanity:capituloHistoria'], fallback: () => demo.capitulosDemo })

export const getProdutosPorIds = (ids: string[]) =>
  fetchContent<ProdutoPreco[]>({
    query: q.produtosPorIdsQuery,
    params: { ids },
    tags: ['sanity:produto', 'sanity:destaque'],
    fallback: () => demo.produtosDemo.filter((p) => ids.includes(p._id)),
  })

export const getConfigLoja = async () => {
  const config = await fetchContent<ConfigLoja | null>({ query: q.configLojaQuery, tags: ['sanity:configLoja'], fallback: () => demo.configDemo })
  if (config) return config
  // Sanity ligado mas "Configurações da loja" nunca publicada: o site cai no WhatsApp fictício da demonstração.
  if (isSanityConfigured) console.warn('[sanity] Documento configLoja não publicado: usando dados de demonstração (WhatsApp fictício).')
  return demo.configDemo
}
