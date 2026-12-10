# Uai Ferragista

Site mobile-first com storytelling por scroll e catálogo de produtos.
Next.js (App Router) + Sanity CMS + Supabase, deploy na Vercel.

## Rodar

```bash
npm install
cp .env.example .env.local   # opcional: sem variáveis, roda com conteúdo de demonstração
npm run dev                  # http://localhost:3000
```

Medir performance sempre no build de produção:

```bash
npm run build && npm run start
npm run analyze              # análise de bundle (Turbopack)
```

## Sanity Studio

O Studio fica em `studio/`, com deploy separado do site. Não use `sanity init` na raiz: ele cria um Studio embutido no Next que pesa no bundle do site.

- Publicado: **https://uai-ferragista.sanity.studio** (é onde o cliente edita).
- Projeto `kxqgzq2t`, dataset `production`.

```bash
cd studio
cp .env.example .env         # preencha SANITY_STUDIO_PROJECT_ID
npm install
npm run dev                  # http://localhost:3333
```

Para dar acesso ao cliente: sanity.io/manage > projeto > Members > Invite, com o papel **Editor**.

Carga inicial com categorias, produtos de exemplo, capítulos e configurações da loja (dados fictícios):

```bash
npm run seed:gerar
npm run seed:importar        # --missing: não sobrescreve o que já foi editado
```

Outros comandos do Studio:

- `npm run validate` valida os schemas.
- `npm run typegen` gera `types/sanity.types.ts` a partir dos schemas e das consultas.
- `npm run deploy` publica o Studio em `https://uai-ferragista.sanity.studio`.

### Atualização na hora (webhook)

Sem webhook, o site busca conteúdo novo a cada 1 hora. Com ele, a página muda segundos depois de o cliente publicar.
Depois do primeiro deploy do site, rode uma vez (usa o login da CLI e o `SANITY_REVALIDATE_SECRET` do `.env.local`):

```bash
cd studio
npm run webhook -- https://SEU-DOMINIO
```

Configuração que o script cria (para conferir ou fazer à mão em sanity.io/manage > API > Webhooks):
- URL: `https://SEU-DOMINIO/api/revalidate`
- Gatilhos: criar, atualizar e apagar
- Filtro: `_type in ["produto","categoria","capituloHistoria","configLoja","destaque","depoimento","servico"]`
- Projeção: `{ _type, "slug": slug.current }`
- Secret: o mesmo valor de `SANITY_REVALIDATE_SECRET`

## Carrinho e pedido pelo WhatsApp

- O cliente adiciona produtos no catálogo ou na página do produto. O carrinho fica salvo no próprio aparelho (`localStorage`), sem login.
- Em `/carrinho` ele ajusta as quantidades, escolhe retirada ou entrega e a forma de pagamento, e o botão monta a mensagem e abre o WhatsApp da loja (`configLoja.whatsapp`).
- **O site não cobra nada.** A forma de pagamento só vai escrita na mensagem; valores e pagamento são confirmados no WhatsApp.
- As formas de pagamento são editadas no Studio, em **Configurações da loja > Formas de pagamento**. Se estiver vazio, o site usa Pix, Dinheiro, Cartão de débito e Cartão de crédito.
- Ao abrir o carrinho, o site confere nome, preço e estoque de cada item com o Sanity e avisa se algum preço mudou.
- Código: `lib/cart/` (regras, mensagem, store e server action) e `components/cart/`.

## Promoções

- Cadastre em **Destaque / Promoção** no Studio. A seção "Promoções" da home mostra as que estão no ar entre "Válido de" e "Válido até" (vazios = sempre no ar).
- **Leva para um produto + preço promocional:** o preço vale no site todo (riscado "de/por" no catálogo e na página do produto) e entra no carrinho e na mensagem do WhatsApp como "(promoção)".
- **Leva para uma categoria:** abre o catálogo filtrado. **Serviço ou nada:** botão para o WhatsApp.
- Início e fim por data não disparam o webhook: a promoção entra e sai do ar em até 1 hora do horário marcado.
- "Mostrar em Mais pedidos" (no produto) é outra coisa: a prateleira "Mais pedidos", sem mudar preço.

## Supabase

Aplique a migração em `supabase/migrations/0001_init.sql` pelo SQL Editor ou com `npx supabase db push`.
A chave de serviço fica só no servidor. Nunca use o prefixo `NEXT_PUBLIC_` nela.

## Vercel

Variáveis obrigatórias para o Sanity (Settings > Environment Variables, ambientes Production e Preview). Dá para colar o conteúdo do `.env.local` direto no painel.

| Variável | Valor |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `kxqgzq2t` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `SANITY_REVALIDATE_SECRET` | o mesmo do `.env.local` |
| `NEXT_PUBLIC_SITE_URL` | URL pública do site, com https |

Pela CLI:

```bash
npx vercel link
npx vercel env add NEXT_PUBLIC_SANITY_PROJECT_ID production
npx vercel env add NEXT_PUBLIC_SANITY_DATASET production
npx vercel env add SANITY_REVALIDATE_SECRET production
npx vercel env add NEXT_PUBLIC_SITE_URL production
# Supabase: SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY (ver .env.example)
```

Depois do primeiro deploy: `cd studio && npm run webhook -- https://SEU-DOMINIO`.
O domínio do site não precisa entrar no CORS do Sanity: o site lê o conteúdo pelo servidor.

## Ativos da marca

Os arquivos em `public/brand/` são placeholders. Substitua mantendo os nomes, ou altere os caminhos em `lib/brand.ts`.

## Comandos do Claude Code

- `/mobile-motion-audit` audita animações e scroll para 60fps.
- `/sanity-supabase-sync` modela schemas e integrações.
- `/awwards-storytelling-ui` cria seções narrativas e o catálogo.
