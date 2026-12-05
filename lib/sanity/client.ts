import 'server-only'
import { createClient } from 'next-sanity'
import { apiVersion, dataset, isSanityConfigured, projectId } from './env'

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
      perspective: 'published',
      token: process.env.SANITY_API_READ_TOKEN || undefined,
    })
  : null

type FetchArgs<T> = {
  query: string
  params?: Record<string, string | number | boolean | null>
  /** Tags para revalidação sob demanda. Padrão: sanity:<_type> */
  tags: string[]
  /** Conteúdo de demonstração usado enquanto o Sanity não está configurado. */
  fallback: () => T
}

export async function fetchContent<T>({ query, params = {}, tags, fallback }: FetchArgs<T>): Promise<T> {
  if (!sanityClient) return fallback()
  return sanityClient.fetch<T>(query, params, { next: { revalidate: 3600, tags } })
}
