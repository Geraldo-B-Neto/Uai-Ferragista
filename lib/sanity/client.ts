import 'server-only'
import { createClient } from 'next-sanity'
import { apiVersion, dataset, isSanityConfigured, projectId } from './env'

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: 'published',
      token: process.env.SANITY_API_READ_TOKEN || undefined,
    })
  : null

type FetchArgs<T> = {
  query: string
  params?: Record<string, string | number | boolean | null | string[]>
  /** Tags para revalidação sob demanda. Padrão: sanity:<_type> */
  tags: string[]
  /** Conteúdo de demonstração usado enquanto o Sanity não está configurado. */
  fallback: () => T
}

// Em dev não guarda cache: o que for publicado no Studio aparece no próximo reload.
// Em produção, 1 h de cache; o webhook (/api/revalidate) invalida antes disso.
const REVALIDATE = process.env.NODE_ENV === 'development' ? 0 : 3600

export async function fetchContent<T>({ query, params = {}, tags, fallback }: FetchArgs<T>): Promise<T> {
  if (!sanityClient) return fallback()
  return sanityClient.fetch<T>(query, params, {
    // Sem a CDN do Sanity: o cache de dados do Next já segura a carga. Com a CDN, o webhook
    // chega antes de ela atualizar e o site guardaria a versão velha por mais 1 h.
    useCdn: false,
    next: { revalidate: REVALIDATE, tags },
  })
}
