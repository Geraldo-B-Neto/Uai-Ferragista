import { defineArrayMember, defineField, defineType } from 'sanity'

export const configLoja = defineType({
  name: 'configLoja',
  title: 'Configurações da loja',
  type: 'document',
  fields: [
    defineField({ name: 'nome', type: 'string', initialValue: 'Uai Ferragista' }),
    defineField({ name: 'endereco', title: 'Endereço', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'cidade', title: 'Cidade — UF', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'coordenadas', type: 'geopoint' }),
    defineField({ name: 'mapsUrl', title: 'Link do Google Maps', type: 'url', validation: (r) => r.required() }),
    defineField({ name: 'telefone', type: 'string' }),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp (só números, com 55 e DDD)',
      type: 'string',
      validation: (r) => r.required().regex(/^55\d{10,11}$/, { name: 'whatsapp' }),
    }),
    defineField({
      name: 'horarios',
      title: 'Horários',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'horarioDia',
          fields: [
            defineField({ name: 'dia', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'abre', type: 'string', description: 'HH:MM' }),
            defineField({ name: 'fecha', type: 'string', description: 'HH:MM' }),
            defineField({ name: 'fechado', type: 'boolean', initialValue: false }),
          ],
          preview: { select: { title: 'dia', abre: 'abre', fecha: 'fecha' }, prepare: ({ title, abre, fecha }) => ({ title, subtitle: abre ? `${abre}–${fecha}` : 'Fechado' }) },
        }),
      ],
    }),
    defineField({
      name: 'entrega',
      type: 'object',
      fields: [
        defineField({ name: 'raioKm', title: 'Raio (km)', type: 'number', validation: (r) => r.required().min(0) }),
        defineField({ name: 'taxa', type: 'string' }),
        defineField({ name: 'texto', type: 'text', rows: 2, validation: (r) => r.required() }),
      ],
    }),
    defineField({
      name: 'formasPagamento',
      title: 'Formas de pagamento',
      type: 'array',
      description: 'Opções que o cliente escolhe no carrinho do site. Nada é cobrado pelo site: o pagamento é combinado no WhatsApp.',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
      initialValue: ['Pix', 'Dinheiro', 'Cartão de débito', 'Cartão de crédito'],
      validation: (r) => r.unique().max(8),
    }),
    defineField({
      name: 'redes',
      title: 'Redes sociais',
      type: 'array',
      of: [defineArrayMember({ type: 'object', fields: [{ name: 'rede', type: 'string' }, { name: 'url', type: 'url' }] })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Configurações da loja' }) },
})
