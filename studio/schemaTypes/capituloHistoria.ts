import { defineArrayMember, defineField, defineType } from 'sanity'

export const capituloHistoria = defineType({
  name: 'capituloHistoria',
  title: 'Capítulo da história',
  type: 'document',
  fields: [
    defineField({ name: 'ordem', type: 'number', validation: (r) => r.required() }),
    defineField({ name: 'ano', type: 'string' }),
    defineField({ name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'texto',
      type: 'array',
      of: [defineArrayMember({ type: 'block', styles: [{ title: 'Normal', value: 'normal' }], lists: [] })],
      validation: (r) => r.required(),
    }),
    defineField({ name: 'midia', title: 'Mídia', type: 'imagemComAlt' }),
    defineField({ name: 'fraseMatheus', title: 'Frase do Matheus (opcional)', type: 'string' }),
  ],
  orderings: [{ title: 'Ordem', name: 'ordem', by: [{ field: 'ordem', direction: 'asc' }] }],
  preview: { select: { title: 'titulo', subtitle: 'ano' } },
})
