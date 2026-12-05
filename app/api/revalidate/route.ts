import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

// Webhook GROQ do Sanity: projeção sugerida `{ _type, "slug": slug.current }`
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return new Response('SANITY_REVALIDATE_SECRET ausente', { status: 500 })

  const { isValidSignature, body } = await parseBody<{ _type?: string; slug?: string }>(req, secret, true)
  if (!isValidSignature) return new Response('Assinatura inválida', { status: 401 })
  if (!body?._type) return new Response('Corpo sem _type', { status: 400 })

  revalidateTag(`sanity:${body._type}`, 'max')
  return Response.json({ revalidated: body._type })
}
