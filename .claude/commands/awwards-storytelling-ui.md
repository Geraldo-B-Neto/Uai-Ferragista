---
description: Cria seções narrativas com scroll fluido, barra de atalhos e catálogo thumb-friendly
argument-hint: "[seção, ex: hero | etapas | matheus | atalhos | catalogo | entrega | sobre]"
---

Crie ou refine a parte de UI: `$ARGUMENTS` (se vazio, proponha a sequência completa da home e implemente na ordem). Leia o CLAUDE.md antes, especialmente as regras de performance e marca.

## Narrativa da home (ordem sugerida)
1. **Hero**: selo Uai Ferragista entra com escala + opacidade. Frase curta, CTA "Ver produtos" e "Chamar no WhatsApp". Imagem LCP com `preload`.
2. **Etapas da obra** (fundação, estrutura, hidráulica, elétrica, acabamento): seção alta com conteúdo `position: sticky`. Cada etapa troca por `animation-timeline: view()`, mostrando a categoria de produtos daquela fase. Dados de `capituloHistoria`/`categoria` no Sanity.
3. **Matheus**: mascote entra de baixo, balão "Aqui tem a solução pra sua obra!" aparece depois, com leve parallax só por `transform`.
4. **Destaques**: carrossel horizontal com `scroll-snap-type: x mandatory`, sem biblioteca de carrossel.
5. **Entrega**: raio e taxa vindos de `configLoja`, formulário curto de solicitação (Server Action).
6. **Depoimentos** e **Sobre nós**: história da loja em capítulos.
7. **Rodapé** com mapa estático (imagem) que vira link do Maps. Nada de iframe do Google Maps carregado de início.

## Barra de atalhos (`components/ui/ShortcutBar`)
- Os cinco ícones circulares da marca: Localização, Horários, Entrega, Produtos, Sobre nós.
- Fixa na parte inferior no mobile (zona do polegar), com `env(safe-area-inset-bottom)`. No desktop vira barra lateral ou topo.
- Cada atalho tem alvo ≥ 48 px, `aria-label`, e leva à âncora da seção com `scroll-margin-top`. Usar `scroll-behavior: smooth` só fora de `prefers-reduced-motion`.
- Indicador da seção ativa via `IntersectionObserver` (um único observer para todas as seções), atualizando só uma classe.
- "Horários" mostra aberto/fechado agora, calculado no servidor e corrigido no cliente sem layout shift.
- Esconder ao rolar para baixo e mostrar ao subir apenas com `transform: translateY`.

## Catálogo (`app/produtos` + `components/catalog/`)
- Filtros por categoria em chips horizontais com scroll-snap. Busca com debounce. Estado dos filtros na URL (`?categoria=`), para compartilhar e voltar.
- Lista renderizada no servidor. Filtragem no cliente só sobre os dados já carregados, ou nova busca via URL.
- Card: imagem com LQIP, nome, unidade, "sob consulta" ou preço, botão "Adicionar ao orçamento" grande.
- Carrinho de orçamento leve (contexto React + `localStorage`) com botão flutuante na zona do polegar, que envia para WhatsApp e/ou grava em `orcamentos`.
- Listas longas: `content-visibility: auto` com `contain-intrinsic-size`, em vez de virtualização pesada.
- Página de produto `/produtos/[slug]` estática com `generateStaticParams` e revalidação por tag.

## Regras de implementação
- Movimento é escasso de propósito: entrada do hero (`styles/motion.css`) e trena das etapas (scroll-timeline). Não adicione revelação por seção sem um motivo narrativo.
- Movimento ligado ao scroll usa `animation-timeline` com `@supports`; sem suporte, o elemento fica estático e legível. Keyframes usados em `.module.css` ficam no próprio módulo.
- Bloco `@media (prefers-reduced-motion: reduce)` desliga transforms e mantém só opacidade instantânea.
- Componentes interativos com `"use client"` são pequenos e isolados. Seções narrativas são Server Components.
- Sem bibliotecas novas sem justificar o peso em KB gzip.
- Acessibilidade: ordem de foco lógica, contraste AA com azul/amarelo, textos alternativos vindos do Sanity.

## Ao terminar
Rode `/mobile-motion-audit` nos arquivos criados e reporte o resultado junto com o que foi feito.
