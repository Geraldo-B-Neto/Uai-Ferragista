import { z } from 'zod'
import { getSupabase } from '@/lib/supabase/server'

const evento = z.object({
  tipo: z.enum(['atalho', 'whatsapp', 'maps', 'produto', 'cta']),
  alvo: z.string().max(120),
  sessao: z.string().max(64),
})

// Recebe navigator.sendBeacon. Sempre responde 204 para não gerar erro no cliente.
export async function POST(req: Request) {
  try {
    const parsed = evento.safeParse(JSON.parse(await req.text()))
    const supabase = getSupabase()
    if (parsed.success && supabase) {
      const ua = req.headers.get('user-agent') ?? ''
      const dispositivo = /mobile|android|iphone/i.test(ua) ? 'mobile' : 'desktop'
      await supabase.from('eventos_clique').insert({ ...parsed.data, dispositivo })
    }
  } catch {
    // Corpo inválido: ignora em silêncio.
  }
  return new Response(null, { status: 204 })
}
