// Conteúdo de DEMONSTRAÇÃO. Usado apenas enquanto o Sanity não está configurado.
// Endereço, telefone, horários e preços abaixo são fictícios: substitua no Studio.
import type { CapituloHistoria, Categoria, ConfigLoja, Produto, ProdutoDetalhe, Promocao } from '@/types/content'

export const categoriasDemo: Categoria[] = [
  { _id: 'c1', titulo: 'Fundação', slug: 'fundacao', ordem: 1, etapa: 'Cimento, areia, brita e vergalhão pra começar a obra no chão firme.' },
  { _id: 'c2', titulo: 'Estrutura', slug: 'estrutura', ordem: 2, etapa: 'Blocos, tijolos, arame e ferragens pra levantar parede sem dor de cabeça.' },
  { _id: 'c3', titulo: 'Hidráulica', slug: 'hidraulica', ordem: 3, etapa: 'Tubos, conexões, registros e caixas d’água pra água chegar onde precisa.' },
  { _id: 'c4', titulo: 'Elétrica', slug: 'eletrica', ordem: 4, etapa: 'Fios, disjuntores, tomadas e iluminação com segurança.' },
  { _id: 'c5', titulo: 'Acabamento', slug: 'acabamento', ordem: 5, etapa: 'Tintas, ferramentas e o capricho final da sua obra.' },
]

const cat = (slug: string) => {
  const c = categoriasDemo.find((x) => x.slug === slug)!
  return { titulo: c.titulo, slug: c.slug }
}

// Promoções de exemplo valem por uma semana a partir de quando o site sobe.
const FIM_DEMO = new Date(Date.now() + 7 * 864e5).toISOString()

export const produtosDemo: Produto[] = [
  { _id: 'p1', nome: 'Cimento CP II 50 kg', slug: 'cimento-cp-ii-50kg', categoria: cat('fundacao'), unidade: 'saco', preco: 39.9, sobConsulta: false, disponivel: true, destaque: true, descricaoCurta: 'Uso geral em concreto, reboco e assentamento.', promo: { preco: 35.9, fim: FIM_DEMO } },
  { _id: 'p2', nome: 'Areia média lavada', slug: 'areia-media', categoria: cat('fundacao'), unidade: 'm', sobConsulta: true, disponivel: true },
  { _id: 'p3', nome: 'Vergalhão CA-50 10 mm', slug: 'vergalhao-ca50-10mm', categoria: cat('fundacao'), unidade: 'un', sobConsulta: true, disponivel: true, destaque: true },
  { _id: 'p4', nome: 'Bloco de concreto 14x19x39', slug: 'bloco-concreto-14', categoria: cat('estrutura'), unidade: 'un', sobConsulta: true, disponivel: true },
  { _id: 'p5', nome: 'Arame recozido 1 kg', slug: 'arame-recozido', categoria: cat('estrutura'), unidade: 'kg', sobConsulta: true, disponivel: true },
  { _id: 'p6', nome: 'Tubo PVC soldável 25 mm', slug: 'tubo-pvc-25', categoria: cat('hidraulica'), unidade: 'un', preco: 18.5, sobConsulta: false, disponivel: true, destaque: true, promo: { preco: 15.9, fim: FIM_DEMO } },
  { _id: 'p7', nome: 'Registro de gaveta 3/4', slug: 'registro-gaveta', categoria: cat('hidraulica'), unidade: 'un', sobConsulta: true, disponivel: false },
  { _id: 'p8', nome: 'Fio flexível 2,5 mm (100 m)', slug: 'fio-flexivel-25', categoria: cat('eletrica'), unidade: 'caixa', preco: 289, sobConsulta: false, disponivel: true, destaque: true },
  { _id: 'p9', nome: 'Disjuntor DIN 20 A', slug: 'disjuntor-20a', categoria: cat('eletrica'), unidade: 'un', sobConsulta: true, disponivel: true },
  { _id: 'p10', nome: 'Tinta acrílica fosca 18 L', slug: 'tinta-acrilica-18l', categoria: cat('acabamento'), unidade: 'lata', preco: 349.9, sobConsulta: false, disponivel: true, destaque: true },
  { _id: 'p11', nome: 'Rolo de lã 23 cm', slug: 'rolo-la-23', categoria: cat('acabamento'), unidade: 'un', preco: 29.9, sobConsulta: false, disponivel: true },
  { _id: 'p12', nome: 'Martelo unha 27 mm', slug: 'martelo-unha', categoria: cat('acabamento'), unidade: 'un', preco: 54.9, sobConsulta: false, disponivel: true },
]

