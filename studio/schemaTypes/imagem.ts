import { defineField, defineType } from 'sanity'

export const imagemComAlt = defineType({
  name: 'imagemComAlt',
  title: 'Imagem',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Texto alternativo',
      type: 'string',
      description: 'Descreva a imagem para quem usa leitor de tela.',
      validation: (r) => r.required().max(140),
    }),
  ],
})
