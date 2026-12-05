---
description: Audita animações e scroll no mobile para garantir 60fps sem travamentos
argument-hint: "[caminho opcional, ex: components/story]"
---

Audite as animações e o comportamento de scroll em `$ARGUMENTS` (se vazio, todo o projeto: `app/`, `components/`, `styles/`).
Leia o CLAUDE.md antes. O alvo é 60fps em Android de entrada, com scroll nativo.

## 1. Varredura estática
Procure e liste cada ocorrência, com arquivo:linha:

- **Propriedades que causam layout/reflow animadas**: `top`, `left`, `right`, `bottom`, `width`, `height`, `margin`, `padding`, `inset`, `font-size`, `border-width` dentro de `transition`, `@keyframes`, `animate(` ou estilos inline atualizados por JS.
- **Paint caro em animação**: `box-shadow`, `filter: blur()` grande, `backdrop-filter` em elementos que se movem, `background-position`.
- **Listeners de scroll**: `addEventListener('scroll'` sem `{ passive: true }`, ou que leiam layout (`getBoundingClientRect`, `offsetTop`, `scrollHeight`) e escrevam estilo no mesmo frame (layout thrashing).
- **Scroll-jacking**: Lenis/Locomotive/smooth-scroll ativo no toque, `preventDefault` em `touchmove`/`wheel`, `overflow: hidden` no body durante a narrativa.
- **`will-change`**: declarado de forma permanente, em muitos elementos ou em listas.
- **`prefers-reduced-motion`**: animações sem alternativa reduzida. Confira também `styles/motion.css`.
- **Mídia**: `<img>` sem `width/height` ou `sizes`, imagens fora da dobra sem lazy, vídeos sem `preload="none"`/`playsinline`/poster, LCP sem `preload`.
- **React**: estado atualizado a cada frame de scroll (`useState` em handler de scroll), re-render de listas inteiras durante animação, bibliotecas de animação importadas em Server Components ou no layout raiz.
- **Bundle**: imports pesados no cliente (GSAP inteiro, `framer-motion` completo, `@supabase/supabase-js`, `@sanity/client` ou `@sanity/image-url` em arquivos `"use client"`). Orçamento: JS próprio do app ≤ 40 KB gzip; a base do framework fica fora da conta.

## 2. Correções preferidas
| Problema | Correção |
|---|---|
| animar `top/left` | `transform: translate3d()` |
| animar `width/height` | `transform: scale()` com contra-escala no filho, ou `clip-path: inset()` |
| animar `box-shadow` | pseudo-elemento com a sombra e animar `opacity` |
| listener de scroll para revelar | CSS `animation-timeline: view()` com `@supports`, fallback `IntersectionObserver` |
| progresso de seção | `animation-timeline: scroll()` ou `motion` `scroll()` (usa ScrollTimeline nativo quando disponível) |
| pin de seção | `position: sticky` dentro de container alto, sem JS |
| `will-change` fixo | adicionar ao entrar na viewport, remover no `animationend` |

## 3. Verificação em runtime (se o servidor estiver disponível)
- Rode `npm run build && npm run start`.
- Se houver navegador disponível, use emulação mobile com CPU throttling 4x e rede "Fast 4G". Grave um trace rolando a home inteira e reporte: frames longos (>16,7 ms), Long Tasks, Layout/Recalc Style durante scroll, e CLS.
- Rode Lighthouse mobile e reporte LCP, INP/TBT, CLS e tamanho do JS inicial versus o orçamento do CLAUDE.md.

## 4. Relatório
Entregue uma tabela por severidade (Crítico: causa jank; Médio: risco em aparelho fraco; Baixo: higiene) com arquivo:linha, problema e correção.
Aplique as correções críticas e médias diretamente, a menos que o usuário peça só o relatório. Não altere o design visual além do necessário para a correção.
