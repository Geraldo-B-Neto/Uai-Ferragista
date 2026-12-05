// Gera seed/catalogo-demo.ndjson a partir do conteúdo de demonstração do site.
// Uso: npm run seed:gerar  (depois: npm run seed:importar)
// IDs fixos: importar de novo com --missing não duplica nem sobrescreve o que a loja já editou.
import { writeFileSync } from 'node:fs'
import { capitulosDemo, categoriasDemo, configDemo, produtosDemo } from '../../lib/sanity/fallback.ts'

const slug = (current: string) => ({ _type: 'slug', current })
const ref = (id: string) => ({ _type: 'reference', _ref: id })
let k = 0
const key = () => `k${(k++).toString(36)}`
const bloco = (texto: string) => ({
  _type: 'block',
  _key: key(),
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: key(), text: texto, marks: [] }],
})

const docs: Record<string, unknown>[] = []

for (const c of categoriasDemo) {
  docs.push({ _id: `categoria-${c.slug}`, _type: 'categoria', titulo: c.titulo, slug: slug(c.slug), etapa: c.etapa, ordem: c.ordem })
}

for (const p of produtosDemo) {
  docs.push({
    _id: `produto-${p.slug}`,
    _type: 'produto',
    nome: p.nome,
    slug: slug(p.slug),
    categoria: ref(`categoria-${p.categoria.slug}`),
    ...(p.marca ? { marca: p.marca } : {}),
    ...(p.descricaoCurta ? { descricaoCurta: p.descricaoCurta } : {}),
    unidade: p.unidade,
    sobConsulta: p.sobConsulta,
    ...(typeof p.preco === 'number' ? { preco: p.preco } : {}),
    disponivel: p.disponivel,
    destaque: Boolean(p.destaque),
  })
}

for (const c of capitulosDemo) {
  docs.push({
    _id: `capitulo-${c.ordem}`,
    _type: 'capituloHistoria',
    ordem: c.ordem,
    ...(c.ano && c.ano !== '—' ? { ano: c.ano } : {}),
    titulo: c.titulo,
    texto: [bloco(c.texto)],
    ...(c.fraseMatheus ? { fraseMatheus: c.fraseMatheus } : {}),
  })
}

docs.push({
  _id: 'configLoja',
  _type: 'configLoja',
  ...configDemo,
  horarios: configDemo.horarios.map((h) => ({ _key: key(), _type: 'horarioDia', ...h })),
})

const out = new URL('./catalogo-demo.ndjson', import.meta.url)
writeFileSync(out, docs.map((d) => JSON.stringify(d)).join('\n') + '\n')
console.log(`${docs.length} documentos em seed/catalogo-demo.ndjson`)
