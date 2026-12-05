import 'server-only'
import type { CapituloHistoria, Categoria, ConfigLoja, Produto, ProdutoDetalhe } from '@/types/content'
import { fetchContent } from './client'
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
    tags: ['sanity:produto', 'sanity:categoria'],
    fallback: () => demo.filtrarProdutosDemo(categoria, busca),
  })

export const getDestaques = () =>
  fetchContent<Produto[]>({
    query: q.destaquesQuery,
    tags: ['sanity:produto'],
    fallback: () => demo.produtosDemo.filter((p) => p.destaque),
  })

export const getProduto = (slug: string) =>
  fetchContent<Produto | null>({
    query: q.produtoPorSlugQuery,
    params: { slug },
    tags: ['sanity:produto'],
    fallback: () => demo.produtosDemo.find((p) => p.slug === slug) ?? null,
  })

export const getProdutoDetalhe = (slug: string) =>
  fetchContent<ProdutoDetalhe | null>({
    query: q.produtoDetalheQuery,
    params: { slug },
    tags: ['sanity:produto', 'sanity:categoria'],
    fallback: () => demo.produtoDetalheDemo(slug),
  })

export const getProdutoSlugs = () =>
  fetchContent<string[]>({
    query: q.produtoSlugsQuery,
    tags: ['sanity:produto'],
    fallback: () => demo.produtosDemo.map((p) => p.slug),
  })

export const getCapitulos = () =>
  fetchContent<CapituloHistoria[]>({ query: q.capitulosQuery, tags: ['sanity:capituloHistoria'], fallback: () => demo.capitulosDemo })

export const getConfigLoja = async () =>
  (await fetchContent<ConfigLoja | null>({ query: q.configLojaQuery, tags: ['sanity:configLoja'], fallback: () => demo.configDemo })) ??
  demo.configDemo
