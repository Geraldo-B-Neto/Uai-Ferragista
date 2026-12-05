import { defineField, defineType } from 'sanity'

export const destaque = defineType({
  name: 'destaque',
  title: 'Destaque / Promoção',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Título', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'subtitulo', title: 'Subtítulo', type: 'string' }),
    defineField({ name: 'imagem', type: 'imagemComAlt' }),
    defineField({ name: 'link', type: 'reference', to: [{ type: 'produto' }, { type: 'categoria' }, { type: 'servico' }] }),
    defineField({ name: 'inicio', title: 'Válido de', type: 'datetime' }),
    defineField({ name: 'fim', title: 'Válido até', type: 'datetime' }),
  ],
})
