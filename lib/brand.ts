// Caminhos dos ativos da marca. Para trocar um arquivo (ex.: .svg -> .png), altere só aqui.
export const brand = {
  nome: 'Uai Ferragista',
  fala: 'Aqui tem a solução pra sua obra!',
  logo: { src: '/brand/logo-selo.png', width: 512, height: 512 },
  mascote: { src: '/brand/poses/matheus.png', width: 616, height: 795 },
} as const

/**
 * Poses do Matheus: PNG recortado com fundo transparente, em public/brand/poses/.
 * As poses matheus-*.png foram geradas a partir dos JPEGs da mesma pasta,
 * removendo o xadrez que estava pintado na imagem.
 */
export const poses = {
  principal: { src: '/brand/poses/matheus.png', width: 616, height: 795, alt: 'Matheus fazendo joinha com uma chave inglesa na mão' },
  trena: { src: '/brand/poses/matheus-trena.png', width: 832, height: 1102, alt: 'Matheus medindo com uma trena' },
  martelo: { src: '/brand/poses/matheus-martelo.png', width: 821, height: 1101, alt: 'Matheus com um martelo no ombro' },
  chave: { src: '/brand/poses/matheus-chave.png', width: 756, height: 1101, alt: 'Matheus de braços cruzados com uma chave inglesa' },
  planta: { src: '/brand/poses/matheus-planta.png', width: 879, height: 1100, alt: 'Matheus segurando a planta da obra e apontando' },
  nivel: { src: '/brand/poses/matheus-nivel.png', width: 864, height: 1097, alt: 'Matheus pensativo segurando um nível' },
  joinha: { src: '/brand/poses/matheus-joinha.png', width: 809, height: 1096, alt: 'Matheus fazendo joinha com as duas mãos' },
} as const

export type PoseId = keyof typeof poses

export const shortcuts = [
  { id: 'localizacao', label: 'Localização', href: '/#localizacao', icon: '/brand/localizacao.svg' },
  { id: 'horarios', label: 'Horários', href: '/#horarios', icon: '/brand/horarios.svg' },
  { id: 'entrega', label: 'Entrega', href: '/#entrega', icon: '/brand/entrega.svg' },
  { id: 'produtos', label: 'Produtos', href: '/#produtos', icon: '/brand/produtos.svg' },
  { id: 'sobre', label: 'Sobre nós', href: '/#sobre', icon: '/brand/sobre.svg' },
] as const

export type ShortcutId = (typeof shortcuts)[number]['id']

export function whatsappLink(numero: string, texto: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
}

export const unidadeLabel: Record<string, string> = {
  un: 'unidade',
  m: 'metro',
  m2: 'm²',
  kg: 'kg',
  saco: 'saco',
  lata: 'lata',
  caixa: 'caixa',
}

export function formatPreco(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
