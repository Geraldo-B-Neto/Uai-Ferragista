'use server'

import { z } from 'zod'
import { getSupabase } from './server'

export type FormState = {
  ok: boolean
  message: string
  errors?: Partial<Record<string, string[]>>
} | null

const telefone = z
  .string()
  .trim()
  .regex(/^[\d\s()+-]{10,20}$/, 'Informe um telefone com DDD')

const entregaSchema = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome').max(80),
  telefone,
  endereco: z.string().trim().min(5, 'Informe o endereço da obra').max(160),
  bairro: z.string().trim().max(60).optional(),
  mensagem: z.string().trim().max(500).optional(),
})

export async function solicitarEntrega(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot: campo invisível que só robô preenche.
  if (formData.get('empresa')) return { ok: true, message: 'Pedido recebido!' }

  const parsed = entregaSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    return { ok: false, message: 'Confira os campos destacados.', errors: z.flattenError(parsed.error).fieldErrors }
  }

  const supabase = getSupabase()
  if (!supabase) {
    return { ok: true, message: 'Modo demonstração: o Supabase ainda não está configurado, nada foi salvo.' }
  }

  const { error } = await supabase.from('solicitacoes_entrega').insert({ ...parsed.data, status: 'novo' })
  if (error) {
    console.error('[solicitarEntrega]', error.message)
    return { ok: false, message: 'Não deu pra enviar agora. Tente de novo ou chame no WhatsApp.' }
  }
  return { ok: true, message: 'Pedido recebido! A gente te chama no WhatsApp pra combinar a entrega.' }
}
