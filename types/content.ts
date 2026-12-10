// Tipos escritos à mão para o esqueleto.
// Depois de configurar o Sanity, gere os oficiais com `npx sanity typegen generate` (ver /sanity-supabase-sync).

export type SanityImage = {
  asset?: {
    _id: string
    metadata?: {
      lqip?: string
      dimensions?: { width: number; height: number; aspectRatio: number }
    }
  }
  alt?: string
  hotspot?: { x: number; y: number; width: number; height: number }
  crop?: { top: number; bottom: number; left: number; right: number }
}

export type Categoria = {
  _id: string
  titulo: string
  slug: string
  /** Fase da obra que a categoria atende. Alimenta a seção "Etapas". */
  etapa?: string
  corDestaque?: string
  ordem?: number
  /** Até 3 nomes de produtos da categoria. Usado nos capítulos da obra. */
  itens?: string[]
}

export type Unidade = 'un' | 'm' | 'm2' | 'kg' | 'saco' | 'lata' | 'caixa'

export type Produto = {
  _id: string
  nome: string
  slug: string
  categoria: Pick<Categoria, 'titulo' | 'slug'>
  marca?: string
  descricaoCurta?: string
  unidade: Unidade
  preco?: number
  sobConsulta: boolean
  disponivel: boolean
  destaque?: boolean
  /** Promoção no ar com preço promocional (documento "destaque" ligado ao produto). */
  promo?: { preco: number; fim?: string } | null
  imagem?: SanityImage
}

export type Especificacao = { _key?: string; rotulo: string; valor: string }

/** Bloco de texto rico do Sanity (Portable Text), renderizado com <PortableText>. */
export type BlocoTexto = { _type: 'block'; _key: string; [k: string]: unknown }

export type ProdutoDetalhe = Produto & {
  imagens: SanityImage[]
  descricao?: BlocoTexto[]
  especificacoes?: Especificacao[]
  relacionados: Produto[]
}

export type CapituloHistoria = {
  _id: string
  ordem: number
  ano?: string
  titulo: string
  texto: string
  fraseMatheus?: string
  /** Foto opcional do capítulo. Só aparece quando o cliente sobe uma no Studio. */
  midia?: SanityImage | null
}

export type HorarioDia = {
  dia: string
  abre?: string
  fecha?: string
  fechado?: boolean
}

export type ConfigLoja = {
  nome: string
  endereco: string
  cidade: string
  mapsUrl: string
  telefone: string
  /** Somente dígitos, com DDI e DDD. Ex.: 5534999999999 */
  whatsapp: string
  horarios: HorarioDia[]
  entrega: { raioKm: number; taxa?: string; texto: string }
  /** Opções mostradas no carrinho. O pagamento é combinado no WhatsApp, nunca no site. */
  formasPagamento?: string[]
}

/** Dados mínimos de um produto para conferir o carrinho. */
export type ProdutoPreco = Pick<Produto, '_id' | 'nome' | 'slug' | 'unidade' | 'preco' | 'sobConsulta' | 'disponivel' | 'promo'>

/** Documento "Destaque / Promoção" do Studio, já filtrado pelas datas de validade. */
export type Promocao = {
  _id: string
  titulo: string
  subtitulo?: string
  fim?: string
  precoPromocional?: number
  imagem?: SanityImage | null
  produto?: Produto | null
  categoria?: Pick<Categoria, 'titulo' | 'slug'> | null
  servico?: { nome: string; ctaTexto?: string } | null
}
