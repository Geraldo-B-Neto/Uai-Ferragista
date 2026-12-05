-- Uai Ferragista: dados gerados pelo visitante.
-- RLS ligado em todas as tabelas e SEM políticas públicas:
-- só o servidor (chave de serviço) lê e escreve. O navegador nunca fala direto com o Supabase.

create extension if not exists pgcrypto;

create type status_pedido as enum ('novo', 'em_atendimento', 'concluido', 'cancelado');

create table public.orcamentos (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome text not null check (char_length(nome) between 2 and 80),
  telefone text not null check (char_length(telefone) between 10 and 20),
  itens jsonb not null default '[]'::jsonb, -- [{ "produtoId": "...", "nome": "...", "quantidade": 2 }]
  mensagem text check (char_length(mensagem) <= 500),
  bairro text,
  status status_pedido not null default 'novo'
);

create table public.solicitacoes_entrega (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome text not null check (char_length(nome) between 2 and 80),
  telefone text not null check (char_length(telefone) between 10 and 20),
  endereco text not null check (char_length(endereco) between 5 and 160),
  bairro text,
  cep text,
  itens jsonb not null default '[]'::jsonb,
  janela_preferida text,
  mensagem text check (char_length(mensagem) <= 500),
  status status_pedido not null default 'novo'
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome text,
  contato text not null, -- telefone ou e-mail
  origem text not null,  -- seção ou CTA de origem
  consentimento_lgpd boolean not null default false,
  consentimento_em timestamptz
);

-- Sem dados pessoais: só o que ajuda a entender o uso dos atalhos e CTAs.
create table public.eventos_clique (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  tipo text not null check (tipo in ('atalho', 'whatsapp', 'maps', 'produto', 'cta')),
  alvo text not null check (char_length(alvo) <= 120),
  sessao text not null check (char_length(sessao) <= 64),
  dispositivo text
);

create index on public.orcamentos (created_at desc);
create index on public.solicitacoes_entrega (status, created_at desc);
create index on public.eventos_clique (tipo, created_at desc);

alter table public.orcamentos enable row level security;
alter table public.solicitacoes_entrega enable row level security;
alter table public.leads enable row level security;
alter table public.eventos_clique enable row level security;
