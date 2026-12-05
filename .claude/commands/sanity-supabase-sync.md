---
description: Modela schemas do Sanity CMS e integrações Supabase com env pronto para Vercel
argument-hint: "[entidade opcional, ex: produto | orcamento | todos]"
---

Modele ou atualize a camada de dados para: `$ARGUMENTS` (se vazio, tudo abaixo). Leia o CLAUDE.md antes.

Divisão de responsabilidades:
- **Sanity** = conteúdo editorial que a loja edita (catálogo, textos, imagens, narrativa).
- **Supabase** = dados gerados pelo visitante (orçamentos, leads, pedidos de entrega, cliques).

## 1. Schemas Sanity (`studio/schemaTypes/`)
Use `defineType`/`defineField`, validação, `preview` e campos `slug`. Imagens com `hotspot: true` e campo `alt` obrigatório.

- `categoria`: título, slug, ícone, cor de destaque, ordem.
- `produto`: nome, slug, categoria (ref), marca, descrição curta, imagens[], unidade (un, m, kg, saco), preço opcional, "sob consulta" (bool), disponível (bool), tags[], destaque (bool).
- `servico`: nome, slug, descrição, ícone, prazo, área de atendimento, CTA.
- `destaque`: título, subtítulo, imagem, link (ref produto/categoria/serviço), validade (de/até).
- `depoimento`: nome, bairro/cidade, texto, nota 1–5, foto opcional, aprovado (bool).
- `capituloHistoria`: ordem, ano opcional, título, texto (portable text curto), mídia, frase do Matheus opcional. Alimenta as seções narrativas.
- `configLoja` (singleton): endereço, coordenadas, link do Maps, horários por dia, telefone/WhatsApp, raio e taxa de entrega, redes sociais.

Registre tudo em `studio/schemaTypes/index.ts` e configure o singleton na structure.

## 2. Leitura no site (`lib/sanity/`)
- `client.ts` com `next-sanity`, `useCdn: true`, `apiVersion` fixa.
- `queries.ts` com GROQ que projeta **só os campos usados** (nada de `...` inteiro). Imagens via `asset->{_id, metadata{lqip, dimensions}}` para placeholder blur sem layout shift.
- `image.ts` com `@sanity/image-url` e loader para `next/image` (`auto=format`, `fit=max`, larguras responsivas).
- Cache: `fetch` com tags (`sanity:produto`, etc.) e rota `app/api/revalidate/route.ts` que valida `SANITY_REVALIDATE_SECRET` e chama `revalidateTag`. Configurar webhook GROQ no Sanity apontando para ela.

## 3. Supabase (`supabase/migrations/` + `lib/supabase/`)
Tabelas com `id uuid default gen_random_uuid()`, `created_at timestamptz default now()`:
- `orcamentos`: nome, telefone, itens jsonb (refs de produto do Sanity + quantidade), mensagem, bairro, status.
- `solicitacoes_entrega`: nome, telefone, endereço, cep, itens jsonb, janela preferida, status.
- `leads`: nome, telefone/email, origem (seção/CTA), consentimento LGPD (bool + timestamp).
- `eventos_clique`: tipo (atalho, whatsapp, maps, produto), alvo, sessão anônima, user agent resumido. Sem dados pessoais.

RLS ligado em todas. Sem políticas públicas de leitura. Escrita só pelo servidor.
- `lib/supabase/server.ts` com `import 'server-only'` e cliente usando `SUPABASE_SERVICE_ROLE_KEY` (ou secret key).
- Server Actions em `lib/supabase/actions.ts` com validação `zod`, honeypot anti-spam, rate limit simples por IP (tabela ou header da Vercel), e retorno de erro amigável em pt-BR.
- Cliques: `navigator.sendBeacon` para `app/api/track/route.ts`, que grava em lote. Nunca bloquear a interação.

## 4. Variáveis de ambiente
Crie/atualize `.env.example` (nunca `.env.local` com valores reais) e documente no README:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-10-01
SANITY_API_READ_TOKEN=
SANITY_REVALIDATE_SECRET=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=
```
Instrua a configurar com `vercel env add <NOME> production|preview|development`. A chave de serviço do Supabase **não** pode ter prefixo `NEXT_PUBLIC_`.

## 5. Tipos
Gere tipos com `npx sanity typegen generate` e `npx supabase gen types typescript`. Salve em `types/`.

## 6. Checagem final
Confirme que nenhum arquivo com `"use client"` importa `lib/supabase` ou o token do Sanity. Rode o build e reporte o que foi criado.
