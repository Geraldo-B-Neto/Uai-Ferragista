# Uai Ferragista — site mobile-first com storytelling

Site institucional + catálogo da loja de ferragens "Uai Ferragista". Referência de ritmo: ordix.org/lv, adaptada para celular.
Prioridade número 1: scroll nativo a 60fps em Android de entrada (ex.: Moto G / Galaxy A) em rede 4G.

## Stack
- **Next.js (App Router) + React**, deploy na Vercel. Server Components por padrão; `"use client"` só em ilhas interativas.
- **CSS Modules + custom properties** (sem Tailwind runtime, sem CSS-in-JS).
- **Animação:** CSS scroll-driven animations (`animation-timeline: view()/scroll()`) como base, com `@supports` e fallback via `IntersectionObserver`. Para sequências mais finas: `motion` (API vanilla `animate`/`scroll`/`inView`), importada só no componente que usa.
- **Sanity CMS:** `next-sanity` + `@sanity/image-url`. Imagens do Sanity saem como `<img srcset>` gerado no servidor (`components/ui/SanityImage.tsx`), sem JS no cliente. Studio em `studio/` (deploy separado, fora do bundle do site).
- **Supabase:** `@supabase/supabase-js` **somente no servidor** (Server Actions / Route Handlers). Nunca no bundle do cliente.

## Estrutura de pastas
```
app/                 rotas (page.tsx, layout.tsx, produtos/, api/)
components/story/    seções narrativas (Hero, Etapas, Matheus, Entrega...)
components/ui/       botões, chips, cards, ShortcutBar
components/catalog/  catálogo filtrável
lib/sanity/          client, queries GROQ, image builder
lib/supabase/        client server-only, actions
styles/              tokens.css, globals.css, motion.css
studio/              Sanity Studio + schemas
public/brand/        logo, selo, ícones de atalho, mascote Matheus
```

## Marca
- Direção visual "balcão de ferragem": editorial com toque neo-brutalista. Detalhes em `styles/tokens.css`.
- Papéis das cores: branco é o fundo base; tinta `#0D1114` é texto, bordas clicáveis e fundo das etapas; azul `#022B9B` só no hero e na entrega; amarelo `#F7DF1E` só para ação, preço, estado ativo e trena, nunca fundo de seção.
- Tipografia: Archivo variável. Títulos condensados (wdth 62), pesados e em caixa alta; texto em largura normal.
- Forma: blocos sem arredondamento, borda de 2px em elementos clicáveis, sombra dura só no botão principal e na etiqueta de preço.
- Sem etiqueta em caixa alta acima de títulos e sem destacar uma palavra só no título.
- Movimento: só dois momentos, a entrada do hero e a trena das etapas. Nada de revelação em cada seção.
- Keyframes usados em `.module.css` precisam ser declarados no próprio módulo (o CSS Modules renomeia o nome da animação).
- Contraste AA obrigatório.
- Atalhos: **Localização, Horários, Entrega, Produtos, Sobre nós**. Na barra inferior, ícones de traço na cor do texto; os ícones oficiais coloridos ficam no topo das seções.
- Mascote **Matheus**, fala oficial: "Aqui tem a solução pra sua obra!" (não reescrever). Ele vive no hero: a fala é o h1 e ele invade a seção seguinte. Poses em `public/brand/poses/`, registradas em `poses` de `lib/brand.ts` e usadas via `<MatheusSticker pose="...">`. Uma pose por seção, escolhida pelo sentido do texto.
- Textos em pt-BR, tom mineiro, próximo e direto.

## Regras de performance (inegociáveis)
1. Animar **apenas** `transform` e `opacity` (e `filter` com moderação). Nunca `top/left/width/height/margin/box-shadow` em loop de scroll.
2. Nada de listener `scroll` síncrono. Usar CSS scroll timelines, `IntersectionObserver` ou `requestAnimationFrame` com listener `{ passive: true }`.
3. **Sem smooth-scroll sequestrado** (scroll-jacking) no toque. O scroll do celular é nativo.
4. `will-change` só em elementos que estão animando agora; remover depois.
5. Toda animação respeita `prefers-reduced-motion: reduce`.
6. Imagens: Sanity via `SanityImage` (srcset da CDN, AVIF/WebP, LQIP); locais via `next/image`. `sizes` correto, lazy exceto a imagem LCP (`preload`).
7. Vídeos: `preload="none"`, `playsinline muted`, poster, play só quando visível.
8. Orçamento: JS próprio do app ≤ 40 KB gzip na home (a base do Next 16 + React 19 já ocupa ~160 KB e não entra nessa conta). LCP < 2,5 s e INP < 200 ms em 4G simulado, CLS < 0,05.
9. Alvos de toque ≥ 48×48 px; ações principais na metade inferior da tela (zona do polegar).

## Comandos do projeto
- `/mobile-motion-audit [caminho]` — audita animações e scroll para 60fps.
- `/sanity-supabase-sync [entidade]` — modela schemas Sanity e integrações Supabase + env da Vercel.
- `/awwards-storytelling-ui [seção]` — cria seções narrativas, barra de atalhos e catálogo thumb-friendly.

## Comandos de terminal
- `npm run dev` — site em localhost:3000
- `npm run build && npm run start` — testar build de produção (sempre medir performance no build, nunca no dev)
- `npm run studio` — Sanity Studio
- `npm run analyze` — análise de bundle
