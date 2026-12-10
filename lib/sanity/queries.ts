import { defineQuery } from 'next-sanity'

// Projete só os campos usados na tela. Nada de `...` inteiro.
const imagemProjection = /* groq */ `{
  alt, hotspot, crop,
  asset->{ _id, metadata{ lqip, dimensions } }
}`

// Promoção no ar ligada ao produto (^), com preço promocional. A mais barata vence.
const promoAtiva = /* groq */ `*[_type == "destaque" && link._ref == ^._id && defined(precoPromocional)
  && (!defined(inicio) || inicio <= now()) && (!defined(fim) || fim > now())
] | order(precoPromocional asc) [0] { "preco": precoPromocional, fim }`

const produtoCard = /* groq */ `{
  _id, nome, "slug": slug.current,
  "categoria": categoria->{ titulo, "slug": slug.current },
  marca, descricaoCurta, unidade, preco,
  "sobConsulta": coalesce(sobConsulta, false),
  "disponivel": coalesce(disponivel, true),
  destaque,
  "promo": ${promoAtiva},
  "imagem": imagens[0]${imagemProjection}
}`

export const categoriasQuery = defineQuery(`
  *[_type == "categoria"] | order(ordem asc) {
    _id, titulo, "slug": slug.current, etapa, corDestaque, ordem
  }
`)

// Parâmetros vazios ("") significam "sem filtro".
export const etapasQuery = defineQuery(`
  *[_type == "categoria"] | order(ordem asc) {
    _id, titulo, "slug": slug.current, etapa, ordem,
    "itens": *[_type == "produto" && references(^._id)] | order(destaque desc, nome asc) [0...3].nome
  }
`)

export const produtosQuery = defineQuery(`
  *[_type == "produto"
    && ($categoria == "" || categoria->slug.current == $categoria)
    && ($q == "" || nome match $q + "*" || marca match $q + "*" || count(tags[@ match $q + "*"]) > 0)
  ] | order(destaque desc, nome asc) ${produtoCard}
`)

export const destaquesQuery = defineQuery(`
  *[_type == "produto" && destaque == true] | order(nome asc) [0...8] ${produtoCard}
`)

export const produtoPorSlugQuery = defineQuery(`
  *[_type == "produto" && slug.current == $slug][0] ${produtoCard}
`)

// Página do produto: todas as fotos, texto completo, especificações e até 4 da mesma categoria.
export const produtoDetalheQuery = defineQuery(`
  *[_type == "produto" && slug.current == $slug][0] {
    _id, nome, "slug": slug.current,
    "categoria": categoria->{ titulo, "slug": slug.current },
    marca, descricaoCurta, unidade, preco,
    "sobConsulta": coalesce(sobConsulta, false),
    "disponivel": coalesce(disponivel, true),
    destaque,
    "promo": ${promoAtiva},
    "imagem": imagens[0]${imagemProjection},
    "imagens": coalesce(imagens[]${imagemProjection}, []),
    descricao,
    especificacoes[]{ _key, rotulo, valor },
    "relacionados": *[_type == "produto" && categoria._ref == ^.categoria._ref && _id != ^._id]
      | order(destaque desc, nome asc) [0...4] ${produtoCard}
  }
`)

export const produtoSlugsQuery = defineQuery(`
  *[_type == "produto" && defined(slug.current)].slug.current
`)

// Carrinho: confere nome, preço e estoque atuais dos itens guardados no aparelho.
export const produtosPorIdsQuery = defineQuery(`
  *[_type == "produto" && _id in $ids] {
    _id, nome, "slug": slug.current, unidade, preco,
    "sobConsulta": coalesce(sobConsulta, false),
    "disponivel": coalesce(disponivel, true),
    "promo": ${promoAtiva}
  }
`)

// Promoções no ar, as que terminam antes primeiro.
export const promocoesQuery = defineQuery(`
  *[_type == "destaque" && (!defined(inicio) || inicio <= now()) && (!defined(fim) || fim > now())]
  | order(coalesce(fim, "9999-12-31") asc, _createdAt desc) [0...8] {
    _id, titulo, subtitulo, fim, precoPromocional,
    "imagem": imagem${imagemProjection},
    "produto": select(link->_type == "produto" => link->${produtoCard}),
    "categoria": select(link->_type == "categoria" => link->{ titulo, "slug": slug.current }),
    "servico": select(link->_type == "servico" => link->{ nome, ctaTexto })
  }
`)

export const capitulosQuery = defineQuery(`
  *[_type == "capituloHistoria"] | order(ordem asc) {
    _id, ordem, ano, titulo, "texto": pt::text(texto), fraseMatheus,
    "midia": midia${imagemProjection}
  }
`)

export const configLojaQuery = defineQuery(`
  *[_id == "configLoja"][0] {
    nome, endereco, cidade, mapsUrl, telefone, whatsapp, horarios, entrega, formasPagamento
  }
`)
