'use client'

import { useEffect } from 'react'
import { track, type TrackTipo } from '@/lib/track'

/**
 * Rastreio de cliques por delegação em [data-track="tipo:alvo"],
 * para Server Components não precisarem de onClick. Um listener só.
 */
export function PageEffects() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]')
      if (!el?.dataset.track) return
      const [tipo, ...alvo] = el.dataset.track.split(':')
      track(tipo as TrackTipo, alvo.join(':'))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
