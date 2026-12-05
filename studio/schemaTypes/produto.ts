import { defineArrayMember, defineField, defineType } from 'sanity'

const UNIDADES = [
  { title: 'Unidade', value: 'un' },
  { title: 'Metro', value: 'm' },
  { title: 'm²', value: 'm2' },
  { title: 'kg', value: 'kg' },
  { title: 'Saco', value: 'saco' },
  { title: 'Lata', value: 'lata' },
  { title: 'Caixa', value: 'caixa' },
]

export const produto = defineType({
  name: 'produto',
  title: 'Produto',
  type: 'document',
  groups: [
    { name: 'basico', title: 'Básico', default: true },
    { name: 'preco', title: 'Preço e estoque' },
    { name: 'midia', title: 'Fotos' },
    { name: 'detalhes', title: 'Detalhes' },
  ],
  fields: [
    // ---------- Básico ----------
    defineField({ name: 'nome', type: 'string', group: 'basico', validation: (r) => r.required().max(80) }),
    defineField({
      name: 'slug',
      title: 'Endereço da página',
      type: 'slug',
      group: 'basico',
      description: 'Gerado a partir do nome. Vira /produtos/<endereço>.',
      options: { source: 'nome', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'categoria',
      type: 'reference',
      group: 'basico',
      to: [{ type: 'categoria' }],
      validation: (r) => r.required(),
    }),
    defineField({ name: 'marca', type: 'string', group: 'basico' }),
    defineField({
      name: 'descricaoCurta',
      title: 'Descrição curta',
      type: 'text',
      rows: 2,
      group: 'basico',
      description: 'Uma frase. Aparece no topo da página do produto e no Google.',
      validation: (r) => r.max(200),
    }),
    defineField({
      name: 'destaque',
      title: 'Mostrar em "Mais pedidos" na home',
      type: 'boolean',
      group: 'basico',
      initialValue: false,
    }),

    // ---------- Preço e estoque ----------
    defineField({
      name: 'unidade',
      type: 'string',
      group: 'preco',
      options: { list: UNIDADES, layout: 'radio', direction: 'horizontal' },
      initialValue: 'un',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'sobConsulta',
      title: 'Preço sob consulta',
      type: 'boolean',
      group: 'preco',
      description: 'Ligado: o site mostra "Sob consulta" em vez do preço.',
      initialValue: true,
    }),
    defineField({
      name: 'preco',
      title: 'Preço (R$)',
      type: 'number',
      group: 'preco',
      hidden: ({ parent }) => parent?.sobConsulta !== false,
      validation: (r) =>
        r
          .min(0)
          .precision(2)
          .custom((valor, ctx) => {
            const doc = ctx.document as { sobConsulta?: boolean } | undefined
            return doc?.sobConsulta === false && typeof valor !== 'number' ? 'Informe o preço ou ligue "Preço sob consulta".' : true
          }),
    }),
    defineField({
      name: 'disponivel',
      title: 'Disponível na loja',
      type: 'boolean',
      group: 'preco',
      description: 'Desligado: o site mostra "Sob encomenda".',
      initialValue: true,
    }),

    // ---------- Fotos ----------
    defineField({
      name: 'imagens',
      title: 'Fotos',
      type: 'array',
      group: 'midia',
      description: 'A primeira foto aparece no catálogo. Prefira fundo claro e o produto inteiro no quadro.',
      of: [defineArrayMember({ type: 'imagemComAlt' })],
      options: { layout: 'grid' },
      validation: (r) => r.max(6),
    }),

    // ---------- Detalhes ----------
    defineField({
      name: 'descricao',
      title: 'Descrição completa',
      type: 'array',
      group: 'detalhes',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [{ title: 'Lista', value: 'bullet' }],
          marks: { decorators: [{ title: 'Negrito', value: 'strong' }], annotations: [] },
        }),
      ],
    }),
    defineField({
      name: 'especificacoes',
      title: 'Especificações',
      type: 'array',
      group: 'detalhes',
      description: 'Ex.: Bitola → 10 mm; Voltagem → 220 V; Rendimento → 380 m².',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'especificacao',
          fields: [
            defineField({ name: 'rotulo', title: 'Característica', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'valor', type: 'string', validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'rotulo', subtitle: 'valor' } },
        }),
      ],
    }),
    defineField({
      name: 'tags',
      title: 'Palavras de busca',
      type: 'array',
      group: 'detalhes',
      description: 'Outros nomes que o cliente usa. Ex.: "massa corrida", "PVA".',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
  ],
  orderings: [
    { title: 'Nome', name: 'nome', by: [{ field: 'nome', direction: 'asc' }] },
    { title: 'Destaques primeiro', name: 'destaque', by: [{ field: 'destaque', direction: 'desc' }, { field: 'nome', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'nome', categoria: 'categoria.titulo', preco: 'preco', sobConsulta: 'sobConsulta', disponivel: 'disponivel', media: 'imagens.0' },
    prepare({ title, categoria, preco, sobConsulta, disponivel, media }) {
      const valor = sobConsulta !== false || typeof preco !== 'number' ? 'Sob consulta' : `R$ ${preco.toFixed(2).replace('.', ',')}`
      return { title, subtitle: [categoria, valor, disponivel === false ? 'sob encomenda' : null].filter(Boolean).join(' / '), media }
    },
  },
})
