import { defineField, defineType } from 'sanity'

/**
 * Promoção da home. Fica no ar entre "Válido de" e "Válido até" (vazios = sempre).
 * Ligada a um produto com preço promocional, o preço vale no catálogo, na página do produto e no carrinho.
 */
export const destaque = defineType({
  name: 'destaque',
  title: 'Destaque / Promoção',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required().max(60) }),
    defineField({ name: 'subtitulo', title: 'Subtítulo', type: 'string', validation: (r) => r.max(120) }),
    defineField({
      name: 'imagem',
      type: 'imagemComAlt',
      description: 'Opcional. Sem imagem, o site usa a primeira foto do produto ligado.',
    }),
    defineField({
      name: 'link',
      title: 'Leva para',
      type: 'reference',
      description: 'Produto: o cliente adiciona ao carrinho direto da promoção. Categoria: abre o catálogo filtrado. Serviço: chama no WhatsApp.',
      to: [{ type: 'produto' }, { type: 'categoria' }, { type: 'servico' }],
    }),
    defineField({
      name: 'precoPromocional',
      title: 'Preço promocional (R$)',
      type: 'number',
      description: 'Só vale quando "Leva para" é um produto. Enquanto a promoção estiver no ar, substitui o preço do produto em todo o site.',
      hidden: ({ parent }) => !parent?.link,
      validation: (r) => r.min(0).precision(2),
    }),
    defineField({ name: 'inicio', title: 'Válido de', type: 'datetime' }),
    defineField({
      name: 'fim',
      title: 'Válido até',
      type: 'datetime',
      validation: (r) =>
        r.custom((fim, ctx) => {
          const inicio = (ctx.document as { inicio?: string } | undefined)?.inicio
          return fim && inicio && fim <= inicio ? '"Válido até" precisa ser depois de "Válido de".' : true
        }),
    }),
  ],
  orderings: [{ title: 'Termina antes', name: 'fim', by: [{ field: 'fim', direction: 'asc' }] }],
  preview: {
    select: { title: 'titulo', alvo: 'link.nome', categoria: 'link.titulo', preco: 'precoPromocional', fim: 'fim', media: 'imagem' },
    prepare({ title, alvo, categoria, preco, fim, media }) {
      const partes = [
        alvo ?? categoria,
        typeof preco === 'number' ? `R$ ${preco.toFixed(2).replace('.', ',')}` : null,
        fim ? `até ${new Date(fim).toLocaleDateString('pt-BR')}` : null,
      ]
      return { title, subtitle: partes.filter(Boolean).join(' / '), media }
    },
  },
})
