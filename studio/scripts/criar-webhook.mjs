// Cria o webhook GROQ que avisa o site (/api/revalidate) quando o cliente publica algo no Studio.
// Uso, depois do primeiro deploy do site na Vercel:
//   npm run webhook -- https://seu-dominio.com.br
// Lê projeto, dataset e SANITY_REVALIDATE_SECRET do ../.env.local e o token do login da CLI (`npx sanity login`).
// Se já existir um webhook com o mesmo nome, não cria outro.
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const NOME = 'Revalidar site (Vercel)'
const TIPOS = ['produto', 'categoria', 'capituloHistoria', 'configLoja', 'destaque', 'depoimento', 'servico']

const site = process.argv[2]?.replace(/\/+$/, '')
if (!site || !/^https:\/\//.test(site)) {
  console.error('Informe a URL pública do site, com https. Ex.: npm run webhook -- https://uaiferragista.com.br')
  process.exit(1)
}

const env = Object.fromEntries(
  readFileSync(new URL('../../.env.local', import.meta.url), 'utf8')
    .split(/\r?\n/)
    .filter((l) => /^[A-Z0-9_]+=/.test(l))
    .map((l) => {
      const i = l.indexOf('=')
      return [l.slice(0, i), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]
    }),
)

const projectId = env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const secret = env.SANITY_REVALIDATE_SECRET
if (!projectId || !secret) {
  console.error('Faltam NEXT_PUBLIC_SANITY_PROJECT_ID ou SANITY_REVALIDATE_SECRET no .env.local.')
  process.exit(1)
}

let token
try {
  token = JSON.parse(readFileSync(join(homedir(), '.config', 'sanity', 'config.json'), 'utf8')).authToken
} catch {}
if (!token) {
  console.error('Sem login no Sanity. Rode `npx sanity login` e tente de novo.')
  process.exit(1)
}

const api = `https://api.sanity.io/v2021-10-04/hooks/projects/${projectId}`
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

const existentes = await fetch(api, { headers }).then((r) => r.json())
const atual = Array.isArray(existentes) && existentes.find((h) => h.name === NOME)
if (atual) {
  console.log(`Já existe "${NOME}" apontando para ${atual.url}. Para trocar a URL, apague em sanity.io/manage > API > Webhooks e rode de novo.`)
  process.exit(0)
}

const res = await fetch(api, {
  method: 'POST',
  headers,
  body: JSON.stringify({
    type: 'document',
    name: NOME,
    description: 'Revalida as tags sanity:<tipo> do site quando um documento é publicado, alterado ou apagado.',
    url: `${site}/api/revalidate`,
    dataset,
    apiVersion: 'v2025-02-19',
    httpMethod: 'POST',
    includeDrafts: false,
    rule: {
      on: ['create', 'update', 'delete'],
      filter: `_type in ${JSON.stringify(TIPOS)}`,
      projection: '{ _type, "slug": slug.current }',
    },
    secret,
  }),
})

if (!res.ok) {
  console.error(`Falhou (${res.status}): ${await res.text()}`)
  process.exit(1)
}
console.log(`Webhook criado: ${site}/api/revalidate`)
