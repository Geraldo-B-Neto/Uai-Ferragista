import { defineField, defineType } from 'sanity'

export const depoimento = defineType({
  name: 'depoimento',
  title: 'Depoimento',
  type: 'document',
  fields: [
    defineField({ name: 'nome', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'local', title: 'Bairro / cidade', type: 'string' }),
    defineField({ name: 'texto', type: 'text', rows: 3, validation: (r) => r.required().max(300) }),
    defineField({ name: 'nota', type: 'number', validation: (r) => r.min(1).max(5).integer() }),
    defineField({ name: 'foto', type: 'imagemComAlt' }),
    defineField({ name: 'aprovado', title: 'Aprovado para o site', type: 'boolean', initialValue: false }),
  ],
  preview: { select: { title: 'nome', subtitle: 'texto' } },
})