const produtoDemo = (slug: string) => produtosDemo.find((p) => p.slug === slug)!

export const promocoesDemo: Promocao[] = [
  { _id: 'd1', titulo: 'Cimento com preço de obra', subtitulo: 'O saco de 50 kg mais em conta essa semana.', fim: FIM_DEMO, precoPromocional: 35.9, produto: produtoDemo('cimento-cp-ii-50kg') },
  { _id: 'd2', titulo: 'Tubo PVC 25 mm', subtitulo: 'Pra hidráulica nova ou aquele conserto.', fim: FIM_DEMO, precoPromocional: 15.9, produto: produtoDemo('tubo-pvc-25') },
  { _id: 'd3', titulo: 'Semana da pintura', subtitulo: 'Tinta, rolo e tudo pro acabamento num lugar só.', categoria: cat('acabamento') },
]

export const capitulosDemo: CapituloHistoria[] = [
  { _id: 'h1', ordem: 1, ano: '—', titulo: 'Como tudo começou', texto: 'Texto de exemplo. Conte aqui a origem da loja no Sanity Studio.' },
  { _id: 'h2', ordem: 2, ano: '—', titulo: 'Crescendo com o bairro', texto: 'Texto de exemplo. Fale das obras que vocês ajudaram a levantar.' },
  { _id: 'h3', ordem: 3, ano: 'Hoje', titulo: 'Atendimento de vizinho', texto: 'Texto de exemplo. Mostre o jeito Uai de atender.', fraseMatheus: 'Aqui tem a solução pra sua obra!' },
]

export const configDemo: ConfigLoja = {
  nome: 'Uai Ferragista',
  endereco: 'Endereço de exemplo, 000',
  cidade: 'Cidade — MG',
  mapsUrl: 'https://maps.google.com',
  telefone: '(00) 0000-0000',
  whatsapp: '5500000000000',
  horarios: [
    { dia: 'Segunda a sexta', abre: '07:00', fecha: '18:00' },
    { dia: 'Sábado', abre: '07:00', fecha: '12:00' },
    { dia: 'Domingo', fechado: true },
  ],
  entrega: { raioKm: 10, taxa: 'A combinar', texto: 'Entregamos material na sua obra. Peça pelo formulário ou WhatsApp.' },
  formasPagamento: ['Pix', 'Dinheiro', 'Cartão de débito', 'Cartão de crédito'],
}

export function filtrarProdutosDemo(categoria: string, q: string) {
  const termo = q.trim().toLowerCase()
  return produtosDemo.filter(
    (p) =>
      (!categoria || p.categoria.slug === categoria) &&
      (!termo || p.nome.toLowerCase().includes(termo) || p.marca?.toLowerCase().includes(termo)),
  )
}

export function produtoDetalheDemo(slug: string): ProdutoDetalhe | null {
  const p = produtosDemo.find((x) => x.slug === slug)
  if (!p) return null
  return {
    ...p,
    imagens: [],
    especificacoes: [
      { _key: 'e1', rotulo: 'Unidade de venda', valor: p.unidade },
      { _key: 'e2', rotulo: 'Exemplo', valor: 'Cadastre as especificações no Studio' },
    ],
    relacionados: produtosDemo.filter((x) => x.categoria.slug === p.categoria.slug && x._id !== p._id).slice(0, 4),
  }
}
