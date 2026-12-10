'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { CartStrip } from '@/components/cart/CartStrip'
import { shortcuts, type ShortcutId } from '@/lib/brand'
import { track } from '@/lib/track'
import styles from './ShortcutBar.module.css'

// Ícones de traço na cor do texto (inline: zero requisições, herdam currentColor).
// Os ícones oficiais coloridos ficam reservados para as seções.
const GLYPHS: Record<ShortcutId, React.ReactNode> = {
  localizacao: (
    <>
      <path d="M12 21s-6.5-6.2-6.5-11A6.5 6.5 0 0 1 18.5 10c0 4.8-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  horarios: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  entrega: (
    <>
      <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3.2v2.8h-7" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  produtos: (
    <>
      <path d="M4 7.5 12 3.5l8 4v9l-8 4-8-4z" />
      <path d="M4 7.5l8 4 8-4M12 11.5v9" />
    </>
  ),
  sobre: (
    <>
      <path d="M3.5 11.5 12 4l8.5 7.5" />
      <path d="M6 10v10h12V10M10 20v-5h4v5" />
    </>
  ),
}

/**
 * Barra de atalhos discreta no rodapé (zona do polegar).
 * - Alvos de toque >= 48x48px.
 * - Seção ativa: UM IntersectionObserver para todas as seções.
 * - Esconde ao rolar para baixo e volta ao subir, só com transform.
 */
export function ShortcutBar() {
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState<ShortcutId | null>(null)

  useEffect(() => {
    if (pathname !== '/') {
      setActive(pathname.startsWith('/produtos') ? 'produtos' : null)
      return
    }
    setActive(null)
    const sections = shortcuts
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as ShortcutId)
        }
      },
      // Linha de ativação próxima ao meio da tela.
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    let lastY = window.scrollY
    let hidden = false
    let ticking = false

    const update = () => {
      ticking = false
      const y = window.scrollY
      const delta = y - lastY
      if (Math.abs(delta) < 8) return
      const shouldHide = delta > 0 && y > 240
      if (shouldHide !== hidden) {
        hidden = shouldHide
        nav.dataset.hidden = String(hidden)
      }
      lastY = y
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav ref={navRef} className={styles.bar} aria-label="Atalhos" data-hidden="false">
      {pathname !== '/carrinho' && <CartStrip />}
      <ul className={styles.list}>
        {shortcuts.map((s) => (
          <li key={s.id}>
            <Link
              href={s.href}
              className={styles.link}
              aria-current={active === s.id ? 'location' : undefined}
              onClick={() => track('atalho', s.id)}
            >
              <span className={styles.icon}>
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {GLYPHS[s.id]}
                </svg>
              </span>
              <span className={styles.label}>{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
