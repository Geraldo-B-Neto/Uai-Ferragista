import { defineField, defineType } from 'sanity'

export const categoria = defineType({
  name: 'categoria',
  title: 'Categoria',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required().max(40) }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'titulo' }, validation: (r) => r.required() }),
    defineField({
      name: 'etapa',
      title: 'Etapa da obra',
      type: 'text',
      rows: 2,
      description: 'Frase curta exibida na seção "Etapas" da home.',
      validation: (r) => r.max(160),
    }),
    defineField({ name: 'icone', title: 'Ícone', type: 'image' }),
    defineField({ name: 'corDestaque', title: 'Cor de destaque (hex)', type: 'string', validation: (r) => r.regex(/^#[0-9a-fA-F]{6}$/) }),
    defineField({ name: 'ordem', title: 'Ordem', type: 'number', initialValue: 10 }),
  ],
  orderings: [{ title: 'Ordem', name: 'ordem', by: [{ field: 'ordem', direction: 'asc' }] }],
  preview: { select: { title: 'titulo', subtitle: 'etapa', media: 'icone' } },
})
