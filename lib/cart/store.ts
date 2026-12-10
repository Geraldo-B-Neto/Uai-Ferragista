// Carrinho guardado no aparelho (localStorage). Sem conta, sem servidor, sem biblioteca:
// um store externo lido com useSyncExternalStore. Abas abertas se mantêm sincronizadas.
import { useSyncExternalStore } from 'react'
import type { ProdutoPreco } from '@/types/content'
import { paraCarrinho, QTD_MAX, type ItemCarrinho, type ProdutoCarrinho } from './pedido'

const CHAVE = 'uai-carrinho-v1'
const VAZIO: ItemCarrinho[] = []

let itens: ItemCarrinho[] | null = null
const ouvintes = new Set<() => void>()

function valido(i: unknown): i is ItemCarrinho {
  const x = i as ItemCarrinho
  return Boolean(x) && typeof x.id === 'string' && typeof x.nome === 'string' && Number.isInteger(x.qtd) && x.qtd > 0
}

function ler(): ItemCarrinho[] {
  try {
    const dados: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    return Array.isArray(dados) ? dados.filter(valido) : VAZIO
  } catch {
    return VAZIO
  }
}

function gravar(novos: ItemCarrinho[]) {
  itens = novos
  try {
    if (novos.length) localStorage.setItem(CHAVE, JSON.stringify(novos))
    else localStorage.removeItem(CHAVE)
  } catch {
    // Modo privado sem storage: o carrinho vale só nesta página.
  }
  ouvintes.forEach((avisar) => avisar())
}

function subscribe(avisar: () => void) {
  ouvintes.add(avisar)
  const deOutraAba = (e: StorageEvent) => {
    if (e.key !== CHAVE) return
    itens = ler()
    avisar()
  }
  window.addEventListener('storage', deOutraAba)
  return () => {
    ouvintes.delete(avisar)
    window.removeEventListener('storage', deOutraAba)
  }
}

const getSnapshot = () => (itens ??= ler())
const getServerSnapshot = () => VAZIO

/** Itens do carrinho. No servidor e no primeiro render é sempre vazio. */
export function useCarrinho() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

const semInscricao = () => () => {}
/** true depois da hidratação: evita mostrar "carrinho vazio" antes de ler o aparelho. */
export function useNoCliente() {
  return useSyncExternalStore(
    semInscricao,
    () => true,
    () => false,
  )
}

const limitar = (qtd: number) => Math.min(QTD_MAX, Math.max(0, Math.floor(qtd)))

export function adicionar(produto: ProdutoCarrinho, qtd = 1) {
  const atual = getSnapshot()
  const existente = atual.find((i) => i.id === produto.id)
  gravar(
    existente
      ? atual.map((i) => (i.id === produto.id ? { ...i, ...produto, qtd: limitar(i.qtd + qtd) } : i))
      : [...atual, { ...produto, qtd: limitar(qtd) || 1 }],
  )
}

export function definirQtd(id: string, qtd: number) {
  const n = limitar(qtd)
  gravar(n === 0 ? getSnapshot().filter((i) => i.id !== id) : getSnapshot().map((i) => (i.id === id ? { ...i, qtd: n } : i)))
}

export const remover = (id: string) => definirQtd(id, 0)
export const esvaziar = () => gravar(VAZIO)

/**
 * Aplica nome, preço e estoque atuais do catálogo. Itens que saíram do catálogo continuam
 * (a loja confirma no WhatsApp). Retorna true se algum preço mudou.
 */
export function atualizarComCatalogo(produtos: ProdutoPreco[]) {
  const porId = new Map(produtos.map((p) => [p._id, paraCarrinho(p)]))
  let mudouPreco = false
  const novos = getSnapshot().map((i) => {
    const p = porId.get(i.id)
    if (!p) return i
    if (p.preco !== i.preco) mudouPreco = true
    return { ...i, ...p }
  })
  const mudouAlgo = novos.some((n, k) => JSON.stringify(n) !== JSON.stringify(getSnapshot()[k]))
  if (mudouAlgo) gravar(novos)
  return mudouPreco
}
