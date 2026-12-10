'use server'

import { z } from 'zod'
import { getProdutosPorIds } from '@/lib/sanity/data'
import type { ProdutoPreco } from '@/types/content'

const ids = z.array(z.string().min(1).max(100)).max(100)

/** Preços e estoque atuais dos itens do carrinho, direto do Sanity (cacheado por tag). */
export async function conferirCarrinho(entrada: string[]): Promise<ProdutoPreco[]> {
  const parsed = ids.safeParse(entrada)
  if (!parsed.success || parsed.data.length === 0) return []
  try {
    return await getProdutosPorIds([...new Set(parsed.data)].sort())
  } catch (e) {
    console.error('[conferirCarrinho]', e)
    return []
  }
}
