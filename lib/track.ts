// Registro de cliques sem bloquear a interação: sendBeacon não espera resposta.
export type TrackTipo = 'atalho' | 'whatsapp' | 'maps' | 'produto' | 'cta'

function sessaoAnonima() {
  try {
    let id = sessionStorage.getItem('uai-sessao')
    if (!id) {
      id = crypto.randomUUID()
      sessionStorage.setItem('uai-sessao', id)
    }
    return id
  } catch {
    return 'sem-sessao'
  }
}

export function track(tipo: TrackTipo, alvo: string) {
  if (typeof navigator === 'undefined' || !navigator.sendBeacon) return
  const body = JSON.stringify({ tipo, alvo: alvo.slice(0, 120), sessao: sessaoAnonima() })
  navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }))
}
